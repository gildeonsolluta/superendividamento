import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import { CalculatorSection } from "@/components/Calculator/CalculatorSection";
import LeadForm from "@/components/LeadForm";
import BenefitsSection from "@/components/BenefitsSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <HeroSection />
        <CalculatorSection />
        <LeadForm />
        <BenefitsSection />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
