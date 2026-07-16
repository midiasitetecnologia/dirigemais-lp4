import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Clock, Award, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section id="top" className="relative pt-28 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      {/* subtle background */}
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full bg-accent/10 blur-3xl pointer-events-none" />

      <div className="container relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold text-muted-foreground mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Certificado reconhecido pelo DETRAN
            </div>

            <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-balance mb-6">
              Reciclagem para{" "}
              <span className="gradient-text">Condutores Infratores</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-xl mb-8">
              Curso 100% online, no seu ritmo. Regularize sua situação, evite bloqueios da CNH e volte a dirigir com segurança em até 16 horas de conteúdo.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full h-12 px-7 shadow-elevated"
                onClick={() => document.getElementById("inscricao")?.scrollIntoView({ behavior: "smooth" })}
              >
                Garantir minha vaga
                <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="rounded-full h-12 px-5 text-foreground hover:bg-surface"
                onClick={() => document.getElementById("modulos")?.scrollIntoView({ behavior: "smooth" })}
              >
                <PlayCircle className="mr-2 w-5 h-5 text-primary" />
                Ver programação
              </Button>
            </div>

            {/* trust row */}
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>16h de carga horária</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>Pagamento seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                <span>+5.000 alunos aprovados</span>
              </div>
            </div>
          </motion.div>

          {/* Right: visual card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
              <div className="relative rounded-3xl overflow-hidden border border-border shadow-elevated bg-card">
                <div
                  className="aspect-[4/5] bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1470&auto=format&fit=crop')",
                  }}
                />
                {/* Price card overlay */}
                <div className="absolute left-4 right-4 bottom-4 bg-background/95 backdrop-blur-md border border-border rounded-2xl p-5 shadow-soft">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent">Oferta por tempo limitado</span>
                    <span className="text-xs text-muted-foreground line-through">R$ 347</span>
                  </div>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="font-display font-extrabold text-4xl text-foreground">R$ 247</span>
                    <span className="text-sm text-muted-foreground">à vista</span>
                  </div>
                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-full"
                    onClick={() => document.getElementById("inscricao")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Comprar agora
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
