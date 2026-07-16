import logo from "@/assets/logo-dirige-mais.png";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <img src={logo} alt="Dirige+" className="h-12 w-auto mb-3" />
            <p className="text-sm text-muted-foreground max-w-xs">
              Educação de trânsito acessível para condutores em todo o Brasil.
            </p>
          </div>
          <div className="text-sm text-muted-foreground space-y-2">
            <p className="font-semibold text-foreground">Contato</p>
            <p>WhatsApp: (48) 99115-8820</p>
            <p>Suporte durante todo o curso</p>
          </div>
          <div className="text-sm text-muted-foreground space-y-2 md:text-right">
            <p className="font-semibold text-foreground">Dirige +</p>
            <p>CNPJ: 57.879.344/0001-30</p>
            <p>© 2025 Dirige +. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
