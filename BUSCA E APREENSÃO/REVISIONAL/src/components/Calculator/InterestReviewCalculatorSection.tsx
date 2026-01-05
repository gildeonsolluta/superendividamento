import { useState, useEffect } from "react";
import { Calculator, AlertTriangle, CheckCircle2, TrendingUp, Phone, Scale, Lock, ArrowDown } from "lucide-react";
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
  contractInstallmentValue: number;
  installmentValue: number;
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

const GOOGLE_SHEETS_WEBHOOK = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK || "";

const ANNUAL_INTEREST_RATES: Record<number, number> = {
  2000: 16.5, 2001: 19.0, 2002: 19.1, 2003: 23.3, 2004: 16.2, 2005: 19.1,
  2006: 15.3, 2007: 12.0, 2008: 12.4, 2009: 10.1, 2010: 9.9, 2011: 11.7,
  2012: 8.5, 2013: 8.2, 2014: 10.9, 2015: 13.3, 2016: 14.3, 2017: 10.1,
  2018: 6.5, 2019: 5.5, 2020: 2.0, 2021: 9.3, 2022: 13.8, 2023: 12.3,
  2024: 11.0, 2025: 15.0,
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

const getInterestRateFromYear = (year: number | null): number => {
  if (!year || year < 2000 || year > 2025) return 0;
  return ANNUAL_INTEREST_RATES[year] || 0;
};

const calculateInstallmentValue = (
  principal: number,
  annualRate: number,
  numberOfInstallments: number
): number => {
  if (!principal || !annualRate || !numberOfInstallments || numberOfInstallments <= 0) {
    return 0;
  }
  const monthlyRate = annualRate / 100 / 12;
  if (monthlyRate === 0) {
    return principal / numberOfInstallments;
  }
  const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfInstallments);
  const denominator = Math.pow(1 + monthlyRate, numberOfInstallments) - 1;
  return numerator / denominator;
};

const calculateInterestRateFromContract = (
  principal: number,
  installmentValue: number,
  numberOfInstallments: number
): number => {
  if (!principal || !installmentValue || !numberOfInstallments || numberOfInstallments <= 0) {
    return 0;
  }
  const installmentWithoutInterest = principal / numberOfInstallments;
  if (Math.abs(installmentValue - installmentWithoutInterest) < 0.01) {
    return 0;
  }
  if (installmentValue < installmentWithoutInterest) {
    return 0;
  }
  let low = 0;
  let high = 0.5;
  const tolerance = 0.01;
  const maxIterations = 200;
  
  for (let i = 0; i < maxIterations; i++) {
    const mid = (low + high) / 2;
    const annualRate = mid * 12 * 100;
    const calculatedPMT = calculateInstallmentValue(principal, annualRate, numberOfInstallments);
    const difference = Math.abs(calculatedPMT - installmentValue);
    
    if (difference < tolerance) {
      return annualRate;
    }
    
    if (calculatedPMT < installmentValue) {
      low = mid;
    } else {
      high = mid;
    }
    
    if (high - low < 0.000001) {
      break;
    }
  }
  
  return ((low + high) / 2) * 12 * 100;
};

