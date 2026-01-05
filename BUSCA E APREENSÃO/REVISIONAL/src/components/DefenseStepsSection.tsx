import { FileSearch, Scale, TrendingDown, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: FileSearch,
    number: "1",
    title: "Análise do Contrato",
    description:
      'Verificamos se há juros e tarifas ilegais em seu financiamento, identificando o "erro" do banco.',
  },
  {
    icon: Scale,
    number: "2",
    title: "Defesa Imediata",
    description:
      "Entramos com a ação necessária para reverter a cobrança abusiva e suspender a ordem de busca e apreensão do seu veículo.",
  },
  {
    icon: TrendingDown,
    number: "3",
    title: "Redução da Parcela",
    description:
      "Com a revisão, o valor real da sua dívida é estabelecido, resultando em parcelas menores e justas.",
  },
  {
    icon: ShieldCheck,
    number: "4",
    title: "Seu Veículo Protegido",
    description:
      "Você continua usando seu carro ou moto enquanto discutimos o valor justo do financiamento.",
  },
];

export const DefenseStepsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary mb-4">
            Nosso Plano de Defesa Contra a Busca e Apreensão
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Um processo estruturado para proteger você e seu veículo
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-card rounded-2xl p-6 h-full shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-2 border border-border/50">
                {/* Step Number */}
                <div className="absolute -top-4 left-6 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold text-sm shadow-cta">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 mt-2 group-hover:bg-primary/20 transition-colors">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-display text-lg font-bold text-primary mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector Line (hidden on mobile and last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 border-t-2 border-dashed border-accent/30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
