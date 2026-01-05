/**
 * Google Apps Script para integração com Google Sheets - Calculadora de Busca & Apreensão
 * 
 * Este script processa dados vindos de dois lugares:
 * 1. Formulário da Landing Page (REVISIONAL): Adiciona nova linha com dados do formulário
 * 2. Calculadora: Busca pelo nome e atualiza os campos de cálculo
 * 
 * INSTRUÇÕES DE USO:
 * 1. Abra o Google Sheets onde deseja receber os dados
 * 2. Vá em Extensões > Apps Script
 * 3. Cole este código completo
 * 4. Substitua 'SUA_PLANILHA_ID' pelo ID da sua planilha (encontre na URL)
 * 5. Substitua 'Nome da Aba' pelo nome da aba onde os dados devem ser salvos
 * 6. Salve o projeto
 * 7. Vá em Implantar > Nova implantação
 * 8. Escolha tipo: Aplicativo da web
 * 9. Execute como: Eu
 * 10. Quem pode acessar: Qualquer pessoa
 * 11. Clique em Implantar
 * 12. Copie a URL gerada e use nos arquivos LeadForm.tsx (REVISIONAL) e InterestReviewCalculator.tsx
 */

// CONFIGURAÇÕES - ALTERE AQUI
const SPREADSHEET_ID = 'SUA_PLANILHA_ID'; // ID da planilha (encontre na URL)
const SHEET_NAME = 'Nome da Aba'; // Nome da aba onde os dados serão salvos

/**
 * Função principal que processa requisições POST
 */
