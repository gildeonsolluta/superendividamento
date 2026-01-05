# Instruções para Configuração do Google Sheets - Calculadora de Busca & Apreensão

## 📋 Passo a Passo

### 1. Criar/Configurar a Planilha do Google Sheets

1. Acesse [Google Sheets](https://sheets.google.com)
2. Crie uma nova planilha ou abra uma existente
3. Na primeira linha, adicione os seguintes cabeçalhos (na ordem):
   - **Coluna A**: Data
   - **Coluna B**: Nome
   - **Coluna C**: Modalidade
   - **Coluna D**: Data de Assinatura
   - **Coluna E**: Taxa de Juros Anual (SELIC)
   - **Coluna F**: Valor Financiado
   - **Coluna G**: Número de Parcelas
   - **Coluna H**: Valor da Parcela
   - **Coluna I**: Taxa Justa de Mercado
   - **Coluna J**: Taxa Original
   - **Coluna K**: É Abusivo?
   - **Coluna L**: Potencial de Economia
   - **Coluna M**: Primeiro Nome
   - **Coluna N**: Status
4. Formate a primeira linha com fundo preto e texto branco (opcional, mas recomendado)
5. Copie o **ID da planilha** da URL:
   - A URL será algo como: `https://docs.google.com/spreadsheets/d/SEU_ID_AQUI/edit`
   - Copie apenas a parte do ID (entre `/d/` e `/edit`)

### 2. Configurar o Google Apps Script

1. Na sua planilha, vá em **Extensões** > **Apps Script**
2. Delete qualquer código existente
3. Cole o código completo do arquivo `GOOGLE_APPS_SCRIPT.js`
4. No código, localize as linhas de configuração:
   ```javascript
   const SPREADSHEET_ID = 'SUA_PLANILHA_ID';
   const SHEET_NAME = 'Nome da Aba';
   ```
5. Substitua `'SUA_PLANILHA_ID'` pelo ID da sua planilha (copiado no passo 1)
6. Substitua `'Nome da Aba'` pelo nome da aba onde os dados serão salvos (geralmente é "Planilha1" ou o nome que você deu)
7. Clique em **Salvar** (💾) ou pressione `Ctrl+S`

### 3. Implantar como Aplicativo da Web

1. No editor do Apps Script, clique em **Implantar** > **Nova implantação**
2. Clique no ícone de engrenagem ⚙️ ao lado de "Selecionar tipo"
3. Escolha **Aplicativo da web**
4. Configure:
   - **Descrição**: "Integração Calculadora Busca & Apreensão" (ou qualquer nome)
   - **Executar como**: **Eu** (seu email)
   - **Quem tem acesso**: **Qualquer pessoa** (importante para funcionar sem autenticação)
5. Clique em **Implantar**
6. Na primeira vez, você precisará autorizar o script:
   - Clique em **Autorizar acesso**
   - Escolha sua conta Google
   - Clique em **Avançado** > **Ir para [nome do projeto] (não seguro)**
   - Clique em **Permitir**
7. **Copie a URL gerada** - ela será algo como:
   ```
   https://script.google.com/macros/s/AKfycbz.../exec
   ```

### 4. Atualizar a URL no Código

A URL precisa ser configurada em **dois lugares**:
- Formulário (REVISIONAL)
- Calculadora (CALCULADORA)

#### Opção 1: Usando Variável de Ambiente (Recomendado)

1. Crie um arquivo `.env` na raiz do projeto `BUSCA & APREENSÃO/REVISIONAL/`
2. Adicione a seguinte linha:
   ```
   VITE_GOOGLE_SHEETS_WEBHOOK=https://script.google.com/macros/s/SUA_URL_AQUI/exec
   ```
3. Crie um arquivo `.env` na raiz do projeto `BUSCA & APREENSÃO/CALCULADORA/`
4. Adicione a mesma linha:
   ```
   VITE_GOOGLE_SHEETS_WEBHOOK=https://script.google.com/macros/s/SUA_URL_AQUI/exec
   ```
5. Substitua `SUA_URL_AQUI` pela URL copiada no passo 3
6. Reinicie os servidores de desenvolvimento

#### Opção 2: Diretamente no Código

1. **Formulário (REVISIONAL)**:
   - Abra o arquivo `BUSCA & APREENSÃO/REVISIONAL/src/components/LeadForm.tsx`
   - Localize a linha: `const GOOGLE_SHEETS_WEBHOOK_URL = process.env.VITE_GOOGLE_SHEETS_WEBHOOK || "";`
   - Substitua pela URL completa

2. **Calculadora (CALCULADORA)**:
   - Abra o arquivo `BUSCA & APREENSÃO/CALCULADORA/src/components/InterestReviewCalculator.tsx`
   - Localize a linha: `const GOOGLE_SHEETS_WEBHOOK = process.env.VITE_GOOGLE_SHEETS_WEBHOOK || "";`
   - Substitua pela URL completa

### 5. Testar

#### Teste do Formulário (REVISIONAL):
1. Execute o projeto REVISIONAL: `npm run dev`
2. Preencha o formulário com:
   - Nome Completo
   - CPF
   - Telefone
   - Email
3. Clique em "Calcular Minha Economia e Risco"
4. Verifique se uma mensagem de sucesso aparece
5. Verifique na planilha do Google Sheets se uma nova linha foi adicionada com os dados do formulário
6. Os campos de cálculo devem estar vazios

#### Teste da Calculadora:
1. Execute a calculadora: `npm run dev`
2. Preencha o formulário com o **MESMO NOME** usado no formulário:
   - Nome Completo (deve ser igual ao do formulário)
   - Modalidade de Crédito
   - Data de Assinatura
   - Valor Financiado
   - Número de Parcelas
3. Clique em "Analisar Juros e Ver Resultado"
4. Verifique se uma mensagem de sucesso aparece
5. Verifique na planilha do Google Sheets se os campos de cálculo foram preenchidos na linha correspondente ao nome

## 📊 Estrutura dos Dados na Planilha

Os dados são salvos em dois momentos:

### 1. Formulário (REVISIONAL) - Adiciona nova linha
Quando a pessoa se cadastra no formulário, os seguintes campos são preenchidos:
1. **Data**: Data e hora do cadastro (formatada em pt-BR)
2. **Nome**: Nome completo informado
3. **CPF**: CPF informado
4. **Telefone**: Telefone informado
5. **Email**: Email informado
6-17. **Campos de cálculo**: Ficam vazios inicialmente

### 2. Calculadora - Atualiza linha existente
Quando a pessoa usa a calculadora, o sistema busca pelo **nome** na planilha e atualiza os campos:
1. **Modalidade**: Modalidade de crédito selecionada (Veículo, Pessoal, Consignado, Imobiliário)
2. **Data de Assinatura**: Data informada no formato mês/ano
3. **Taxa de Juros Anual (SELIC)**: Taxa SELIC calculada automaticamente para o ano
4. **Valor Financiado**: Valor original financiado (formatado como moeda)
5. **Número de Parcelas**: Número total de parcelas
6. **Valor da Parcela**: Valor calculado de cada parcela (formatado como moeda)
7. **Taxa Justa de Mercado**: Taxa considerada justa para a modalidade
8. **Taxa Original**: Taxa original contratada (igual à SELIC neste caso)
9. **É Abusivo?**: "Sim" ou "Não" (baseado na análise)
10. **Potencial de Economia**: Valor estimado de economia/restituição (formatado como moeda)
11. **Primeiro Nome**: Primeiro nome extraído do nome completo
12. **Status**: "Taxa Abusiva" ou "Dentro do Normal"

**⚠️ IMPORTANTE**: O nome usado na calculadora deve ser **exatamente igual** ao nome usado no formulário (a busca é case-insensitive e ignora espaços extras).

## ⚠️ Observações Importantes

- **Formatação automática**: Os valores monetários são formatados automaticamente como moeda brasileira (R$)
- **Taxas como porcentagem**: As taxas são formatadas automaticamente como porcentagem
- **Cabeçalhos automáticos**: Se a planilha não tiver cabeçalhos, eles serão criados automaticamente
- **Permissões**: Certifique-se de que o script tem permissão para editar a planilha. Se houver problemas, verifique as permissões em **Extensões** > **Apps Script** > **Configurações do projeto**.

## 🔧 Solução de Problemas

### Erro: "Google Sheets webhook URL não configurada"
- Verifique se a URL do webhook está configurada corretamente
- Se estiver usando variável de ambiente, verifique se o arquivo `.env` está na raiz do projeto
- Reinicie o servidor de desenvolvimento após criar/modificar o arquivo `.env`

### Dados não aparecem na planilha
- Verifique se a URL do webhook está correta
- Verifique se o script foi implantado corretamente
- Verifique os logs em **Extensões** > **Apps Script** > **Execuções**
- Verifique o console do navegador (F12) para erros JavaScript

### Erro de permissão
- Certifique-se de que escolheu "Qualquer pessoa" ao implantar
- Verifique se autorizou o script corretamente na primeira execução
- Verifique as permissões da planilha (deve permitir edição para o script)

### SPREADSHEET_ID não configurado
- Verifique se o ID da planilha foi configurado corretamente no script
- O ID está na URL da planilha entre `/d/` e `/edit`

## 📞 Suporte

Se tiver problemas, verifique:
1. Os logs do Apps Script (Extensões > Apps Script > Execuções)
2. O console do navegador (F12) para erros JavaScript
3. Se a URL do webhook está correta e acessível
4. Se as variáveis de ambiente estão configuradas corretamente

