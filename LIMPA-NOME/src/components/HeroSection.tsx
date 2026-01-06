import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Compass } from "lucide-react";
import sollutaLogo from "@/assets/solluta-logo.png";
import { ThemeToggle } from "./ThemeToggle";

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Theme Toggle - Fixed position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      {/* Gradient mesh background */}
      <div className="absolute inset-0 gradient-mesh" />
      
      {/* Geometric pattern */}
      <div className="absolute inset-0 pattern-dots opacity-40" />

      {/* Floating shapes - Enhanced */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl animate-pulse-soft" />

      {/* Decorative compass lines */}
      <div className="absolute top-0 left-1/2 w-px h-32 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />
      <div className="absolute bottom-0 left-1/2 w-px h-32 bg-gradient-to-t from-transparent via-secondary/30 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-2 mb-8 animate-fade-up">
                <Compass className="w-4 h-4 text-accent" />
                <span className="text-foreground/80 text-sm font-medium">
                  Assessoria Financeira Especializada
                </span>
              </div>

              {/* Headline */}
              <h1 
                className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-[1.1] mb-6 animate-fade-up"
                style={{ animationDelay: "0.1s" }}
              >
                Nome Limpo,{" "}
                <span className="text-gradient">Vida Nova</span>
              </h1>

              {/* Subtitle */}
              <p 
                className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed animate-fade-up"
                style={{ animationDelay: "0.2s" }}
              >
                Chega de portas fechadas. A <strong className="text-foreground">Solluta</strong> tem o caminho legal para remover restrições do seu CPF e devolver sua liberdade financeira.
              </p>

              {/* Trust indicators */}
              <div 
                className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10 animate-fade-up"
                style={{ animationDelay: "0.3s" }}
              >
                {["100% Legal", "Resultados Rápidos", "Atendimento Humanizado"].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-foreground/70">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div 
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up"
                style={{ animationDelay: "0.4s" }}
              >
                <Button 
                  variant="hero" 
                  onClick={scrollToContact}
                  className="group shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Quero Limpar Meu Nome
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>

            {/* Logo/Visual */}
            <div 
              className="relative flex justify-center lg:justify-end animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl scale-75 animate-pulse-soft" />
                
                {/* Logo container */}
                <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
                  <img 
                    src={sollutaLogo} 
                    alt="Solluta - Assessoria Jurídica"
                    className="w-full h-full object-contain drop-shadow-2xl animate-float"
                  />
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 glass-card rounded-2xl px-4 py-3 shadow-lg hover:shadow-xl transition-all duration-300 animate-scale-in" style={{ animationDelay: "0.6s" }}>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-semibold text-foreground">1500+ clientes atendidos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;