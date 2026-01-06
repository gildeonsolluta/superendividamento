import { Award, Users, Eye, CheckCircle } from "lucide-react";

const AuthoritySection = () => {
  const features = [
    {
      icon: Award,
      title: "Experiência Comprovada",
      description: "Anos de atuação focada em Acessoria Financeira e Previdenciária.",
    },
    {
      icon: Users,
      title: "Atendimento Personalizado",
      description: "Seu caso é único, e o tratamento também. Foco total em sua recuperação.",
    },
    {
      icon: Eye,
      title: "Transparência Total",
      description: "Você acompanha cada passo do processo, sem surpresas.",
    },
  ];

  const stats = [
    { number: "1500+", label: "Clientes Atendidos" },
    { number: "93%", label: "Taxa de Sucesso" },
    { number: "48h", label: "Tempo de Resposta" },
  ];

  return (
    <section className="py-24 md:py-32 bg-muted/50 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pattern-grid opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-widest mb-4">
            Por que escolher a Solluta
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            Nossos Resultados{" "}
            <span className="text-gradient">Falam por Nós</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="gradient-primary rounded-3xl p-8 md:p-10 mb-16 max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />
          
          <div className="relative z-10 grid grid-cols-3 gap-4 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-3xl md:text-5xl font-bold text-accent mb-2">
                  {stat.number}
                </div>
                <div className="text-primary-foreground/70 text-sm md:text-base font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="card-modern p-8 text-center group"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-accent/20 transition-all duration-300">
                <feature.icon className="w-8 h-8 text-accent" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-bold text-foreground mb-4">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          {["Processo 100% Legal", "Sigilo Absoluto", "Sem Taxas Ocultas"].map((badge, index) => (
            <div 
              key={index}
              className="flex items-center gap-2 glass-card px-5 py-3 rounded-full"
            >
              <CheckCircle className="w-4 h-4 text-accent" />
              <span className="text-foreground font-medium text-sm">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AuthoritySection;
