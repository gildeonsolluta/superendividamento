import sollutaLogo from "@/assets/solluta-logo.png";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="gradient-hero text-primary-foreground py-8">
      <div className="container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img 
              src={sollutaLogo} 
              alt="Solluta" 
              className="h-10 w-auto"
            />
            <span className="font-display font-bold text-lg">Solluta</span>
          </div>

          {/* Copyright */}
          <p className="text-sm opacity-80 text-center">
            © {currentYear} Solluta Soluções Financeiras. Todos os direitos reservados.
          </p>

          {/* Legal */}
          <div className="flex gap-4 text-sm opacity-80">
            <a href="#" className="hover:opacity-100 transition-opacity">
              Política de Privacidade
            </a>
            <a href="#" className="hover:opacity-100 transition-opacity">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
