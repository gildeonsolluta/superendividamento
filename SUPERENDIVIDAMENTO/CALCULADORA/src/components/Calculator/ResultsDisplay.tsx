import { CheckCircle, TrendingDown, Calculator, AlertTriangle } from "lucide-react";

interface ResultsDisplayProps {
  parcelaMaxima: number;
  dividaRevisada: number;
  desagio: number;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

export function ResultsDisplay({ 
  parcelaMaxima, 
  dividaRevisada, 
  desagio,
}: ResultsDisplayProps) {
  return (
    <div className="animate-slide-up space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Calculator className="w-5 h-5 text-primary dark:text-accent" />
        <h2 className="text-lg font-bold text-foreground dark:text-foreground">
          Resultado da Proposta de Repactuação
        </h2>
      </div>

      {/* Parcela Máxima */}
      <div className="result-card-success">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-full bg-success/20">
            <CheckCircle className="w-5 h-5 text-success" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground dark:text-foreground/80">
              Parcela Máxima Mensal (30% da Renda)
            </p>
            <p className="text-2xl font-bold text-success mt-1">
              {formatCurrency(parcelaMaxima)}
            </p>
          </div>
        </div>
      </div>

      {/* Dívida Revisada */}
      <div className="result-card-success">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-full bg-success/20">
            <TrendingDown className="w-5 h-5 text-success" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground dark:text-foreground/80">
              Total da Dívida Revisada (60 parcelas)
            </p>
            <p className="text-2xl font-bold text-success mt-1">
              {formatCurrency(dividaRevisada)}
            </p>
          </div>
        </div>
      </div>

      {/* Deságio */}
      <div className="result-card-warning">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-full bg-warning/20">
            <AlertTriangle className="w-5 h-5 text-warning" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">
              Deságio / Valor em Excesso a Ser Negociado
            </p>
            <p className="text-2xl font-bold text-warning mt-1">
              {formatCurrency(desagio)}
            </p>
            {desagio > 0 && (
              <p className="text-xs text-muted-foreground mt-2">
                Este valor excede sua capacidade de pagamento e pode ser negociado para redução.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Status de envio */}
      <div className="mt-4 p-3 rounded-lg bg-success/10 border border-success/30 animate-scale-in">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-success" />
          <p className="text-sm font-medium text-success">
            Proposta enviada para a planilha!
          </p>
        </div>
      </div>
    </div>
  );
}
