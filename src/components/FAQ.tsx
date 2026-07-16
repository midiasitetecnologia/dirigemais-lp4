import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { question: "O curso é 100% online?", answer: "Sim! Totalmente online, acessível de qualquer dispositivo com internet." },
  { question: "Quanto tempo tenho para concluir?", answer: "Você tem até 6 meses após a matrícula, no seu próprio ritmo." },
  { question: "O certificado é reconhecido pelo DETRAN?", answer: "Sim, o certificado é aceito por todos os DETRANs do Brasil." },
  { question: "Quem precisa fazer este curso?", answer: "Condutores infratores que precisam realizar reciclagem conforme determinação do DETRAN." },
  { question: "Como funciona a avaliação final?", answer: "Questões de múltipla escolha sobre todo o conteúdo estudado." },
  { question: "Quais requisitos técnicos preciso?", answer: "Dispositivo com internet e navegador atualizado (Chrome, Firefox, Safari ou Edge)." },
  { question: "Como recebo meu certificado?", answer: "Emitido automaticamente após aprovação na avaliação. Baixe em PDF." },
  { question: "Posso parcelar o pagamento?", answer: "Sim, parcelamento no cartão de crédito via plataforma de pagamento segura." },
  { question: "O que está incluído?", answer: "16 horas de vídeo, material em PDF, exercícios e certificado digital." },
  { question: "E se eu reprovar?", answer: "Você pode refazer a avaliação quantas vezes precisar dentro do prazo de acesso." },
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-20 md:py-24">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">FAQ</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-balance mb-4">
              Dúvidas frequentes
            </h2>
            <p className="text-muted-foreground">
              Não encontrou o que procurava? Fale com a gente no WhatsApp.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="space-y-2">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="bg-card rounded-xl border border-border px-5 data-[state=open]:border-primary/40 transition-colors"
                >
                  <AccordionTrigger className="text-left font-display font-semibold hover:no-underline py-5">
                    {f.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {f.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};
