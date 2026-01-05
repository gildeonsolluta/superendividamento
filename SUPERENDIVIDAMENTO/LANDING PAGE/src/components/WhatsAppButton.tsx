import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "+5521991249699"; // Replace with actual number
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Olá! Preciso de ajuda com minhas dívidas. Vi o serviço de Superendividamento da Solluta e gostaria de mais informações."
);

const WhatsAppButton = () => {
  const handleClick = () => {
    window.open(
      `https://wa.me/${+5521991249699}?text=${"Olá, Quero sair das dívidas!"}`,
      "_blank"
    );
  };

  return (
    <button
      onClick={handleClick}
      className="floating-btn flex items-center justify-center bg-whatsapp hover:bg-whatsapp-hover text-white font-bold w-14 h-14 rounded-full shadow-xl transition-all duration-300 hover:-translate-y-1"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="w-6 h-6" fill="currentColor" />
    </button>
  );
};

export default WhatsAppButton;
