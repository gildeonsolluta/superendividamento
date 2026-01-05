import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const FinalCTA = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/+5521991249699?text=Olá, Quero garantir meu Benefício!", "_blank");
  };

  return (
    <section id="contato" className="py-24 bg-gradient-to-br from-secondary via-secondary to-primary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-64 h-64 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Seu Futuro não Pode Esperar. Fale Conosco Hoje!
          </h2>
          
          <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed">
            Não deixe seu direito ser negado ou seu valor ser calculado de forma errada. Clique no botão abaixo e tenha a tranquilidade de quem sabe que está sendo bem assessorado.
          </p>

          <Button
            size="xl"
            variant="cta"
            onClick={handleWhatsAppClick}
            className="group bg-white text-primary hover:bg-white/90 shadow-2xl hover:shadow-3xl text-lg"
          >
            <MessageCircle className="mr-2" />
            Garantir Meu Benefício pelo WhatsApp!
          </Button>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>Atendimento Imediato</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>Avaliação Gratuita</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>Sem Compromisso</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CheckIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

export default FinalCTA;
