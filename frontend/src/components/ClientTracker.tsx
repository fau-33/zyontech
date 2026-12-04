"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  Check,
  Clock,
  Loader2,
  Search,
  User,
} from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC ||
  "https://zyontech-api.onrender.com"
).replace(/\/$/, "");

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const;

const STAGES = [
  "Briefing",
  "Design",
  "Desenvolvimento",
  "Testes",
  "Deploy",
] as const;

interface ProjectResponse {
  id: number;
  code: string;
  clientName: string;
  title: string;
  stage: string;
  updatedAt: string;
}

type TrackerState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; project: ProjectResponse }
  | { status: "not_found"; code: string }
  | { status: "error"; message: string };

function formatUpdatedAt(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function ClientTracker() {
  const [codeInput, setCodeInput] = useState("");
  const [state, setState] = useState<TrackerState>({ status: "idle" });
  const prefersReducedMotion = useReducedMotion();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedCode = codeInput.trim().toUpperCase();
    if (!normalizedCode) {
      setState({
        status: "error",
        message: "Digite o código do projeto para consultar (ex: ZYON01).",
      });
      return;
    }

    setState({ status: "loading" });

    try {
      const response = await fetch(
        `${API_URL}/projects/${encodeURIComponent(normalizedCode)}`,
        {
          method: "GET",
          headers: { Accept: "application/json" },
        },
      );

      if (response.status === 404) {
        setState({ status: "not_found", code: normalizedCode });
        return;
      }

      if (!response.ok) {
        setState({
          status: "error",
          message:
            "Não foi possível consultar o projeto no momento. Tente novamente em instantes.",
        });
        return;
      }

      const project = (await response.json()) as ProjectResponse;
      setState({ status: "success", project });
    } catch {
      setState({
        status: "error",
        message:
          "Erro de conexão com a API. Verifique se o servidor está ativo e tente novamente.",
      });
    }
  }

  const currentStageIndex =
    state.status === "success"
      ? STAGES.findIndex(
          (stage) =>
            stage.toLowerCase() === state.project.stage.trim().toLowerCase(),
        )
      : -1;

  const progressPercent =
    currentStageIndex >= 0
      ? Math.round(((currentStageIndex + 1) / STAGES.length) * 100)
      : 0;

  return (
    <section
      id="acompanhar"
      className="scroll-mt-20 border-b border-[#253047] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="rounded-2xl border border-[#253047] bg-[#101622] p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#7D9EFF]">
                  ÁREA DO CLIENTE
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F7FF] sm:text-3xl">
                  Acompanhe seu projeto em tempo real.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#99A5BC] sm:text-base">
                  Insira o código de acompanhamento enviado no início do projeto
                  para visualizar o estágio atual de desenvolvimento.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:flex-row lg:col-span-6"
                noValidate
              >
                <label htmlFor="project-code" className="sr-only">
                  Código do projeto
                </label>
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#99A5BC]" />
                  <input
                    id="project-code"
                    name="code"
                    type="text"
                    value={codeInput}
                    onChange={(event) => setCodeInput(event.target.value)}
                    placeholder="Ex: ZYON01"
                    autoComplete="off"
                    className="h-12 w-full rounded-lg border border-[#253047] bg-[#080B12] pr-4 pl-10 font-mono text-sm tracking-wider text-[#F5F7FF] uppercase placeholder:font-sans placeholder:tracking-normal placeholder:normal-case placeholder:text-[#99A5BC] transition-colors focus:border-[#386BFF] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={state.status === "loading"}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#386BFF] px-6 text-sm font-medium text-[#F5F7FF] transition-all duration-300 hover:bg-[#507FFF] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {state.status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Consultando...
                    </>
                  ) : (
                    "Acompanhar"
                  )}
                </button>
              </form>
            </div>

            <AnimatePresence mode="wait">
              {state.status === "not_found" && (
                <motion.div
                  key={`not-found-${state.code}`}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: FRAMER_EASE }}
                  role="alert"
                  className="mt-8 flex items-start gap-3 rounded-xl border border-[#253047] bg-[#0A101D] p-5"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#7D9EFF]" />
                  <div>
                    <p className="text-sm font-medium text-[#F5F7FF]">
                      Código não encontrado:{" "}
                      <span className="font-mono text-[#7D9EFF]">
                        {state.code}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-[#99A5BC]">
                      Confira se o código foi digitado corretamente (ex: ZYON01)
                      ou entre em contato com nossa equipe.
                    </p>
                  </div>
                </motion.div>
              )}

              {state.status === "error" && (
                <motion.div
                  key="error"
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: FRAMER_EASE }}
                  role="alert"
                  className="mt-8 flex items-start gap-3 rounded-xl border border-[#253047] bg-[#0A101D] p-5"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#7D9EFF]" />
                  <div>
                    <p className="text-sm font-medium text-[#F5F7FF]">
                      Não foi possível concluir a consulta
                    </p>
                    <p className="mt-1 text-sm text-[#99A5BC]">
                      {state.message}
                    </p>
                  </div>
                </motion.div>
              )}

              {state.status === "success" && (
                <motion.div
                  key={`project-${state.project.code}-${state.project.stage}`}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 16 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: FRAMER_EASE }}
                  className="mt-8 rounded-xl border border-[#253047] bg-[#0A101D] p-6 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#253047] pb-6 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-md border border-[#253047] bg-[#101622] px-2.5 py-1 font-mono text-xs font-medium tracking-wider text-[#7D9EFF]">
                          {state.project.code}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#386BFF]/40 bg-[#386BFF]/15 px-3 py-1 text-xs font-medium text-[#7D9EFF]">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#386BFF] opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#386BFF]" />
                          </span>
                          Etapa atual: {state.project.stage}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#F5F7FF]">
                        {state.project.title}
                      </h3>
                    </div>

                    <div className="flex flex-col gap-1.5 text-sm text-[#99A5BC] sm:items-end">
                      <span className="inline-flex items-center gap-2 text-[#F5F7FF]">
                        <User className="h-4 w-4 text-[#7D9EFF]" />
                        {state.project.clientName}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#99A5BC]">
                        <Clock className="h-3.5 w-3.5 text-[#7D9EFF]" />
                        Atualizado em {formatUpdatedAt(state.project.updatedAt)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-mono text-xs tracking-[0.14em] text-[#99A5BC]">
                        PROGRESSO DO PROJETO
                      </p>
                      {currentStageIndex >= 0 && (
                        <span className="font-mono text-xs font-medium text-[#7D9EFF]">
                          {progressPercent}%
                        </span>
                      )}
                    </div>

                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#080B12]">
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? { width: `${progressPercent}%` }
                            : { width: "0%" }
                        }
                        animate={{ width: `${progressPercent}%` }}
                        transition={{
                          duration: 0.65,
                          delay: 0.1,
                          ease: FRAMER_EASE,
                        }}
                        className="h-full rounded-full bg-[#386BFF]"
                      />
                    </div>

                    <ol className="mt-5 grid gap-3 sm:grid-cols-5">
                      {STAGES.map((stage, index) => {
                        const isCompleted =
                          currentStageIndex !== -1 && index < currentStageIndex;
                        const isCurrent = index === currentStageIndex;

                        return (
                          <motion.li
                            key={stage}
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, y: 10 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: 0.08 + index * 0.06,
                              ease: FRAMER_EASE,
                            }}
                            className={`flex items-center gap-3 rounded-xl border p-3.5 transition-colors sm:flex-col sm:items-start sm:gap-2.5 ${
                              isCurrent
                                ? "border-[#386BFF] bg-[#101622] shadow-[0_0_24px_rgba(56,107,255,0.12)]"
                                : isCompleted
                                  ? "border-[#253047] bg-[#101622]"
                                  : "border-[#253047] bg-[#080B12]"
                            }`}
                          >
                            <div className="flex w-full items-center justify-between gap-2">
                              <span
                                className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-medium ${
                                  isCurrent
                                    ? "bg-[#386BFF] text-[#F5F7FF]"
                                    : isCompleted
                                      ? "border border-[#386BFF] bg-[#386BFF]/20 text-[#7D9EFF]"
                                      : "border border-[#253047] bg-[#101622] text-[#99A5BC]"
                                }`}
                              >
                                {isCompleted ? (
                                  <Check className="h-3.5 w-3.5" />
                                ) : (
                                  `0${index + 1}`
                                )}
                              </span>

                              {isCurrent && (
                                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-[#7D9EFF] uppercase">
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#386BFF]" />
                                  Ativo
                                </span>
                              )}
                            </div>

                            <span
                              className={`text-sm font-medium ${
                                isCurrent || isCompleted
                                  ? "text-[#F5F7FF]"
                                  : "text-[#99A5BC]"
                              }`}
                            >
                              {stage}
                            </span>
                          </motion.li>
                        );
                      })}
                    </ol>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
