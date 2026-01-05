import { MessageCircle, ClipboardCheck, CheckCircle } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: MessageCircle,
      title: "Contato e Avaliação Gratuita",
      description:
        "Você nos envia seu histórico e tiramos todas as suas dúvidas pelo WhatsApp.",
    },
    {
      number: "02",
      icon: ClipboardCheck,
      title: "Planejamento Personalizado",
      description:
        "Nossa equipe prepara o processo e garante que toda a documentação esteja perfeita para o INSS.",
    },
    {
      number: "03",
      icon: CheckCircle,
      title: "Concessão do Benefício",
      description:
        "Acompanhamos o processo até a aprovação e garantimos que o valor esteja correto.",
    },
  ];

  return (
    <section id="como-funciona" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Receber Seu Benefício É Mais Simples do Que Parece
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="relative flex flex-col md:flex-row items-center gap-8 animate-slide-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Connecting Line (hidden on last item) */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-10 md:left-24 top-24 md:top-12 w-0.5 h-24 md:h-0 md:w-24 bg-accent/30 hidden md:block" />
                  )}

                  {/* Step Number Circle */}
                  <div className="relative flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-2xl font-bold text-white">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 bg-card rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-border/50">
                    <div className="flex items-start gap-4">
                      <div className="bg-accent/10 w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-primary mb-3">
                          {step.title}
                        </h3>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
