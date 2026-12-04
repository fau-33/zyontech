import { Globe, Layers, Target } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";

const solutions = [
  {
    code: "01 / CONVERSÃO",
    title: "Landing pages",
    description:
      "Páginas focadas em transformar visitantes em oportunidades reais, com estrutura persuasiva, carregamento rápido e integração direta com seus canais de vendas.",
    icon: Target,
    tags: ["Alta conversão", "SEO técnico", "Performance"],
  },
  {
    code: "02 / PRESENÇA",
    title: "Sites profissionais",
    description:
      "Presença digital institucional com design sob medida, navegação intuitiva e autoridade de marca pensada para posicionar sua empresa em outro patamar.",
    icon: Globe,
    tags: ["Institucional", "Responsivo", "Identidade"],
  },
  {
    code: "03 / EVOLUÇÃO",
    title: "Sistemas sob medida",
    description:
      "Aplicações web, portais do cliente, painéis administrativos e APIs desenvolvidos sob medida para automatizar processos e escalar a operação do seu negócio.",
    icon: Layers,
    tags: ["Portais Web", "APIs & Dados", "Sob medida"],
  },
];

export function Solutions() {
  return (
    <section
      id="solucoes"
      className="scroll-mt-20 border-b border-[#253047] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#7D9EFF]">
            01 / O QUE FAZEMOS
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F7FF] sm:text-4xl">
            Soluções digitais construídas para gerar impacto real.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#99A5BC]">
            Cada projeto combina estratégia, design minimalista e engenharia
            moderna para resolver problemas concretos do seu negócio.
          </p>
        </MotionReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {solutions.map((item, index) => {
            const Icon = item.icon;
            return (
              <MotionReveal
                key={item.code}
                delay={index * 0.08}
                className="h-full"
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#253047] bg-[#101622] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#386BFF]/60 hover:shadow-[0_0_32px_rgba(56,107,255,0.10)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#7D9EFF]">
                        {item.code}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#253047] bg-[#0A101D] text-[#7D9EFF]">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#F5F7FF]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#99A5BC]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2 border-t border-[#253047] pt-5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#253047] bg-[#0A101D] px-2.5 py-1 text-xs text-[#99A5BC]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
