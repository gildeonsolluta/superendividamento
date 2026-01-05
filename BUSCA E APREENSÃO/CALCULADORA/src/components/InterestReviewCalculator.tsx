import { useState, useEffect } from "react";
import { Sun, Moon, Calculator, AlertTriangle, CheckCircle2, TrendingUp, Phone } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FormData {
  fullName: string;
  creditModality: string;
  signatureDate: string;
  annualInterestRate: number;
  financedAmount: string;
  numberOfInstallments: number;
  contractInstallmentValue: number; // Parcela do contrato informada pelo usuário
  installmentValue: number; // Parcela calculada automaticamente (deve ser igual à parcela do contrato após deduzir a taxa)
}

interface AnalysisResult {
  firstName: string;
  isAbusive: boolean;
  fairRate: number;
  potentialSavings: number;
  originalRate: number;
  revisedInstallment: number;
  desagio: number;
}

const CREDIT_MODALITIES = [
  { value: "veiculo", label: "Veículo", fairRate: 18 },
  { value: "pessoal", label: "Pessoal", fairRate: 35 },
  { value: "consignado", label: "Consignado", fairRate: 24 },
  { value: "imobiliario", label: "Imobiliário", fairRate: 12 },
];

// URL do Google Apps Script Webhook - Configure após criar o script
// Instruções: BUSCA & APREENSÃO/CALCULADORA/INSTRUCOES_GOOGLE_SHEETS.md
const GOOGLE_SHEETS_WEBHOOK = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK || "";

// Taxas SELIC históricas do BACEN (Banco Central do Brasil) - Taxa básica de juros anual
// Fonte: Banco Central do Brasil - Séries Temporais (valores médios anuais aproximados)
// NOTA: Estas são as taxas SELIC (taxa básica), não as taxas contratadas de empréstimos
// As taxas contratadas são geralmente muito superiores à SELIC devido ao spread bancário
const ANNUAL_INTEREST_RATES: Record<number, number> = {
  2000: 16.5,  // SELIC média anual
  2001: 19.0,  // SELIC média anual
  2002: 19.1,  // SELIC média anual
  2003: 23.3,  // SELIC média anual
  2004: 16.2,  // SELIC média anual
  2005: 19.1,  // SELIC média anual
  2006: 15.3,  // SELIC média anual
  2007: 12.0,  // SELIC média anual
  2008: 12.4,  // SELIC média anual
  2009: 10.1,  // SELIC média anual
  2010: 9.9,   // SELIC média anual
  2011: 11.7,  // SELIC média anual
  2012: 8.5,   // SELIC média anual
  2013: 8.2,   // SELIC média anual
  2014: 10.9,  // SELIC média anual
  2015: 13.3,  // SELIC média anual
  2016: 14.3,  // SELIC média anual
  2017: 10.1,  // SELIC média anual
  2018: 6.5,   // SELIC média anual
  2019: 5.5,   // SELIC média anual
  2020: 2.0,   // SELIC média anual
  2021: 9.3,   // SELIC média anual
  2022: 13.8,  // SELIC média anual
  2023: 12.3,  // SELIC média anual
  2024: 11.0,  // SELIC média anual (aproximada)
  2025: 15.0,  // SELIC (mantida em 15% pelo COPOM)
};

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

const parseCurrency = (value: string): number => {
  return Number(value.replace(/\D/g, "")) / 100;
};

// Função para calcular a taxa de juros automaticamente baseada no ano
const getInterestRateFromYear = (year: number | null): number => {
  if (!year || year < 2000 || year > 2025) {
    return 0; // Retorna 0 se o ano não for válido
  }
  return ANNUAL_INTEREST_RATES[year] || 0;
};

