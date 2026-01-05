# 🔍 Guia de Diagnóstico - Problemas com Google Sheets

## Problema: Dados não aparecem na planilha

Siga estes passos para identificar e resolver o problema:

### 1. Verificar o Console do Navegador

1. Abra a landing page no navegador
2. Pressione **F12** para abrir as ferramentas de desenvolvedor
3. Vá na aba **Console**
4. Preencha o formulário e envie
5. Procure por mensagens que começam com:
   - `"Enviando dados para Google Sheets:"`
   - `"Dados enviados para Google Sheets com sucesso"`
   - Qualquer erro em vermelho

**O que procurar:**
- ✅ Se aparecer "Enviando dados..." e "Dados enviados...", o frontend está funcionando
- ❌ Se aparecer erros, anote a mensagem de erro

### 2. Verificar o Google Apps Script

1. Abra o Google Sheets
2. Vá em **Extensões** > **Apps Script**
3. Verifique se o código do arquivo `GOOGLE_APPS_SCRIPT.js` está colado
4. **IMPORTANTE**: Verifique se as configurações estão corretas:
   ```javascript
   const SPREADSHEET_ID = 'SEU_ID_AQUI'; // NÃO pode ser 'SUA_PLANILHA_ID'
   const SHEET_NAME = 'Nome da Aba'; // Nome exato da aba
   ```

### 3. Verificar os Logs do Apps Script

1. No editor do Apps Script, vá em **Execuções** (menu lateral esquerdo)
2. Procure por execuções recentes
3. Clique em uma execução para ver os detalhes
4. Procure por mensagens de log que começam com:
   - `=== NOVA REQUISIÇÃO RECEBIDA ===`
   - `=== PROCESSANDO FORMULÁRIO ===`
   - Qualquer mensagem de erro

**O que procurar:**
- ✅ Se aparecer "NOVA REQUISIÇÃO RECEBIDA", o script está recebendo dados
- ✅ Se aparecer "PROCESSANDO FORMULÁRIO", o script está processando
- ❌ Se aparecer "ERRO: SPREADSHEET_ID não configurado", você precisa configurar
- ❌ Se aparecer outros erros, anote a mensagem

### 4. Verificar Permissões

1. No Apps Script, vá em **Configurações do projeto** (ícone de engrenagem)
2. Verifique se as permissões estão corretas
3. Se necessário, reautorize o script:
   - Vá em **Implantar** > **Gerenciar implantações**
   - Clique nos três pontos da implantação
   - Escolha **Testar implantação**
   - Autorize novamente se solicitado

### 5. Testar o Script Manualmente

1. No Apps Script, vá em **Executar** (▶️)
2. Escolha a função `doGet`
3. Clique em **Executar**
4. Deve retornar uma mensagem de sucesso

### 6. Verificar a URL do Webhook

1. Abra a URL do webhook diretamente no navegador:
   ```
   https://script.google.com/macros/s/AKfycbw1IA9RCgYmbeZgo0wgZD6V-mhaaZ2SwO6W_zM4kbCZeUkKKL-MHv2f6h484e_GnVnimQ/exec
   ```
2. Deve retornar um JSON com `"success": true`
3. Se retornar erro, o script pode não estar implantado corretamente

### 7. Verificar a Planilha

1. Abra o Google Sheets
2. Verifique se a aba existe (nome exato configurado no script)
3. Verifique se há cabeçalhos na primeira linha
4. Verifique se há dados nas linhas seguintes

## Problemas Comuns e Soluções

### ❌ Erro: "SPREADSHEET_ID não configurado"
**Solução:** 
1. Abra o Apps Script
2. Encontre a linha: `const SPREADSHEET_ID = 'SUA_PLANILHA_ID';`
3. Substitua `'SUA_PLANILHA_ID'` pelo ID real da sua planilha
4. O ID está na URL: `https://docs.google.com/spreadsheets/d/ID_AQUI/edit`

### ❌ Erro: "Sheet não encontrado"
**Solução:**
1. Verifique o nome da aba no Google Sheets
2. Atualize `SHEET_NAME` no script com o nome exato (case-sensitive)

### ❌ Dados não aparecem mas não há erros
**Possíveis causas:**
1. O script está salvando em outra aba
2. O script está salvando em outra planilha
3. Há um problema com permissões silenciosas

**Solução:**
1. Verifique todas as abas da planilha
2. Verifique se há outras planilhas abertas
3. Reimplante o script como "Nova implantação"

### ❌ Erro de CORS ou "no-cors"
**Solução:**
- O modo `no-cors` é necessário para Google Apps Script
- Não é possível ver a resposta, mas os dados devem ser salvos
- Verifique os logs do Apps Script para confirmar

## Teste Rápido

Execute este teste para verificar se tudo está funcionando:

1. **Teste do Script:**
   - Abra a URL do webhook no navegador
   - Deve retornar: `{"success":true,"message":"Script funcionando corretamente"}`

2. **Teste do Formulário:**
   - Preencha o formulário com dados de teste
   - Abra o console do navegador (F12)
   - Verifique se aparece "Enviando dados..."
   - Verifique os logs do Apps Script

3. **Verificação Final:**
   - Abra o Google Sheets
   - Verifique se uma nova linha foi adicionada

## Precisa de Ajuda?

Se ainda não funcionar após seguir todos os passos:
1. Anote todas as mensagens de erro (console e Apps Script)
2. Verifique se o SPREADSHEET_ID e SHEET_NAME estão corretos
3. Compartilhe os logs para análise

