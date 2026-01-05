import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "+5521991249699"; // Replace with actual number
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Olá! Preciso de ajuda urgente para proteger meu veículo contra busca e apreensão."
);

export const FloatingWhatsApp = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[hsl(142,70%,45%)] text-white font-bold py-4 px-6 rounded-full shadow-xl hover:shadow-2x hover:-translate-y-1 transition-all duration-300 group"
      aria-label="Falar com especialista no WhatsApp"
    >
      <MessageCircle className="w-6 h-6 animate-pulse" />
      <span className="hidden sm:inline">Entre Em Contato</span>
    </a>
  );
};