export function InterestReviewCalculatorSection() {
  const getInitialRate = (): number => {
    return 0;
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
  const [formPreenchido, setFormPreenchido] = useState(false);

  useEffect(() => {
    // Função para verificar o estado do formulário
    const checkFormStatus = () => {
      const formPreenchidoStorage = localStorage.getItem("busca_apreensao_form_preenchido");
      setFormPreenchido(formPreenchidoStorage === "true");
    };

    // Verifica imediatamente
    checkFormStatus();

    // Listener para mudanças no localStorage (quando o formulário é preenchido em outra aba)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "busca_apreensao_form_preenchido") {
        checkFormStatus();
      }
    };

    // Listener para evento customizado (quando o formulário é preenchido na mesma aba)
    const handleFormPreenchido = (e: CustomEvent) => {
      if (e.detail?.tipo === "busca_apreensao") {
        checkFormStatus();
      }
    };

    // Adiciona listeners
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("formPreenchido", handleFormPreenchido as EventListener);

    // Também verifica periodicamente (fallback)
    const interval = setInterval(checkFormStatus, 500);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("formPreenchido", handleFormPreenchido as EventListener);
      clearInterval(interval);
    };
  }, []);

  const scrollToForm = () => {
    document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const financedValue = parseCurrency(formData.financedAmount);
    if (financedValue > 0 && formData.contractInstallmentValue > 0 && formData.numberOfInstallments > 0) {
      const calculatedRate = calculateInterestRateFromContract(
        financedValue,
        formData.contractInstallmentValue,
        formData.numberOfInstallments
      );
      
      setFormData(prev => ({ 
        ...prev, 
        annualInterestRate: calculatedRate,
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
      return false;
    }

    try {
      const modalityLabel = CREDIT_MODALITIES.find(m => m.value === modality)?.label || modality;
      
      const dadosParaEnvio = {
        tipo: "calculadora",
        nome: formData.fullName.trim(),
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

      await fetch(GOOGLE_SHEETS_WEBHOOK, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dadosParaEnvio),
      });
      
      return true;
    } catch (error) {
      console.error("Erro ao enviar para Google Sheets:", error);
      return false;
    }
  };

  const analyzeInterest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const modality = CREDIT_MODALITIES.find(m => m.value === formData.creditModality);
    const fairRate = modality?.fairRate || 25;
    const financedValue = parseCurrency(formData.financedAmount);
    
    const year = formData.signatureDate ? parseInt(formData.signatureDate.split('-')[0]) : null;
    const selicRate = year ? getInterestRateFromYear(year) : 0;
    
    const isAbusive = selicRate > 0 
      ? formData.annualInterestRate > selicRate 
      : formData.annualInterestRate > 0;
    
    let revisedInstallment = calculateInstallmentValue(
      financedValue,
      fairRate,
      formData.numberOfInstallments
    );
    
    revisedInstallment = revisedInstallment * 0.85;
    
    const desagio = Math.max(0, formData.installmentValue - revisedInstallment);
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
    <section id="calculadora" className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 mb-6">
              <Calculator className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">
                Calculadora de Revisão de Juros
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Analise Seus Juros e Descubra Quanto Pode Recuperar
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Descubra se você está pagando juros abusivos no seu financiamento e quanto pode economizar 
              com a revisão contratual. A análise é rápida, sigilosa e sem compromisso.
            </p>
            <div className="flex items-center justify-center gap-4 mt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-primary" />
                <span>Análise Legal</span>
              </div>
              <span>•</span>
              <span>100% Gratuito</span>
              <span>•</span>
              <span>Resultado Imediato</span>
            </div>
          </div>

          {/* Calculator Card */}
          <Card className="relative overflow-hidden border-border/50 shadow-xl bg-card">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-foreground">
                <Calculator className="w-7 h-7 text-primary" />
                Análise de Juros Abusivos
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              {!formPreenchido ? (
                <div className="text-center py-8 space-y-6">
                  <div className="flex justify-center">
                    <div className="p-4 rounded-full bg-primary/10 border-2 border-primary/30">
                      <Lock className="w-12 h-12 text-primary" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-foreground">
                      Preencha o Formulário Primeiro
                    </h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      Para usar a calculadora, você precisa preencher o formulário de contato primeiro. 
                      Isso nos ajuda a entender seu caso e garantir um atendimento personalizado.
                    </p>
                  </div>
                  <Button
                    onClick={scrollToForm}
                    className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 flex items-center gap-2 mx-auto"
                  >
                    <ArrowDown className="w-5 h-5" />
                    Ir para o Formulário
                  </Button>
                </div>
              ) : (
                <>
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
                <div className="mt-8 pt-6 border-t border-border animate-slide-up">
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
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-300 dark:border-green-700">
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
                      ? "bg-gradient-to-br from-destructive/10 to-amber-500/10 border border-destructive/20" 
                      : "bg-gradient-to-br from-green-100/50 dark:from-green-900/20 to-accent/10 border border-green-300 dark:border-green-700"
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
                    className="w-full h-14 text-lg font-bold bg-green-600 hover:bg-green-700 text-white transition-all duration-300 shadow-lg hover:shadow-xl"
                    onClick={() => window.open("https://wa.me/5511999999999", "_blank")}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Quero Falar com um Especialista
                  </Button>
                </div>
              )}
                </>
              )}
            </CardContent>
          </Card>

          {/* Info Box */}
          <div className="mt-8 p-4 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-muted-foreground text-center">
              <strong className="text-foreground">Importante:</strong> Esta análise é uma estimativa baseada nas informações fornecidas. 
              Os valores finais podem variar conforme a análise jurídica completa do seu caso. 
              Entre em contato conosco para uma avaliação personalizada e detalhada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

