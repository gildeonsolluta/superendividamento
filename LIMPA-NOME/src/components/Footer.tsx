import sollutaLogo from "@/assets/solluta-logo.png";

const Footer = () => {
  return (
    <footer className="bg-muted/30 dark:bg-muted/20 py-12 relative overflow-hidden border-t border-border/50">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.3%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo / Brand */}
          <div className="flex items-center gap-4">
            <img 
              src={sollutaLogo} 
              alt="Solluta" 
              className="w-12 h-12 object-contain"
            />
            <span className="font-display text-2xl font-bold text-foreground">
              Solluta
            </span>
          </div>

          {/* Legal text */}
          <p className="text-muted-foreground text-sm text-center md:text-right max-w-md">
            Solluta Soluções Financeiras © {new Date().getFullYear()}. Todos os direitos reservados.
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-border/50 mt-8 pt-8">
          <p className="text-muted-foreground text-xs text-center">
            Este site não constitui promessa de resultado. Cada caso é analisado individualmente.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
