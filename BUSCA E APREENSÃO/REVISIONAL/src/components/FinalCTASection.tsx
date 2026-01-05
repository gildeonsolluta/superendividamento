import { Button } from "@/components/ui/button";
import { MessageCircle, Users, Award } from "lucide-react";

const WHATSAPP_NUMBER = "+5521991249699"; // Replace with actual number
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Olá! Quero falar com um especialista sobre a proteção do meu veículo."
);

export const FinalCTASection = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

  return (
    <section className="py-16 lg:py-24 gradient-hero text-primary-foreground relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold">
            Você Não Está Sozinho Contra os Bancos.
          </h2>

          <p className="text-lg sm:text-xl opacity-90 leading-relaxed">
            Muitas vezes, a dívida é causada pelos juros escondidos. A Solluta tem
            a experiência necessária para enfrentar as financeiras e garantir que
            você pague apenas o que é devido,{" "}
            <strong>mantendo seu veículo</strong>. O primeiro passo é analisar
            seu contrato.
          </p>

          {/* Trust Stats */}
          <div className="flex flex-wrap justify-center gap-8 py-6">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 opacity-80" />
              <div className="text-left">
                <div className="text-2xl font-bold">+5.000</div>
                <div className="text-sm opacity-80">Clientes atendidos</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 opacity-80" />
              <div className="text-left">
                <div className="text-2xl font-bold">98%</div>
                <div className="text-sm opacity-80">Taxa de sucesso</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <Button
              asChild
              variant="whatsapp"
              size="xl"
              className="text-lg"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-6 h-6 mr-2" />
                Quero Falar com um Especialista
              </a>
            </Button>
          </div>

          <p className="text-sm opacity-70">
            Atendimento disponível 24h para casos urgentes
          </p>
        </div>
      </div>
    </section>
  );
};
