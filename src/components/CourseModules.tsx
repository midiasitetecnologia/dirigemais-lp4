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
  return (
    <section className="py-20 bg-beige">
      <div className="container px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-navy">
          Programação do Curso
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Conteúdo completo e atualizado para manter você em conformidade com as exigências legais
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {modules.map((module, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
