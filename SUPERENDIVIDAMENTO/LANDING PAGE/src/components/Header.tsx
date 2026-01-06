import SollutaLogo from "./SollutaLogo";
import { ThemeToggle } from "./ThemeToggle";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-primary/85 dark:bg-primary/70 backdrop-blur-md border-b border-primary/20 dark:border-primary/40">
      <div className="container flex items-center justify-between h-16">
        <SollutaLogo />
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
