import { BookOpen, Users, Heart, Handshake } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const moduleIcons = [BookOpen, Users, Heart, Handshake];

const modules = [
  {
    number: 1,
    title: "Legislação de Trânsito",
    topics: [
      "Sistema Nacional de Trânsito",
      "Normas Gerais de Circulação",
      "Vias e Documentos",
      "Sinalização",
      "Infrações de Trânsito",
      "Crimes de Trânsito",
    ],
  },
  {
    number: 2,
    title: "Direção Defensiva",
    topics: [
      "Direção Defensiva",
      "Condições Adversas",
      "Como evitar sinistro",
      "Cuidados com os demais usuários da via",
      "Elementos da Direção Defensiva",
    ],
  },
  {
    number: 3,
    title: "Importância das Noções de Primeiros Socorros",
    topics: [
      "Importância dos Primeiros Socorros",
      "Verificação das Condições Gerais da Vítima",
      "Outros Agravantes",
      "Conduta Correta ao Prestar Socorro",
      "Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
      "Ao se Deparar com um Sinistro - Resumo",
    ],
  },
  {
    number: 4,
    title: "Relacionamento Interpessoal",
    topics: [
      "Conceitos de Relacionamento Interpessoal",
      "Relacionamento Interpessoal",
    ],
  },
];

export const CourseModules = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-gray-100" ref={ref}>
      <div className="container px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-4 text-navy"
        >
          Programação do Curso
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-600 mb-12 max-w-2xl mx-auto"
        >
          Conteúdo completo e atualizado para manter você em conformidade com as exigências legais
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {modules.map((module, index) => {
            const IconComponent = moduleIcons[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white rounded-lg p-6 shadow-md card-hover-glow group border-2 border-orange"
              >
                <motion.div
                  animate={isInView ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 + 0.5 }}
                  className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center text-orange mb-4 group-hover:bg-orange group-hover:text-white transition-colors duration-300"
                >
                  <IconComponent className="w-6 h-6 icon-pulse-slow" />
                </motion.div>
                <div className="text-sm font-semibold text-orange mb-2">
                  Módulo {module.number}
                </div>
                <h3 className="text-xl font-bold mb-4 text-navy min-h-[3.5rem]">
                  {module.title}
                </h3>
                <ul className="space-y-2">
                  {module.topics.map((topic, topicIndex) => (
                    <li
                      key={topicIndex}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <span className="text-orange mt-1">•</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
