import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { InterestReviewCalculatorSection } from "@/components/Calculator/InterestReviewCalculatorSection";
import { DefenseStepsSection } from "@/components/DefenseStepsSection";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const Index = () => {
  try {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <InterestReviewCalculatorSection />
          <DefenseStepsSection />
          <FinalCTASection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    );
  } catch (error) {
    console.error("Erro ao renderizar Index:", error);
    return (
      <div style={{ padding: "20px", color: "red" }}>
        <h1>Erro ao carregar a página</h1>
        <p>{String(error)}</p>
      </div>
    );
  }
};

export default Index;
