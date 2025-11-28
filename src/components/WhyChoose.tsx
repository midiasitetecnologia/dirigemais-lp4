import { Award, Laptop, Clock, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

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
          Por Que Escolher Nosso Curso?
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex gap-4 p-6 rounded-lg border border-gray-200 hover:border-orange card-hover-glow group"
            >
              <div className="flex-shrink-0">
                <motion.div
                  animate={isInView ? { rotate: [0, 360] } : {}}
                  transition={{ duration: 1, delay: index * 0.15 + 0.5 }}
                  className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center text-orange group-hover:bg-orange group-hover:text-white transition-colors duration-300"
                >
                  <reason.icon className="w-6 h-6 icon-pulse-slow" />
                </motion.div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-navy">{reason.title}</h3>
                <p className="text-gray-600">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
