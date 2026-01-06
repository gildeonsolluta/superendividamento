import { Shield, TrendingDown } from "lucide-react";

const HeroSection = () => {
  const scrollToForm = () => {
    document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary via-primary to-secondary overflow-hidden">
      {/* Background Pattern - Enhanced */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-solluta-light rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10 py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <Shield className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-primary-foreground/90">
              Lei 14.181 - Proteção Garantida
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary-foreground leading-tight mb-6 animate-fade-in text-balance" style={{ animationDelay: "0.1s" }}>
            Basta! Livre-se das Dívidas Impagáveis e{" "}
            <span className="text-accent">Preserve Seu Mínimo Existencial</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 mb-6 max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Se suas contas ultrapassam sua capacidade de pagar, a Lei do
            Superendividamento (14.181) é a solução. A Solluta renegocia todas as
            suas dívidas em um só lugar, legalmente.
          </p>

          {/* Urgency Call */}
          <p className="text-base md:text-lg font-semibold text-accent mb-10 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            Pare de se sacrificar! A lei garante seu direito de viver com
            dignidade enquanto você paga o que é justo.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center items-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <button
              onClick={scrollToForm}
              className="btn-cta text-base sm:text-lg px-8 sm:px-10 py-4 sm:py-5 rounded-xl flex items-center gap-2 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Preencher Formulário e Calcular
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 mt-12 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div className="flex items-center gap-2 text-primary-foreground/80 bg-primary-foreground/5 backdrop-blur-sm rounded-full px-4 py-2 border border-primary-foreground/10">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
              <span className="text-xs sm:text-sm font-medium">100% Sigiloso</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/80 bg-primary-foreground/5 backdrop-blur-sm rounded-full px-4 py-2 border border-primary-foreground/10">
              <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
              <span className="text-xs sm:text-sm font-medium">Redução de até 70%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
