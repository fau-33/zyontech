import { ArrowUpRight, Code2, ExternalLink, Quote } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";

const showcaseProjects = [
  {
    category: "PORTFÓLIO INTERATIVO",
    title: "Portfólio Profissional & Projetos Web",
    description:
      "Vitrine completa de aplicações web, interfaces responsivas e estudos de caso desenvolvidos com foco em performance, clareza visual e código limpo.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "https://portfolio-flavio-phi.vercel.app/",
    ctaLabel: "Visitar portfólio ao vivo",
  },
  {
    category: "ENGENHARIA & CÓDIGO ABERTO",
    title: "Repositórios e Arquiteturas no GitHub",
    description:
      "Explore códigos-fonte reais, APIs REST, integrações com bancos PostgreSQL modernos e projetos full-stack organizados com boas práticas.",
    stack: ["NestJS", "Drizzle ORM", "Full-Stack"],
    href: "https://github.com/fau-33",
    ctaLabel: "Ver projetos no GitHub",
  },
];

const testimonials = [
  {
    quote:
      "A entrega superou a expectativa em velocidade e acabamento. Nossa nova landing page trouxe clareza para a oferta e aumentou os contatos qualificados logo nas primeiras semanas.",
    author: "Rafael Mendes",
    role: "Diretor Comercial — RM Consultoria",
  },
  {
    quote:
      "Comunicação direta em todas as etapas e atenção real aos detalhes técnicos. Saímos de um site desatualizado para uma plataforma rápida e alinhada ao nosso posicionamento.",
    author: "Camila Ferreira",
    role: "Sócia-Fundadora — Studio CF Arquitetura",
  },
];

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-b border-[#253047] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#7D9EFF]">
              PORTFÓLIO &amp; PROVA SOCIAL
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F7FF] sm:text-4xl">
              Projetos reais em produção e código verificável.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#99A5BC]">
              Conheça interfaces publicadas e a engenharia por trás das entregas
              da ZyonTech diretamente no portfólio e no GitHub.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://portfolio-flavio-phi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#253047] bg-[#101622] px-4 text-sm font-medium text-[#F5F7FF] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#386BFF]/60 hover:shadow-[0_0_24px_rgba(56,107,255,0.10)]"
            >
              <ExternalLink className="h-4 w-4 text-[#7D9EFF]" />
              Portfólio
            </a>
            <a
              href="https://github.com/fau-33"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#253047] bg-[#101622] px-4 text-sm font-medium text-[#F5F7FF] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#386BFF]/60 hover:shadow-[0_0_24px_rgba(56,107,255,0.10)]"
            >
              <Code2 className="h-4 w-4 text-[#7D9EFF]" />
              GitHub
            </a>
          </div>
        </MotionReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {showcaseProjects.map((project, index) => (
            <MotionReveal
              key={project.title}
              delay={index * 0.1}
              className="h-full"
            >
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#253047] bg-[#101622] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#386BFF]/60 hover:shadow-[0_0_32px_rgba(56,107,255,0.10)]">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#7D9EFF]">
                      {project.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#99A5BC] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7D9EFF]" />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#F5F7FF]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#99A5BC]">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#253047] bg-[#0A101D] px-2.5 py-1 text-xs text-[#99A5BC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-[#253047] pt-5">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7D9EFF] transition-colors hover:text-[#F5F7FF]"
                  >
                    {project.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <MotionReveal
              key={item.author}
              delay={0.12 + index * 0.1}
              className="h-full"
            >
              <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[#253047] bg-[#0A101D] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#386BFF]/60 hover:shadow-[0_0_32px_rgba(56,107,255,0.10)]">
                <div>
                  <Quote className="h-5 w-5 text-[#386BFF]" />
                  <p className="mt-4 text-sm leading-relaxed text-[#F5F7FF]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-[#253047] pt-4">
                  <p className="text-sm font-medium text-[#F5F7FF]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#99A5BC]">{item.role}</p>
                </footer>
              </blockquote>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
