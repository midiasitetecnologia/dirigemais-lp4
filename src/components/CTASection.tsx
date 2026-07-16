import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 md:p-14">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="font-display font-bold text-2xl md:text-3xl text-balance mb-2">
                Pronto para regularizar sua CNH?
              </h2>
              <p className="text-muted-foreground">
                Garanta sua vaga agora e comece a estudar em minutos.
              </p>
            </div>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-12 px-7 font-semibold self-start md:self-auto"
              onClick={() => document.getElementById("inscricao")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver oferta especial
              <ArrowRight className="ml-1 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