function doPost(e) {
  try {
    // Log inicial para debug
    Logger.log('=== NOVA REQUISIÇÃO RECEBIDA ===');
    Logger.log('PostData: ' + JSON.stringify(e.postData));
    
    // Verifica se há dados
    if (!e.postData || !e.postData.contents) {
      Logger.log('ERRO: Nenhum dado recebido');
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        message: 'Nenhum dado recebido'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Parse do JSON recebido
    const data = JSON.parse(e.postData.contents);
    Logger.log('Dados recebidos: ' + JSON.stringify(data));
    
    // Valida configurações
    if (SPREADSHEET_ID === 'SUA_PLANILHA_ID') {
      Logger.log('ERRO: SPREADSHEET_ID não configurado!');
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        message: 'SPREADSHEET_ID não configurado no script'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Abre a planilha
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    Logger.log('Planilha aberta: ' + ss.getName());
    
    // Tenta obter a aba
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    // Se a aba não existir, cria
    if (!sheet) {
      const newSheet = ss.insertSheet(SHEET_NAME);
      // Adiciona cabeçalhos se for uma nova aba
      newSheet.getRange(1, 1, 1, 17).setValues([[
        'Data',
        'Nome',
        'CPF',
        'Telefone',
        'Email',
        'Modalidade',
        'Data de Assinatura',
        'Taxa de Juros Anual (SELIC)',
        'Valor Financiado',
        'Número de Parcelas',
        'Valor da Parcela',
        'Taxa Justa de Mercado',
        'Taxa Original',
        'É Abusivo?',
        'Potencial de Economia',
        'Primeiro Nome',
        'Status'
      ]]);
      // Formata cabeçalho
      const headerRange = newSheet.getRange(1, 1, 1, 17);
      headerRange.setBackground('#000000');
      headerRange.setFontColor('#FFFFFF');
      headerRange.setFontWeight('bold');
      
      return ContentService.createTextOutput(JSON.stringify({
        success: true,
        message: 'Aba criada com sucesso'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Processa os dados conforme o tipo
    if (data.tipo === 'formulario') {
      return processFormulario(sheet, data);
    } else {
      return processCalculadora(sheet, data);
    }
    
  } catch (error) {
    Logger.log('Erro: ' + error.toString());
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: 'Erro ao processar: ' + error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Processa dados do formulário - adiciona nova linha
 */
function processFormulario(sheet, data) {
  try {
    Logger.log('=== PROCESSANDO FORMULÁRIO ===');
    Logger.log('Nome: ' + data.nome);
    Logger.log('CPF: ' + data.cpf);
    Logger.log('Email: ' + data.email);
    
    // Verifica se já existe cabeçalho, se não, adiciona
    const headerRange = sheet.getRange(1, 1, 1, 17);
    const headerValues = headerRange.getValues()[0];
    
    if (!headerValues[0] || headerValues[0] !== 'Data') {
      Logger.log('Adicionando cabeçalhos...');
      headerRange.setValues([[
        'Data',
        'Nome',
        'CPF',
        'Telefone',
        'Email',
        'Modalidade',
        'Data de Assinatura',
        'Taxa de Juros Anual (SELIC)',
        'Valor Financiado',
        'Número de Parcelas',
        'Valor da Parcela',
        'Taxa Justa de Mercado',
        'Taxa Original',
        'É Abusivo?',
        'Potencial de Economia',
        'Primeiro Nome',
        'Status'
      ]]);
      headerRange.setBackground('#000000');
      headerRange.setFontColor('#FFFFFF');
      headerRange.setFontWeight('bold');
    }
    
    // Encontra a próxima linha vazia
    const lastRow = sheet.getLastRow();
    const newRow = lastRow + 1;
    Logger.log('Última linha: ' + lastRow + ', Nova linha: ' + newRow);
    
    // Prepara os dados (campos de cálculo ficam vazios)
    const dadosLinha = [
      data.data || new Date().toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }), // Data
      data.nome || '', // Nome
      data.cpf || '', // CPF
      data.telefone || '', // Telefone
      data.email || '', // Email
      '', // Modalidade - será preenchida pela calculadora
      '', // Data de Assinatura - será preenchida pela calculadora
      '', // Taxa de Juros Anual (SELIC) - será preenchida pela calculadora
      '', // Valor Financiado - será preenchido pela calculadora
      '', // Número de Parcelas - será preenchido pela calculadora
      '', // Valor da Parcela - será preenchido pela calculadora
      '', // Taxa Justa de Mercado - será preenchida pela calculadora
      '', // Taxa Original - será preenchida pela calculadora
      '', // É Abusivo? - será preenchido pela calculadora
      '', // Potencial de Economia - será preenchido pela calculadora
      '', // Primeiro Nome - será preenchido pela calculadora
      ''  // Status - será preenchido pela calculadora
    ];
    
    Logger.log('Dados a serem inseridos: ' + JSON.stringify(dadosLinha));
    
    // Adiciona os dados
    sheet.getRange(newRow, 1, 1, 17).setValues([dadosLinha]);
    
    Logger.log('Formulário processado com sucesso na linha: ' + newRow);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Dados do formulário adicionados com sucesso',
      row: newRow
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('ERRO ao processar formulário: ' + error.toString());
    Logger.log('Stack: ' + error.stack);
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: 'Erro: ' + error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Processa dados da calculadora - busca pelo nome e atualiza
 */
function processCalculadora(sheet, data) {
  try {
    Logger.log('=== PROCESSANDO CALCULADORA ===');
    Logger.log('Nome: ' + data.nome);
    
    const nomeBusca = data.nome.trim().toLowerCase();
    
    // Obtém todos os dados da coluna Nome (coluna B = índice 2)
    const lastRow = sheet.getLastRow();
    
    if (lastRow < 2) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        message: 'Nenhum registro encontrado na planilha'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Busca pelo nome (coluna B, começando da linha 2)
    const nomeRange = sheet.getRange(2, 2, lastRow - 1, 1);
    const nomes = nomeRange.getValues();
    
    let linhaEncontrada = -1;
    
    // Busca pelo nome (comparação case-insensitive)
    for (let i = 0; i < nomes.length; i++) {
      const nomeNaPlanilha = String(nomes[i][0] || '').trim().toLowerCase();
      if (nomeNaPlanilha === nomeBusca) {
        linhaEncontrada = i + 2; // +2 porque começamos da linha 2 e i é 0-based
        break;
      }
    }
    
    if (linhaEncontrada === -1) {
      Logger.log('Nome não encontrado: ' + data.nome);
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        message: 'Nome não encontrado na planilha: ' + data.nome
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    Logger.log('Linha encontrada: ' + linhaEncontrada);
    
    // Atualiza os campos de cálculo (colunas F até Q)
    // Coluna F (6) = Modalidade
    // Coluna G (7) = Data de Assinatura
    // Coluna H (8) = Taxa de Juros Anual (SELIC)
    // Coluna I (9) = Valor Financiado
    // Coluna J (10) = Número de Parcelas
    // Coluna K (11) = Valor da Parcela
    // Coluna L (12) = Taxa Justa de Mercado
    // Coluna M (13) = Taxa Original
    // Coluna N (14) = É Abusivo?
    // Coluna O (15) = Potencial de Economia
    // Coluna P (16) = Primeiro Nome
    // Coluna Q (17) = Status
    
    const modalityLabel = data.modalidade || '';
    sheet.getRange(linhaEncontrada, 6).setValue(modalityLabel);
    
    sheet.getRange(linhaEncontrada, 7).setValue(data.dataAssinatura || '');
    
    if (data.taxaJuros !== undefined && data.taxaJuros !== null) {
      sheet.getRange(linhaEncontrada, 8).setValue(data.taxaJuros);
      sheet.getRange(linhaEncontrada, 8).setNumberFormat('0.00"%"');
    }
    
    if (data.valorFinanciado !== undefined && data.valorFinanciado !== null) {
      sheet.getRange(linhaEncontrada, 9).setValue(data.valorFinanciado);
      sheet.getRange(linhaEncontrada, 9).setNumberFormat('"R$"#,##0.00');
    }
    
    if (data.numeroParcelas !== undefined && data.numeroParcelas !== null) {
      sheet.getRange(linhaEncontrada, 10).setValue(data.numeroParcelas);
    }
    
    if (data.valorParcela !== undefined && data.valorParcela !== null) {
      sheet.getRange(linhaEncontrada, 11).setValue(data.valorParcela);
      sheet.getRange(linhaEncontrada, 11).setNumberFormat('"R$"#,##0.00');
    }
    
    if (data.taxaJusta !== undefined && data.taxaJusta !== null) {
      sheet.getRange(linhaEncontrada, 12).setValue(data.taxaJusta);
      sheet.getRange(linhaEncontrada, 12).setNumberFormat('0.00"%"');
    }
    
    if (data.taxaOriginal !== undefined && data.taxaOriginal !== null) {
      sheet.getRange(linhaEncontrada, 13).setValue(data.taxaOriginal);
      sheet.getRange(linhaEncontrada, 13).setNumberFormat('0.00"%"');
    }
    
    sheet.getRange(linhaEncontrada, 14).setValue(data.eAbusivo ? 'Sim' : 'Não');
    
    if (data.potencialEconomia !== undefined && data.potencialEconomia !== null) {
      sheet.getRange(linhaEncontrada, 15).setValue(data.potencialEconomia);
      sheet.getRange(linhaEncontrada, 15).setNumberFormat('"R$"#,##0.00');
    }
    
    sheet.getRange(linhaEncontrada, 16).setValue(data.primeiroNome || '');
    
    sheet.getRange(linhaEncontrada, 17).setValue(data.eAbusivo ? 'Taxa Abusiva' : 'Dentro do Normal');
    
    Logger.log('Calculadora processada: ' + data.nome + ' na linha ' + linhaEncontrada);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Dados da calculadora atualizados com sucesso',
      row: linhaEncontrada,
      nome: data.nome
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('ERRO ao processar calculadora: ' + error.toString());
    Logger.log('Stack: ' + error.stack);
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: 'Erro: ' + error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Função GET para testes (opcional)
 */
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    success: true,
    message: 'Script funcionando corretamente',
    timestamp: new Date().toISOString()
  })).setMimeType(ContentService.MimeType.JSON);
}

