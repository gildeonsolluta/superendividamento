import logo from "@/assets/solluta-logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div>
            <img src={logo} alt="Solluta" className="h-12 w-auto mb-4 brightness-100" />
            <p className="text-primary-foreground/80 leading-relaxed">
              Assessoria especializada em benefícios previdenciários. Garantimos seus direitos com transparência e eficiência.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#servicos" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Nossos Benefícios
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#contato" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>WhatsApp: (21) 99124-9699</li>
              <li>Email: sollutasolucoesfinanceiras@gmail.com</li>
              <li>Horário: Seg-Sex, 10h às 16h</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Solluta Soluções Financeiras. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
