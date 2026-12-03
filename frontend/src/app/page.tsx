import { MessageSquare, Search } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { Solutions } from "@/components/Solutions";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FF]">
      <Navbar />

      <main>
        <Hero />
        <Solutions />
        <Process />
        <Portfolio />

        {/* Seção reservada: Área do Cliente (Tracker — GET /projects/:code) */}
        <section
          id="acompanhar"
          className="scroll-mt-20 border-b border-[#253047] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-[#253047] bg-[#101622] p-8 sm:p-10">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#7D9EFF]">
                    ÁREA DO CLIENTE
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F7FF] sm:text-3xl">
                    Acompanhe o status do seu projeto em tempo real.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#99A5BC] sm:text-base">
                    Informe o código do seu projeto (ex:{" "}
                    <span className="font-mono text-[#7D9EFF]">ZYON01</span>)
                    para consultar o estágio atual diretamente pela plataforma.
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[#253047] bg-[#0A101D] px-5 py-4 text-sm text-[#99A5BC]">
                  <Search className="h-4 w-4 shrink-0 text-[#7D9EFF]" />
                  <span>Consulta interativa em integração com a API.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seção reservada: 03 / VAMOS CONSTRUIR JUNTOS (Formulário de Orçamento — POST /leads) */}
        <section id="contato" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-[#253047] bg-[#101622] p-8 sm:p-10">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#7D9EFF]">
                    03 / VAMOS CONSTRUIR JUNTOS
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F7FF] sm:text-3xl">
                    Pronto para tirar sua próxima ideia do papel?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#99A5BC] sm:text-base">
                    Envie os detalhes do seu projeto pelo formulário de
                    orçamento ou fale diretamente com nossa equipe.
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[#253047] bg-[#0A101D] px-5 py-4 text-sm text-[#99A5BC]">
                  <MessageSquare className="h-4 w-4 shrink-0 text-[#7D9EFF]" />
                  <span>
                    Formulário de orçamento e WhatsApp em integração com a API.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
