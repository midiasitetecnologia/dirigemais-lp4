import { Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-navy text-white overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/95 via-navy/90 to-navy/95" />
      
      <div className="container relative z-10 px-4 py-20 text-center animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Reciclagem para Condutores Infratores
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-200">
          Mantenha-se atualizado com as exigências legais e aprimore suas habilidades profissionais com nosso curso completo.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            <Clock className="w-5 h-5" />
            <span>16 horas</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            <Award className="w-5 h-5" />
            <span>Certificado Reconhecido</span>
          </div>
        </div>

        <div className="mb-8">
          <p className="text-gray-300 line-through text-lg mb-2">De R$ 347,00</p>
          <p className="text-5xl md:text-6xl font-bold text-orange mb-4">Por R$ 247,00</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
          <Button 
            size="lg" 
            className="bg-orange hover:bg-orange-dark text-white font-bold px-8 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            🔥 Apenas 15 vagas restantes!
          </Button>
        </div>
        
        <Button 
          size="lg" 
          className="bg-orange hover:bg-orange-dark text-white font-bold px-12 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          Garantir Minha Vaga Agora
        </Button>
        
        <p className="mt-6 text-sm text-gray-300 flex items-center justify-center gap-2">
          ⏰ Promoção válida por tempo limitado
        </p>
      </div>
    </section>
  );
};
