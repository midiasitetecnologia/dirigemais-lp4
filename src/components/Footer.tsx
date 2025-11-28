import logo from "@/assets/logo-dirige-mais.png";

const Footer = () => {
  return (
    <footer className="text-white py-12" style={{ backgroundColor: 'hsl(200, 100%, 50%)' }}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          <img 
            src={logo} 
            alt="Dirige + Logo" 
            className="h-20 w-auto"
          />
          <div className="space-y-2">
            <p className="text-sm">© 2025 Dirige +. Todos os direitos reservados.</p>
            <p className="text-sm">CNPJ: 57.879.344/0001-30</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
