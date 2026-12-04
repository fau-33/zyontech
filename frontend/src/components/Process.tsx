import { Compass, PencilRuler, Rocket } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";

const steps = [
  {
    number: "01",
    title: "01. Entendemos seu negócio",
    description:
      "Mergulhamos na sua operação, público e metas comerciais para estruturar uma solução objetiva, sem ruído nem complexidade desnecessária.",
    icon: Compass,
  },
  {
    number: "02",
    title: "02. Damos forma à sua ideia",
    description:
      "Definimos a direção visual, prototipamos a experiência e construímos o código com arquitetura limpa, responsiva e preparada para crescer.",
    icon: PencilRuler,
  },
  {
    number: "03",
    title: "03. Colocamos no ar",
    description:
      "Realizamos testes de performance, integrações e responsividade antes da publicação, entregando o projeto pronto para converter e escalar.",
    icon: Rocket,
  },
];

export function Process() {
  return (
    <section
      id="processo"
      className="scroll-mt-20 border-b border-[#253047] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#7D9EFF]">
            02 / DO PLANO À ENTREGA
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F7FF] sm:text-4xl">
            Um processo direto, previsível e transparente.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#99A5BC]">
            Você acompanha cada etapa da evolução do projeto com clareza de
            escopo, prazos e entregas.
          </p>
        </MotionReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <MotionReveal
                key={step.number}
                delay={index * 0.08}
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-[#253047] bg-[#101622] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#386BFF]/60 hover:shadow-[0_0_32px_rgba(56,107,255,0.10)]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#253047] bg-[#0A101D] text-[#7D9EFF]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-sm font-medium text-[#7D9EFF]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-[#F5F7FF]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#99A5BC]">
                    {step.description}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
