import sollutaLogo from "@/assets/solluta-logo.png";
import { ThemeToggle } from "./ThemeToggle";

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 bg-background/60 dark:bg-background/50 backdrop-blur-md">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img 
            src={sollutaLogo} 
            alt="Solluta - Defesa contra Busca e Apreensão" 
            className="h-12 w-auto"
          />
          <span className="font-display font-bold text-xl text-foreground">
            Solluta
          </span>
        </a>

        {/* Theme Toggle */}
        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
