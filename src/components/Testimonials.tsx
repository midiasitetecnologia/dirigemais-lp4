import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Pedro Almeida", role: "Motorista particular", initials: "PA", text: "Conteúdo direto ao ponto. Fiz em uma semana, sem stress, e recebi o certificado no mesmo dia da avaliação." },
  { name: "Fernanda Lima", role: "Motorista de app", initials: "FL", text: "Plataforma leve, funcionou bem no celular. O material é claro e os exemplos ajudam muito." },
  { name: "Ricardo Moura", role: "Caminhoneiro", initials: "RM", text: "Estudei nos intervalos das viagens. Suporte respondeu rápido quando tive dúvida." },
  { name: "Juliana Costa", role: "Condutora particular", initials: "JC", text: "Preço justo e explicação simples. Me sinto muito mais preparada para dirigir hoje." },
];

export const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-20 md:py-24 bg-surface">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Depoimentos</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-balance mb-3">
            Milhares de condutores já voltaram a dirigir tranquilos
          </h2>
          <p className="text-muted-foreground text-lg">
            Média de 4.9/5 em avaliações de alunos concluintes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="p-6 rounded-2xl bg-card border border-border flex flex-col justify-between hover:shadow-soft transition-shadow"
            >
              <div>
                <div className="flex gap-0.5 mb-4 text-accent">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <blockquote className="text-foreground/90 mb-6 leading-relaxed">
                  "{t.text}"
                </blockquote>
              </div>
              <figcaption className="flex items-center gap-3 pt-4 border-t border-border">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
