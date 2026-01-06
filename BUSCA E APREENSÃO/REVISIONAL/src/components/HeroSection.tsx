import { AlertTriangle, Shield, Car } from "lucide-react";
import { LeadForm } from "./LeadForm";

export const HeroSection = () => {

  return (
    <section id="formulario" className="relative min-h-screen bg-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_hsl(var(--solluta-dark))_0%,_transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,_hsl(var(--solluta-medium))_0%,_transparent_50%)]" />
      </div>

      <div className="container relative z-10 py-8 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6 text-center lg:text-left order-2 lg:order-1">
            {/* Alert Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/20 dark:bg-accent/30 text-accent border border-accent/40 dark:border-accent/50 px-4 py-2 rounded-full text-sm font-semibold animate-pulse shadow-sm">
              <AlertTriangle className="w-4 h-4" />
              ALERTA MÁXIMO
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-foreground leading-tight animate-slide-up">
              Seu Carro ou Moto Corre Risco?{" "}
              <span className="text-accent">
                Bloqueie a Busca e Apreensão HOJE!
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-foreground/90 dark:text-foreground/95 leading-relaxed animate-slide-up animation-delay-100">
              Se o atraso das parcelas virou uma ameaça, você precisa de uma{" "}
              <strong className="text-foreground">ação imediata</strong>. A Solluta revisa os
              juros abusivos do seu financiamento e impede legalmente que você
              perca seu veículo.
            </p>

            {/* Urgency Box */}
            <div className="bg-accent/15 dark:bg-accent/20 border border-accent/30 dark:border-accent/40 text-foreground p-5 rounded-2xl animate-slide-up animation-delay-200">
              <p className="font-semibold text-base sm:text-lg flex items-center justify-center lg:justify-start gap-3">
                <Shield className="w-6 h-6 flex-shrink-0 text-accent" />
                O tempo é seu maior inimigo. Aja agora para proteger seu bem e
                sua família.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 animate-slide-up animation-delay-300">
              <div className="flex items-center gap-2 text-foreground/85 dark:text-foreground/90">
                <Car className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">1000+ veículos protegidos</span>
              </div>
              <div className="flex items-center gap-2 text-foreground/85 dark:text-foreground/90">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">98% de sucesso</span>
              </div>
            </div>

          </div>

          {/* Right Content - Form */}
          <div className="order-1 lg:order-2 animate-slide-up animation-delay-200">
            <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-float border border-border/50">
              <div className="text-center mb-6">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-2">
                  Saiba Se Seus Juros São Abusivos
                </h2>
                <p className="text-foreground/80 dark:text-foreground/90 text-sm sm:text-base">
                  Preencha o formulário para acessar a{" "}
                  <strong className="text-foreground">Calculadora de Revisão de Juros</strong>. É rápido,
                  sigiloso e o primeiro passo para garantir a permanência do seu
                  veículo.
                </p>
              </div>
              <LeadForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
