import { Button } from "@/components/ui/button";

export const CTASection = () => {
  return (
    <section className="py-16 text-white" style={{ background: 'linear-gradient(to right, hsl(200, 100%, 50%), hsl(200, 100%, 60%))' }}>
      <div className="container px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Pronto Para Começar?
        </h2>
        <p className="text-lg mb-8 text-gray-200 max-w-2xl mx-auto">
          Garanta sua vaga e mantenha-se em conformidade com a legislação.
        </p>
        <Button 
          size="lg" 
          className="bg-orange hover:bg-orange-dark text-white font-bold px-12 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
          onClick={() => document.getElementById('inscricao')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Ver Oferta Especial
        </Button>
      </div>
    </section>
  );
};
