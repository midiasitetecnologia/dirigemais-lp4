import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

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
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="container px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-4 text-navy"
        >
          O que nossos Alunos dizem
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-600 mb-12"
        >
          Mais de 5.000 condutores já se atualizaram com nosso curso
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 rounded-lg p-6 shadow-md card-hover-glow"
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
