import { Award, Laptop, Clock, RefreshCw } from "lucide-react";

const reasons = [
  { icon: Award, title: "Certificado válido", description: "Documento aceito por DETRANs em todo o Brasil." },
  { icon: Laptop, title: "Estude de onde quiser", description: "Acesse pelo celular, tablet ou computador." },
  { icon: Clock, title: "16 horas oficiais", description: "Carga horária completa conforme exigência legal." },
  { icon: RefreshCw, title: "Sempre atualizado", description: "Conteúdo revisado com base na legislação vigente." },
];

export const WhyChoose = () => {
  return (
    <section className="py-20 md:py-24 bg-surface">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Diferenciais</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-balance mb-4">
              Feito para quem tem pressa de voltar a dirigir
            </h2>
            <p className="text-muted-foreground text-lg">
              Um curso direto ao ponto, com linguagem acessível e o rigor técnico exigido pela legislação de trânsito.
            </p>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {reasons.map((r, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-card border border-border flex gap-4 hover:shadow-soft transition-shadow"
              >
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                  <r.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-1">{r.title}</h3>
                  <p className="text-sm text-muted-foreground">{r.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
