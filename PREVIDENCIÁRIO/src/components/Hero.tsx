import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá, gostaria de informações sobre Salário Maternidade", "_blank");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/96 to-background/85 z-10" />
        <img
          src={heroImage}
          alt="Salário Maternidade - Assessoria Solluta"
          className="w-full h-full object-cover opacity-25"
        />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary mb-6 leading-tight text-balance animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            Salário Maternidade: Garanta Seu Direito com a Solluta
          </h1>
          
          <p 
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto text-balance leading-relaxed animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Não perca tempo com a burocracia do INSS. Somos sua assessoria especializada para garantir que você receba o salário maternidade de forma rápida e integral.
          </p>

          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Button
              size="xl"
              variant="hero"
              onClick={handleWhatsAppClick}
              className="group shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Quero Garantir Meu Salário Maternidade
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-3xl mx-auto">
            {[
              { number: "1000+", label: "Clientes Atendidos" },
              { number: "97%", label: "Taxa de Aprovação" },
              { number: "R$ 1.5M+", label: "Em Benefícios Liberados" },
              { number: "5", label: "Anos de Experiência na Área" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in bg-card/50 backdrop-blur-sm rounded-xl p-4 border border-border/50 hover:border-accent/50 transition-all duration-300"
                style={{ animationDelay: `${(index * 100) + 400}ms` }}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-accent mb-2">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
