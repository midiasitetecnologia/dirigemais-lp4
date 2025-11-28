import { Button } from "@/components/ui/button";

export const FinalCTA = () => {
  return (
    <section className="py-20 text-white" style={{ background: 'linear-gradient(135deg, hsl(200, 100%, 50%), hsl(200, 100%, 60%), hsl(200, 100%, 50%))' }}>
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Garanta Sua Vaga Agora
          </h2>
          <p className="text-lg mb-8 text-gray-200">
            Não perca tempo! Mantenha-se em dia com suas obrigações legais e aprimore suas habilidades profissionais.
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <p className="text-gray-300 line-through text-lg mb-2">De R$ 347,00</p>
            <p className="text-5xl md:text-6xl font-bold text-orange mb-2">Por R$ 247,00</p>
            <p className="text-sm text-gray-300 mb-6">Investimento único - Acesso completo ao curso</p>
            
            <div className="inline-flex items-center gap-2 bg-orange/20 px-4 py-2 rounded-full mb-6">
              🔥 <span className="font-semibold">Últimas vagas disponíveis!</span>
            </div>
          </div>

          <Button 
            size="lg" 
            className="bg-orange hover:bg-orange-dark text-white font-bold px-12 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Inscrever-se Agora
          </Button>
        </div>
      </div>
    </section>
  );
};