// Função para calcular o valor da parcela (PMT - Payment)
// Fórmula: PMT = PV * (r * (1 + r)^n) / ((1 + r)^n - 1)
// Onde: PV = valor presente, r = taxa mensal, n = número de parcelas
const calculateInstallmentValue = (
  principal: number,
  annualRate: number,
  numberOfInstallments: number
): number => {
  if (!principal || !annualRate || !numberOfInstallments || numberOfInstallments <= 0) {
    return 0;
  }
  
  // Converter taxa anual para mensal (taxa efetiva)
  const monthlyRate = annualRate / 100 / 12;
  
  // Se a taxa for zero, simplesmente dividir o principal pelo número de parcelas
  if (monthlyRate === 0) {
    return principal / numberOfInstallments;
  }
  
  // Calcular PMT usando a fórmula de financiamento
  const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfInstallments);
  const denominator = Math.pow(1 + monthlyRate, numberOfInstallments) - 1;
  
  return numerator / denominator;
};

// Função para calcular a taxa de juros anual do contrato original
// Processo:
// 1. Pega o valor total do financiamento (principal)
// 2. Divide pelo número de parcelas para obter o valor sem juros
// 3. Compara com o valor da parcela original informado
// 4. A partir dessa diferença, descobre qual a taxa de juros anual do contrato
// Usa busca binária para encontrar a taxa que produz o valor da parcela informado
const calculateInterestRateFromContract = (
  principal: number,
  installmentValue: number,
  numberOfInstallments: number
): number => {
  if (!principal || !installmentValue || !numberOfInstallments || numberOfInstallments <= 0) {
    return 0;
  }

  // 1. Calcular o valor da parcela sem juros (valor total ÷ número de parcelas)
  const installmentWithoutInterest = principal / numberOfInstallments;

  // 2. Se a parcela original for igual ao valor sem juros, a taxa é zero
  if (Math.abs(installmentValue - installmentWithoutInterest) < 0.01) {
    return 0;
  }

  // 3. Se a parcela original for menor que o valor sem juros, retorna 0 (dados inválidos)
  if (installmentValue < installmentWithoutInterest) {
    return 0;
  }

  // 4. A diferença entre a parcela original e o valor sem juros indica os juros
  // Agora precisamos descobrir qual taxa anual produz essa diferença
  // Usamos busca binária para encontrar a taxa mensal que, quando aplicada,
  // resulta no valor da parcela original informado

  let low = 0; // Taxa mensal mínima (0%)
  let high = 0.5; // Taxa mensal máxima (50% ao mês = 600% ao ano)
  const tolerance = 0.01; // Tolerância de R$ 0,01 na parcela
  const maxIterations = 200;
  
  for (let i = 0; i < maxIterations; i++) {
    const mid = (low + high) / 2; // Taxa mensal média
    const annualRate = mid * 12 * 100; // Converter para taxa anual
    
    // Testar essa taxa: calcular qual seria o valor da parcela com essa taxa
    const calculatedPMT = calculateInstallmentValue(principal, annualRate, numberOfInstallments);
    
    // Comparar com o valor da parcela original informado
    const difference = Math.abs(calculatedPMT - installmentValue);
    
    // Se a diferença for muito pequena, encontramos a taxa correta
    if (difference < tolerance) {
      return annualRate;
    }
    
    // Ajustar os limites da busca binária
    if (calculatedPMT < installmentValue) {
      // A parcela calculada é menor que a original, então a taxa precisa ser maior
      low = mid;
    } else {
      // A parcela calculada é maior que a original, então a taxa precisa ser menor
      high = mid;
    }
    
    // Se a diferença entre low e high for muito pequena, parar
    if (high - low < 0.000001) {
      break;
    }
  }
  
  // Retornar a taxa anual encontrada (média entre os limites finais)
  return ((low + high) / 2) * 12 * 100;
};

