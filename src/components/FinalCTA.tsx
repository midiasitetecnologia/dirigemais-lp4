import { Button } from "@/components/ui/button";
import { Check, ShieldCheck } from "lucide-react";

const included = [
  "16 horas de conteúdo em vídeo",
  "Material de apoio em PDF",
  "Exercícios práticos e simulados",
  "Certificado digital reconhecido",
  "Suporte durante todo o curso",
  "6 meses de acesso à plataforma",
];

export const FinalCTA = () => {
  return (
    <section id="inscricao" className="py-20 md:py-28 bg-surface">
      <div className="container">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Left: message */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Garanta sua vaga</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-balance mb-4">
              Comece hoje e volte a dirigir com tranquilidade
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              Investimento único, acesso completo ao curso e certificado digital ao concluir.
            </p>
            <ul className="space-y-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/15 text-primary flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  <span className="text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: pricing card */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
            <div className="relative rounded-3xl bg-card border border-border p-8 md:p-10 shadow-elevated flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">Oferta especial</span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <ShieldCheck className="w-3.5 h-3.5" /> Pagamento seguro
                </span>
              </div>

              <p className="text-sm text-muted-foreground line-through mb-1">De R$ 347,00</p>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-display font-extrabold text-5xl md:text-6xl">R$ 247</span>
                <span className="text-muted-foreground">à vista</span>
              </div>
              <p className="text-sm text-muted-foreground mb-8">ou em até 12x no cartão</p>

              <Button
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-full h-14 text-base shadow-elevated"
              >
                Inscrever-se agora
              </Button>

              <p className="text-xs text-center text-muted-foreground mt-4">
                Acesso liberado imediatamente após confirmação do pagamento.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
