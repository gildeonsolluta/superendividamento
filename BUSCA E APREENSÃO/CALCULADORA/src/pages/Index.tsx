import { InterestReviewCalculator } from "@/components/InterestReviewCalculator";
import sollutaLogo from "@/assets/solluta-logo.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background py-8 px-4 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex flex-col items-center mb-10">
          <img 
            src={sollutaLogo} 
            alt="Solluta Logo" 
            className="w-24 h-24 mb-4 drop-shadow-lg"
          />
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-2">
            Revisão de Juros Abusivos
          </h1>
          <p className="text-muted-foreground text-center max-w-lg">
            Descubra se você está pagando juros acima do permitido e quanto pode recuperar.
          </p>
        </header>

        {/* Calculator Component */}
        <InterestReviewCalculator />
        
        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>© 2024 Solluta. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