export function InterestReviewCalculator() {
  const { theme, toggleTheme } = useTheme();
  
  // Calcular taxa inicial baseada na data (se houver)
  const getInitialRate = (): number => {
    return 0; // Inicialmente zero até que a data seja selecionada
  };
  
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    creditModality: "",
    signatureDate: "",
    annualInterestRate: getInitialRate(),
    financedAmount: "",
    numberOfInstallments: 12,
    contractInstallmentValue: 0,
    installmentValue: 0,
  });
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Calcular a taxa de juros do contrato quando parcela do contrato, valor financiado e número de parcelas estiverem disponíveis
  useEffect(() => {
    const financedValue = parseCurrency(formData.financedAmount);
    if (financedValue > 0 && formData.contractInstallmentValue > 0 && formData.numberOfInstallments > 0) {
      // Deduzir a taxa do contrato com base nos valores informados
      const calculatedRate = calculateInterestRateFromContract(
        financedValue,
        formData.contractInstallmentValue,
        formData.numberOfInstallments
      );
      
      // Atualizar a taxa e a parcela em uma única chamada
      setFormData(prev => ({ 
        ...prev, 
        annualInterestRate: calculatedRate,
        // A parcela calculada automaticamente deve ser igual à parcela do contrato
        installmentValue: prev.contractInstallmentValue
      }));
    } else {
      setFormData(prev => ({ ...prev, annualInterestRate: 0, installmentValue: 0 }));
    }
  }, [formData.financedAmount, formData.contractInstallmentValue, formData.numberOfInstallments]);

  const handleCurrencyInput = (value: string) => {
    const numericValue = value.replace(/\D/g, "");
    if (numericValue === "") {
      setFormData(prev => ({ ...prev, financedAmount: "" }));
      return;
    }
    const formatted = formatCurrency(Number(numericValue) / 100);
    setFormData(prev => ({ ...prev, financedAmount: formatted }));
  };

  const sendToGoogleSheets = async (result: AnalysisResult, modality: string, revisedInstallment: number, desagio: number) => {
    if (!GOOGLE_SHEETS_WEBHOOK) {
      console.warn("Google Sheets webhook URL não configurada");
      return false; // Não bloqueia o fluxo se o webhook não estiver configurado
    }

    try {
      const modalityLabel = CREDIT_MODALITIES.find(m => m.value === modality)?.label || modality;
      
      const dadosParaEnvio = {
        tipo: "calculadora", // Identifica que vem da calculadora
        nome: formData.fullName.trim(), // Remove espaços extras para busca
        modalidade: modalityLabel,
        dataAssinatura: formData.signatureDate,
        taxaJuros: formData.annualInterestRate,
        valorFinanciado: parseCurrency(formData.financedAmount),
        numeroParcelas: formData.numberOfInstallments,
        valorParcela: formData.installmentValue,
        parcelaOriginal: formData.installmentValue,
        parcelaRevisada: revisedInstallment,
        desagio: desagio,
        taxaJusta: result.fairRate,
        taxaOriginal: result.originalRate,
        eAbusivo: result.isAbusive,
        potencialEconomia: result.potentialSavings,
        primeiroNome: result.firstName,
      };

      console.log("Enviando dados para Google Sheets:", dadosParaEnvio);

      await fetch(GOOGLE_SHEETS_WEBHOOK, {
        method: "POST",
        mode: "no-cors", // Necessário para Google Apps Script
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dadosParaEnvio),
      });
      
      console.log("Dados enviados para Google Sheets com sucesso");
      return true;
    } catch (error) {
      console.error("Erro ao enviar para Google Sheets:", error);
      return false;
    }
  };

  const analyzeInterest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    
    // Simula processamento (mesmo comportamento visual)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const modality = CREDIT_MODALITIES.find(m => m.value === formData.creditModality);
    const fairRate = modality?.fairRate || 25;
    const financedValue = parseCurrency(formData.financedAmount);
    
    // Obter a taxa SELIC do ano da assinatura
    const year = formData.signatureDate ? parseInt(formData.signatureDate.split('-')[0]) : null;
    const selicRate = year ? getInterestRateFromYear(year) : 0;
    
    // Abusividade: só não é abusivo se não ultrapassar a taxa SELIC
    // Se não houver SELIC válida, considera abusivo se a taxa do contrato for maior que 0
    const isAbusive = selicRate > 0 
      ? formData.annualInterestRate > selicRate 
      : formData.annualInterestRate > 0;
    
    // Parcela revisada: calcular com a taxa justa (fairRate) ao invés da taxa do contrato
    let revisedInstallment = calculateInstallmentValue(
      financedValue,
      fairRate,
      formData.numberOfInstallments
    );
    
    // Reduzir a parcela revisada em 15%
    revisedInstallment = revisedInstallment * 0.85;
    
    // Deságio: diferença entre parcela original e parcela revisada (já reduzida em 15%)
    const desagio = Math.max(0, formData.installmentValue - revisedInstallment);
    
    // Usar o deságio como economia potencial
    const potentialSavings = desagio * formData.numberOfInstallments;

    const analysisResult: AnalysisResult = {
      firstName: formData.fullName.split(" ")[0],
      isAbusive,
      fairRate,
      potentialSavings,
      originalRate: formData.annualInterestRate,
      revisedInstallment,
      desagio,
    };

    setResult(analysisResult);

    // Envia para Google Sheets
    const sent = await sendToGoogleSheets(analysisResult, formData.creditModality, revisedInstallment, desagio);
    
    if (sent) {
      toast.success("Dados enviados para a planilha com sucesso!");
    } else if (GOOGLE_SHEETS_WEBHOOK) {
      toast.error("Erro ao enviar dados. Verifique a conexão.");
    }
    
    setIsAnalyzing(false);
  };

  const isFormValid = formData.fullName && formData.creditModality && 
    formData.signatureDate && formData.annualInterestRate > 0 && 
    formData.financedAmount && formData.numberOfInstallments > 0 &&
    formData.contractInstallmentValue > 0;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="relative overflow-hidden border-border/50 shadow-xl bg-card">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-all duration-300"
          aria-label="Alternar tema"
        >
          {theme === "light" ? (
            <Moon className="w-5 h-5 text-foreground" />
          ) : (
            <Sun className="w-5 h-5 text-foreground" />
          )}
        </button>

        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 text-2xl font-bold text-foreground">
            <Calculator className="w-7 h-7 text-primary" />
            Análise de Juros Abusivos
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={analyzeInterest} className="space-y-5">
            {/* Nome Completo */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-foreground font-medium">
                Nome Completo
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Digite seu nome completo"
                value={formData.fullName}
                onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                className="bg-background border-input focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {/* Modalidade de Crédito */}
            <div className="space-y-2">
              <Label htmlFor="creditModality" className="text-foreground font-medium">
                Modalidade de Crédito
              </Label>
              <Select
                value={formData.creditModality}
                onValueChange={(value) => setFormData(prev => ({ ...prev, creditModality: value }))}
              >
                <SelectTrigger className="bg-background border-input">
                  <SelectValue placeholder="Selecione a modalidade" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {CREDIT_MODALITIES.map((modality) => (
                    <SelectItem key={modality.value} value={modality.value}>
                      {modality.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Data de Assinatura */}
            <div className="space-y-2">
              <Label htmlFor="signatureDate" className="text-foreground font-medium">
                Data de Assinatura (Mês/Ano)
              </Label>
              <Input
                id="signatureDate"
                type="month"
                value={formData.signatureDate}
                onChange={(e) => {
                  setFormData(prev => ({ 
                    ...prev, 
                    signatureDate: e.target.value
                  }));
                }}
                className="bg-background border-input focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {/* Valor Financiado */}
            <div className="space-y-2">
              <Label htmlFor="financedAmount" className="text-foreground font-medium">
                Valor Original Financiado (R$)
              </Label>
              <Input
                id="financedAmount"
                type="text"
                placeholder="R$ 0,00"
                value={formData.financedAmount}
                onChange={(e) => handleCurrencyInput(e.target.value)}
                className="bg-background border-input focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {/* Número de Parcelas */}
            <div className="space-y-2">
              <Label htmlFor="numberOfInstallments" className="text-foreground font-medium">
                Número de Parcelas
              </Label>
              <Input
                id="numberOfInstallments"
                type="number"
                min="1"
                max="360"
                placeholder="12"
                value={formData.numberOfInstallments || ""}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 0;
                  if (value >= 1 && value <= 360) {
                    setFormData(prev => ({ ...prev, numberOfInstallments: value }));
                  }
                }}
                className="bg-background border-input focus:ring-2 focus:ring-primary/30"
              />
              <p className="text-xs text-muted-foreground">
                Informe o número total de parcelas do financiamento
              </p>
            </div>

            {/* Valor da Parcela do Contrato */}
            <div className="space-y-2">
              <Label htmlFor="contractInstallmentValue" className="text-foreground font-medium">
                Valor da Parcela do Contrato
                <span className="text-destructive ml-1">*</span>
              </Label>
              <Input
                id="contractInstallmentValue"
                type="number"
                min="0"
                step="0.01"
                placeholder="2.500,00"
                value={formData.contractInstallmentValue || ""}
                onChange={(e) => {
                  const value = parseFloat(e.target.value) || 0;
                  setFormData(prev => ({ ...prev, contractInstallmentValue: value }));
                }}
                className="bg-background border-input focus:ring-2 focus:ring-primary/30"
              />
              <p className="text-xs text-muted-foreground">
                Informe o valor da parcela mensal do seu contrato de financiamento
              </p>
            </div>


            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!isFormValid || isAnalyzing}
              className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 disabled:opacity-50"
            >
              {isAnalyzing ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Analisando...
                </span>
              ) : (
                "Analisar Juros e Ver Resultado"
              )}
            </Button>
          </form>

          {/* Results Section */}
          {result && (
            <div className="mt-8 pt-6 border-t border-border animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Análise Concluída para {result.firstName}
              </h3>

              {/* Status Badge */}
              <div className="mb-6">
                {result.isAbusive ? (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/15 text-destructive border border-destructive/30">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="font-semibold text-destructive">Abusividade Encontrada</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/15 text-success border border-success/30">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-semibold">Abusividade Não Encontrada</span>
                  </div>
                )}
              </div>

              {/* Parcela Revisada */}
              <div className="p-6 rounded-xl mb-6 bg-primary/5 border border-primary/20">
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Calculator className="w-5 h-5" />
                  <span className="text-sm font-medium">Parcela Revisada</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-foreground">Valor da Parcela Revisada:</span>
                  <span className="text-2xl font-bold text-primary">
                    {formatCurrency(result.revisedInstallment)}
                  </span>
                </div>
              </div>

              {/* Savings Display */}
              <div className={cn(
                "p-6 rounded-xl mb-6",
                result.isAbusive 
                  ? "bg-gradient-to-br from-destructive/10 to-warning/10 border border-destructive/20" 
                  : "bg-gradient-to-br from-success/10 to-accent/10 border border-success/20"
              )}>
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-sm">Potencial Estimado de Economia/Restituição Total</span>
                </div>
                <p className="text-4xl font-bold text-foreground">
                  {formatCurrency(result.potentialSavings)}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Economia total considerando {formData.numberOfInstallments} parcelas
                </p>
              </div>

              {/* CTA Button */}
              <Button
                className="w-full h-14 text-lg font-bold bg-success hover:bg-success/90 text-success-foreground transition-all duration-300 shadow-lg hover:shadow-xl"
                onClick={() => window.open("https://wa.me/5511999999999", "_blank")}
              >
                <Phone className="w-5 h-5 mr-2" />
                Quero Falar com um Especialista
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
