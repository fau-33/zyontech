"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Code2, Layers, Sparkles } from "lucide-react";

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const itemMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: FRAMER_EASE },
        };

  return (
    <section className="relative border-b border-[#253047] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              {...itemMotion(0)}
              className="font-mono text-xs font-medium tracking-[0.18em] text-[#7D9EFF]"
            >
              ESTRATÉGIA. DESIGN. TECNOLOGIA.
            </motion.p>

            <motion.h1
              {...itemMotion(0.08)}
              className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-[#F5F7FF] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
            >
              Seu próximo nível começa no digital.
            </motion.h1>

            <motion.p
              {...itemMotion(0.16)}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#99A5BC] sm:text-lg"
            >
              Criamos landing pages, sites e sistemas que conectam sua marca às
              oportunidades certas. Do primeiro clique à próxima grande ideia.
            </motion.p>

            <motion.div
              {...itemMotion(0.24)}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#contato"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#386BFF] px-6 text-sm font-medium text-[#F5F7FF] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#507FFF] hover:shadow-[0_8px_24px_-6px_rgba(56,107,255,0.45)]"
              >
                Vamos criar seu projeto
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#solucoes"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#253047] bg-[#101622] px-6 text-sm font-medium text-[#F5F7FF] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#386BFF]/60 hover:bg-[#101622]"
              >
                Explorar soluções
              </a>
            </motion.div>
          </div>

          <motion.div {...itemMotion(0.2)} className="lg:col-span-5">
            <div className="group overflow-hidden rounded-2xl border border-[#253047] bg-[#0A101D] transition-all duration-300 hover:-translate-y-1 hover:border-[#386BFF]/60 hover:shadow-[0_0_36px_rgba(56,107,255,0.12)]">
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
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#386BFF]/40 bg-[#101622] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#7D9EFF]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#386BFF] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#386BFF]" />
                    </span>
                    SISTEMA ATIVO
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#253047] bg-[#101622] p-4 transition-colors duration-300 group-hover:border-[#253047]">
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

                  <div className="rounded-xl border border-[#253047] bg-[#101622] p-4 transition-colors duration-300 group-hover:border-[#253047]">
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
                    <motion.div
                      initial={
                        prefersReducedMotion ? { width: "75%" } : { width: "0%" }
                      }
                      animate={{ width: "75%" }}
                      transition={{
                        duration: 0.85,
                        delay: 0.35,
                        ease: FRAMER_EASE,
                      }}
                      className="h-full rounded-full bg-[#386BFF]"
                    />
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
