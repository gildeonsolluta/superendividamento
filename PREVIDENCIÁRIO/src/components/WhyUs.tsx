import { CheckCircle2, Zap, Eye, Award } from "lucide-react";

const WhyUs = () => {
  const benefits = [
    {
      icon: CheckCircle2,
      title: "Zero Burocracia",
      description:
        "Eliminamos o estresse de lidar com papéis e exigências do INSS. Cuidamos de tudo para você.",
    },
    {
      icon: Award,
      title: "Análise Maximizada",
      description:
        "Nossa consultoria busca o melhor benefício, não apenas o primeiro. Garantimos que nenhum centavo seja perdido.",
    },
    {
      icon: Zap,
      title: "Agilidade e Transparência",
      description:
        "Processos claros e comunicação constante. Você acompanha cada etapa do seu pedido.",
    },
    {
      icon: Eye,
      title: "Experiência Comprovada",
      description:
        "Focados em fazer o seu direito sair do papel e chegar à sua conta.",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-secondary/10 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">
            Por Que Contar com Nossa Assessoria?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in border border-border/50 hover:-translate-y-1 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/20 w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/30 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-7 h-7 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
