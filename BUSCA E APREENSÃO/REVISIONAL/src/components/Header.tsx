import sollutaLogo from "@/assets/solluta-logo.png";
import { ThemeToggle } from "./ThemeToggle";

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border/50">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img 
            src={sollutaLogo} 
            alt="Solluta - Defesa contra Busca e Apreensão" 
            className="h-12 w-auto"
          />
          <span className="font-display font-bold text-xl text-primary">
            Solluta
          </span>
        </a>

        {/* Contact Info & Theme Toggle */}
        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-sm text-muted-foreground">
            Atendimento 24h para urgências
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
