import SollutaLogo from "./SollutaLogo";
import { ThemeToggle } from "./ThemeToggle";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <SollutaLogo />
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
