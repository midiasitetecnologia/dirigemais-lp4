import { Award, Laptop, Clock, RefreshCw } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Certificado Válido",
    description: "Certificado reconhecido e aceito em todo território nacional",
  },
  {
    icon: Laptop,
    title: "Curso Online",
    description: "Acesse de qualquer lugar, no seu próprio ritmo",
  },
  {
    icon: Clock,
    title: "16 Horas de Conteúdo",
    description: "Carga horária completa conforme exigência legal",
  },
  {
    icon: RefreshCw,
    title: "Conteúdo Atualizado",
    description: "Material sempre atualizado com as últimas mudanças na legislação",
  },
];

export const WhyChoose = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-navy">
          Por Que Escolher Nosso Curso?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex gap-4 p-6 rounded-lg border border-gray-200 hover:border-orange hover:shadow-lg transition-all animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center text-orange">
                  <reason.icon className="w-6 h-6" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-navy">{reason.title}</h3>
                <p className="text-gray-600">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
