import { useState, useEffect } from "react";
import { toast } from "sonner";
import { CalculatorForm } from "./CalculatorForm";
import { ResultsDisplay } from "./ResultsDisplay";
import { Scale, Calculator, Lock, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CalculationResult {
  parcelaMaxima: number;
  dividaRevisada: number;
  desagio: number;
}

const MAX_INSTALLMENTS = 60;
const MAX_PERCENTAGE = 0.30;
// Usando o mesmo webhook do formulário para manter consistência
const GOOGLE_SHEETS_WEBHOOK = "https://script.google.com/macros/s/AKfycbw1IA9RCgYmbeZgo0wgZD6V-mhaaZ2SwO6W_zM4kbCZeUkKKL-MHv2f6h484e_GnVnimQ/exec";

export function CalculatorSection() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [formPreenchido, setFormPreenchido] = useState(false);

  useEffect(() => {
    // Função para verificar o estado do formulário
    const checkFormStatus = () => {
      const formPreenchidoStorage = localStorage.getItem("superendividamento_form_preenchido");
      setFormPreenchido(formPreenchidoStorage === "true");
    };

    // Verifica imediatamente
    checkFormStatus();

    // Listener para mudanças no localStorage (quando o formulário é preenchido em outra aba)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "superendividamento_form_preenchido") {
        checkFormStatus();
      }
    };

    // Listener para evento customizado (quando o formulário é preenchido na mesma aba)
    const handleFormPreenchido = (e: CustomEvent) => {
      if (e.detail?.tipo === "superendividamento") {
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

  const calculateAndSave = async (data: { nome: string; renda: number; divida: number }) => {
    setIsLoading(true);
    setResult(null);

    try {
      // Calculate
      const parcelaMaxima = data.renda * MAX_PERCENTAGE;
      const dividaRevisada = parcelaMaxima * MAX_INSTALLMENTS;
      const desagio = Math.max(0, data.divida - dividaRevisada);

      // Send to Google Sheets - busca pelo nome e atualiza Parcela Revisada e Deságio
      await fetch(GOOGLE_SHEETS_WEBHOOK, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tipo: "calculadora", // Identifica que vem da calculadora
          nome: data.nome.trim(), // Remove espaços extras para busca
          parcelaRevisada: parcelaMaxima,
          desagio: desagio,
        }),
      });

      setResult({
        parcelaMaxima,
        dividaRevisada,
        desagio,
      });

      toast.success("Cálculo realizado e enviado para a planilha!");
    } catch (error) {
      console.error("Erro ao enviar:", error);
      toast.error("Erro ao enviar a proposta. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="calculadora" className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/40 rounded-full px-4 py-2 mb-6 shadow-sm">
              <Calculator className="w-5 h-5 text-accent" />
              <span className="text-sm font-semibold text-foreground">
                Calculadora de Superendividamento
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Calcule Seu Plano de Pagamento
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Descubra quanto você pode pagar mensalmente de acordo com a Lei 14.181/2021.
              A calculadora considera 30% da sua renda líquida por até 60 meses.
            </p>
            <div className="flex items-center justify-center gap-4 mt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-primary" />
                <span>Lei 14.181/2021</span>
              </div>
              <span>•</span>
              <span>30% da renda líquida</span>
              <span>•</span>
              <span>Até 60 meses</span>
            </div>
          </div>

          {/* Calculator Card */}
          <div className="card-elevated p-6 md:p-8 lg:p-10">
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
                  className="btn-cta text-lg px-8 py-6 flex items-center gap-2 mx-auto"
                >
                  <ArrowDown className="w-5 h-5" />
                  Ir para o Formulário
                </Button>
              </div>
            ) : (
              <>
                <CalculatorForm onCalculate={calculateAndSave} isLoading={isLoading} />

                {/* Results */}
                {result && (
                  <div className="mt-8 pt-8 border-t border-border">
                    <ResultsDisplay
                      parcelaMaxima={result.parcelaMaxima}
                      dividaRevisada={result.dividaRevisada}
                      desagio={result.desagio}
                    />
                  </div>
                )}
              </>
            )}
          </div>

          {/* Info Box */}
          <div className="mt-8 p-4 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-muted-foreground text-center">
              <strong className="text-foreground">Importante:</strong> Este cálculo é uma estimativa baseada na Lei do Superendividamento. 
              Os valores finais podem variar conforme a análise do seu caso específico. 
              Entre em contato conosco para uma avaliação personalizada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

