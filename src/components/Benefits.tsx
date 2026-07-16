import { Award, Lock, Zap, Laptop } from "lucide-react";

const benefits = [
  { icon: Award, title: "Certificado válido", description: "Reconhecido em todo território nacional." },
  { icon: Lock, title: "Pagamento seguro", description: "Ambiente protegido e criptografado." },
  { icon: Zap, title: "Acesso imediato", description: "Comece a estudar assim que confirmar a compra." },
  { icon: Laptop, title: "100% online", description: "No seu ritmo, de qualquer dispositivo." },
];

export const Benefits = () => {
  return (
    <section id="beneficios" className="py-20 md:py-24 border-t border-border">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Por que Dirige+</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-balance mb-3">
            Tudo o que você precisa para regularizar sua CNH
          </h2>
          <p className="text-muted-foreground text-lg">
            Sem burocracia, sem sair de casa e com suporte durante toda a jornada.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <b.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-1.5">{b.title}</h3>
              <p className="text-sm text-muted-foreground">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
