import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Pedro Almeida",
    role: "Condutor de Ambulância SAMU",
    initials: "PA",
    text: "Excelente curso! O conteúdo é muito bem explicado e atualizado. Consegui renovar minha certificação sem complicações.",
  },
  {
    name: "Fernanda Lima",
    role: "Condutora de Viatura de Bombeiros",
    initials: "FL",
    text: "Plataforma muito intuitiva e o material didático é de primeira qualidade. Recomendo para todos os colegas de profissão.",
  },
  {
    name: "Ricardo Moura",
    role: "Motorista de Ambulância Particular",
    initials: "RM",
    text: "Consegui fazer o curso no meu próprio ritmo, sem atrapalhar meu trabalho. O certificado foi emitido rapidamente. Muito satisfeito!",
  },
  {
    name: "Juliana Costa",
    role: "Condutora de Resgate",
    initials: "JC",
    text: "Material completo e professores muito competentes. Me senti preparada e confiante após concluir o curso.",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-navy">
          O que nossos Alunos dizem
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Mais de 5.000 condutores já se atualizaram com nosso curso
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <Avatar className="bg-orange text-white">
                  <AvatarFallback className="bg-orange text-white font-bold">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-navy">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
