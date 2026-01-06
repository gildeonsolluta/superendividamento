import { Users, Calculator, PhoneOff, CheckCircle } from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Negociação Única",
    description:
      "Acabamos com a confusão! Reunimos todas as suas dívidas (cartão de crédito, cheque especial, empréstimos) em um único processo judicial.",
  },
  {
    icon: Calculator,
    title: "Plano de Pagamento Justo",
    description:
      "Criamos um plano que realmente cabe no seu orçamento, preservando o valor mínimo que você precisa para despesas básicas (moradia, saúde, alimentação).",
  },
  {
    icon: PhoneOff,
    title: "Fim das Cobranças Agressivas",
    description:
      "Uma vez iniciado o processo, as ligações e pressões dos credores são suspensas, dando a você a paz necessária para recomeçar.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-20 md:py-24 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            O Que a Solluta Faz por Você com a Lei do Superendividamento?
          </h2>
          <p className="text-base sm:text-lg text-foreground/80 dark:text-foreground/90 max-w-2xl mx-auto leading-relaxed">
            Nossa equipe especializada aplica a Lei 14.181 em seu favor,
            garantindo proteção legal e um recomeço financeiro digno.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 md:p-8 rounded-2xl bg-card border border-border/50 hover:border-accent/50 hover:shadow-xl transition-all duration-300 animate-fade-in hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                <benefit.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-foreground/85 dark:text-foreground/90 leading-relaxed mb-4">
                {benefit.description}
              </p>
              <div className="flex items-center gap-2 text-accent font-medium">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm">Garantido por Lei</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
