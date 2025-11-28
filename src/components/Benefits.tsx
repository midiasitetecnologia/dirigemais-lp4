import { Award, Lock, Zap, Laptop } from "lucide-react";

const benefits = [
  {
    icon: Award,
    title: "Certificado Reconhecido",
    description: "Válido em todo território nacional",
  },
  {
    icon: Lock,
    title: "Pagamento Seguro",
    description: "Seus dados protegidos",
  },
  {
    icon: Zap,
    title: "Acesso Imediato",
    description: "Comece agora mesmo",
  },
  {
    icon: Laptop,
    title: "100% Online",
    description: "Estude no seu ritmo",
  },
];

export const Benefits = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange/10 text-orange mb-4">
                <benefit.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-navy">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
