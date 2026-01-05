import { Helmet } from "react-helmet-async";
import HeroSection from "@/components/HeroSection";
import PainSection from "@/components/PainSection";
import StepsSection from "@/components/StepsSection";
import AuthoritySection from "@/components/AuthoritySection";
import CTASection from "@/components/CTASection";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Limpa Nome - Solluta | Recupere Seu Crédito com Assessoria Financeira</title>
        <meta 
          name="description" 
          content="Limpe seu nome e recupere seu crédito com a Solluta. Assessoria financeira especializada em desnegativação de CPF. Processo 100% legal e resultados comprovados." 
        />
        <meta name="keywords" content="limpa nome, negativado, SPC, Serasa, crédito, desnegativação, assessoria financeira" />
        <link rel="canonical" href="https://solluta.com.br" />
      </Helmet>

      <main className="overflow-hidden">
        <HeroSection />
        <PainSection />
        <StepsSection />
        <AuthoritySection />
        <CTASection />
        <Footer />
        <WhatsAppButton />
      </main>
    </>
  );
};

export default Index;
