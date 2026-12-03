import { ArrowRight, CheckCircle2, Code2, Layers, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative border-b border-[#253047] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#7D9EFF]">
              ESTRATÉGIA. DESIGN. TECNOLOGIA.
            </p>

            <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-[#F5F7FF] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Seu próximo nível começa no digital.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#99A5BC] sm:text-lg">
              Criamos landing pages, sites e sistemas que conectam sua marca às
              oportunidades certas. Do primeiro clique à próxima grande ideia.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contato"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#386BFF] px-6 text-sm font-medium text-[#F5F7FF] transition-colors hover:bg-[#507FFF]"
              >
                Vamos criar seu projeto
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#solucoes"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#253047] bg-[#101622] px-6 text-sm font-medium text-[#F5F7FF] transition-colors hover:border-[#7D9EFF]"
              >
                Explorar soluções
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#253047] bg-[#0A101D]">
              <div className="flex items-center justify-between border-b border-[#253047] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full border border-[#253047] bg-[#101622]" />
                  <span className="h-2.5 w-2.5 rounded-full border border-[#253047] bg-[#101622]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#386BFF]" />
                </div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#7D9EFF]">
                  ZYON / DIGITAL EXPERIENCE
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4 border-b border-[#253047] pb-5">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.14em] text-[#99A5BC]">
                      PLATAFORMA ATIVA
                    </p>
                    <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-[#F5F7FF]">
                      Ideias em movimento
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#253047] bg-[#101622] px-2.5 py-1 font-mono text-[11px] text-[#7D9EFF]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#386BFF]" />
                    ONLINE
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#253047] bg-[#101622] p-4">
                    <div className="flex items-center justify-between text-[#7D9EFF]">
                      <Code2 className="h-4 w-4" />
                      <span className="font-mono text-[11px]">STACK</span>
                    </div>
                    <p className="mt-3 text-sm font-medium text-[#F5F7FF]">
                      Arquitetura moderna
                    </p>
                    <p className="mt-1 text-xs text-[#99A5BC]">
                      Next.js, NestJS &amp; Cloud
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#253047] bg-[#101622] p-4">
                    <div className="flex items-center justify-between text-[#7D9EFF]">
                      <Layers className="h-4 w-4" />
                      <span className="font-mono text-[11px]">UX / UI</span>
                    </div>
                    <p className="mt-3 text-sm font-medium text-[#F5F7FF]">
                      Design sob medida
                    </p>
                    <p className="mt-1 text-xs text-[#99A5BC]">
                      Clareza &amp; conversão
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-[#253047] bg-[#101622] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.1em] text-[#99A5BC]">
                      PIPELINE DE ENTREGA
                    </span>
                    <span className="font-mono text-xs font-medium text-[#7D9EFF]">
                      03 ETAPAS
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#080B12]">
                    <div className="h-full w-3/4 rounded-full bg-[#386BFF]" />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#99A5BC]">
                    <span className="inline-flex items-center gap-1.5 text-[#F5F7FF]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#386BFF]" />
                      Briefing &amp; Design
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#7D9EFF]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Deploy contínuo
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
