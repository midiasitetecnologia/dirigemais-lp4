import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "O curso é 100% online?",
    answer: "Sim! O curso é totalmente online e pode ser acessado de qualquer dispositivo com internet.",
  },
  {
    question: "Quanto tempo tenho para concluir o curso?",
    answer: "Você tem até 6 meses para concluir o curso após a matrícula, podendo estudar no seu próprio ritmo.",
  },
  {
    question: "O certificado é reconhecido pelo DETRAN?",
    answer: "Sim, nosso certificado é reconhecido e aceito por todos os DETRANs do Brasil.",
  },
  {
    question: "Quem precisa fazer este curso?",
    answer: "Condutores infratores que precisam realizar reciclagem conforme determinação do DETRAN.",
  },
  {
    question: "Como funciona a avaliação final?",
    answer: "A avaliação é composta por questões de múltipla escolha sobre todo o conteúdo do curso.",
  },
  {
    question: "Quais os requisitos técnicos para fazer o curso?",
    answer: "Apenas um dispositivo com acesso à internet e navegador atualizado (Chrome, Firefox, Safari ou Edge).",
  },
  {
    question: "Como recebo meu certificado?",
    answer: "O certificado é emitido automaticamente após aprovação na avaliação final e pode ser baixado em PDF.",
  },
  {
    question: "Posso parcelar o pagamento?",
    answer: "Sim, oferecemos opções de parcelamento no cartão de crédito através de nossa plataforma de pagamento seguro.",
  },
  {
    question: "O que está incluído no curso?",
    answer: "16 horas de conteúdo em vídeo, material de apoio em PDF, exercícios práticos e certificado digital.",
  },
  {
    question: "E se eu reprovar na avaliação?",
    answer: "Você pode refazer a avaliação quantas vezes necessário dentro do prazo de acesso ao curso.",
  },
];

export const FAQ = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-navy">
          Perguntas Frequentes
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Tire suas dúvidas sobre o curso de atualização
        </p>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-lg px-6 shadow-sm border-0"
              >
                <AccordionTrigger className="text-left font-semibold text-navy hover:text-orange hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
