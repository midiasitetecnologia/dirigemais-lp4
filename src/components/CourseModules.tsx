import { BookOpen, Users, Heart, Handshake } from "lucide-react";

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
    title: "Noções de Primeiros Socorros",
    topics: [
      "Importância dos Primeiros Socorros",
      "Verificação das Condições Gerais da Vítima",
      "Outros Agravantes",
      "Conduta Correta ao Prestar Socorro",
      "Respeito ao Meio Ambiente e Convívio Social",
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
    <section id="modulos" className="py-20 md:py-24">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Programação</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-balance">
              4 módulos completos, alinhados à legislação
            </h2>
          </div>
          <p className="text-muted-foreground md:max-w-sm">
            Todo o conteúdo exigido pelo DETRAN, dividido em blocos objetivos para você estudar sem se perder.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {modules.map((m, i) => {
            const Icon = moduleIcons[i];
            return (
              <article
                key={i}
                className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-soft transition-all"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-muted-foreground">
                    0{m.number}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg mb-4 min-h-[3.5rem]">{m.title}</h3>
                <ul className="space-y-2">
                  {m.topics.map((t, ti) => (
                    <li key={ti} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-2 w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
