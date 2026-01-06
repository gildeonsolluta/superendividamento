import { Baby, Shield, Heart, FileText } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Baby,
      title: "Salário Maternidade",
      description:
        "Auxílio para mães e pais, garantindo o recebimento rápido e integral durante o período de licença. Nosso foco principal!",
      highlight: true,
    },
    {
      icon: Shield,
      title: "Aposentadoria",
      description:
        "Planejamento completo para escolher a melhor regra e garantir o teto máximo do seu benefício, sem surpresas.",
    },
    {
      icon: Heart,
      title: "BPC/LOAS",
      description:
        "Assessoria para benefícios assistenciais de idosos e pessoas com deficiência que precisam de amparo do Governo.",
    },
    {
      icon: FileText,
      title: "Outros Benefícios",
      description:
        "Auxílio-doença, pensão por morte e revisões de valores já concedidos.",
    },
  ];

  return (
    <section id="servicos" className="py-24 md:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">
            Seu Direito em Nossas Mãos: Nossos Principais Benefícios
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHighlight = 'highlight' in service && service.highlight;
            return (
              <div
                key={index}
                className={`bg-card rounded-xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group animate-fade-in border ${
                  isHighlight 
                    ? "border-accent ring-2 ring-accent/20" 
                    : "border-border/50"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {isHighlight && (
                  <span className="inline-block bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    Foco Principal
                  </span>
                )}
                <div className={`${isHighlight ? "bg-accent/20" : "bg-accent/10"} w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300`}>
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
