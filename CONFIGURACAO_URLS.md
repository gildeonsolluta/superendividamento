# Configuração de URLs - Landing Pages e Calculadoras

Este documento explica como configurar as URLs de redirecionamento entre as landing pages e suas respectivas calculadoras.

## Variáveis de Ambiente

As URLs das calculadoras podem ser configuradas através de variáveis de ambiente usando o prefixo `VITE_`:

### Superendividamento

**Landing Page:** `SUPERENDIVIDAMENTO/LANDING PAGE`
**Calculadora:** `SUPERENDIVIDAMENTO/CALCULADORA`

**Variável de ambiente:**
```env
VITE_CALCULATOR_URL=/calculadora-superendividamento
```

Ou para URL completa:
```env
VITE_CALCULATOR_URL=https://solluta.com.br/calculadora-superendividamento
```

### Busca e Apreensão

**Landing Page:** `BUSCA E APREENSÃO/REVISIONAL`
**Calculadora:** `BUSCA E APREENSÃO/CALCULADORA`

**Variável de ambiente:**
```env
VITE_CALCULATOR_URL=/calculadora-busca-apreensao
```

Ou para URL completa:
```env
VITE_CALCULATOR_URL=https://solluta.com.br/calculadora-busca-apreensao
```

## Como Configurar

### Opção 1: Arquivo .env

Crie um arquivo `.env` na raiz de cada projeto (Landing Page e Calculadora):

**SUPERENDIVIDAMENTO/LANDING PAGE/.env**
```env
VITE_CALCULATOR_URL=/calculadora-superendividamento
```

**BUSCA E APREENSÃO/REVISIONAL/.env**
```env
VITE_CALCULATOR_URL=/calculadora-busca-apreensao
```

### Opção 2: URLs Absolutas (Produção)

Para produção, use URLs completas:

```env
VITE_CALCULATOR_URL=https://solluta.com.br/calculadora-superendividamento
```

## Comportamento

- **URLs relativas** (começando com `/` ou `.`): Navega na mesma aba
- **URLs absolutas** (começando com `http://` ou `https://`): Abre em nova aba

## Locais onde os botões foram adicionados

### Superendividamento
1. **HeroSection** - Botão "Usar Calculadora Agora" (botão principal)
2. **LeadForm** - Redirecionamento automático após envio do formulário
3. **FinalCTA** - Botão "Usar Calculadora" (botão secundário)

### Busca e Apreensão
1. **HeroSection** - Botão "Acessar Calculadora de Juros" (abaixo dos indicadores de confiança)
2. **LeadForm** - Redirecionamento automático após envio do formulário
3. **FinalCTASection** - Botão "Usar Calculadora" (botão secundário)

## Desenvolvimento Local

Para desenvolvimento local, você pode usar:

```env
# Superendividamento
VITE_CALCULATOR_URL=http://localhost:8080

# Busca e Apreensão
VITE_CALCULATOR_URL=http://localhost:8080
```

**Nota:** Certifique-se de que as calculadoras estejam rodando nas portas corretas antes de testar os redirecionamentos.

