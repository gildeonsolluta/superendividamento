# Instruções para Configuração do Google Sheets

## 📋 Passo a Passo

### 1. Criar/Configurar a Planilha do Google Sheets

1. Acesse [Google Sheets](https://sheets.google.com)
2. Crie uma nova planilha ou abra uma existente
3. Na primeira linha, adicione os seguintes cabeçalhos (na ordem):
   - **Coluna A**: Data
   - **Coluna B**: Nome
   - **Coluna C**: CPF
   - **Coluna D**: Telefone
   - **Coluna E**: Email
   - **Coluna F**: Parcela Revisada
   - **Coluna G**: Deságio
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
   - **Descrição**: "Integração Formulário e Calculadora" (ou qualquer nome)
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

### 4. Atualizar as URLs nos Arquivos

1. Abra o arquivo `LANDING PAGE/src/components/LeadForm.tsx`
2. Localize a linha:
   ```typescript
   const GOOGLE_SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/...";
   ```
3. Substitua pela URL copiada no passo 3

4. Abra o arquivo `CALCULADORA/src/components/Calculator/SuperendividamentoCalculator.tsx`
5. Localize a linha:
   ```typescript
   const GOOGLE_SHEETS_WEBHOOK = "https://script.google.com/macros/s/...";
   ```
6. Substitua pela mesma URL copiada no passo 3

### 5. Testar

1. **Teste do Formulário:**
   - Preencha o formulário na landing page
   - Envie os dados
   - Verifique se uma nova linha foi adicionada na planilha com: Data, Nome, CPF, Telefone, Email
   - Os campos "Parcela Revisada" e "Deságio" devem estar vazios

2. **Teste da Calculadora:**
   - Use a calculadora com o **mesmo nome** usado no formulário
   - Preencha os dados e calcule
   - Verifique se os campos "Parcela Revisada" e "Deságio" foram preenchidos na linha correspondente ao nome

## ⚠️ Observações Importantes

- **Nome deve ser exatamente igual**: A calculadora busca pelo nome exato (ignorando maiúsculas/minúsculas e espaços extras). Certifique-se de usar o mesmo nome no formulário e na calculadora.

- **Ordem dos dados**: Os dados são salvos na ordem exata da planilha:
  1. Data (preenchida automaticamente)
  2. Nome
  3. CPF
  4. Telefone
  5. Email
  6. Parcela Revisada (preenchida pela calculadora)
  7. Deságio (preenchido pela calculadora)

- **Formato de moeda**: Os valores de "Parcela Revisada" e "Deságio" são formatados automaticamente como moeda brasileira (R$).

- **Permissões**: Certifique-se de que o script tem permissão para editar a planilha. Se houver problemas, verifique as permissões em **Extensões** > **Apps Script** > **Configurações do projeto**.

## 🔧 Solução de Problemas

### Erro: "Nome não encontrado na planilha"
- Verifique se o nome usado na calculadora é exatamente igual ao do formulário
- Verifique espaços extras no início ou fim do nome
- A busca é case-insensitive (não diferencia maiúsculas/minúsculas)

### Dados não aparecem na planilha
- Verifique se a URL do webhook está correta nos arquivos
- Verifique se o script foi implantado corretamente
- Verifique os logs em **Extensões** > **Apps Script** > **Execuções**

### Erro de permissão
- Certifique-se de que escolheu "Qualquer pessoa" ao implantar
- Verifique se autorizou o script corretamente na primeira execução

## 📞 Suporte

Se tiver problemas, verifique:
1. Os logs do Apps Script (Extensões > Apps Script > Execuções)
2. O console do navegador (F12) para erros JavaScript
3. Se a URL do webhook está correta e acessível

