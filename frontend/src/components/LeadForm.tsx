"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC ||
  "https://zyontech-api.onrender.com"
).replace(/\/$/, "");

const WHATSAPP_NUMBER = "5571999206834";

const SERVICE_OPTIONS = [
  "Landing Page",
  "Site Profissional",
  "Sistema Sob Medida",
] as const;

interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  serviceType: (typeof SERVICE_OPTIONS)[number];
  notes: string;
}

interface ValidationErrorResponse {
  message?: string;
  errors?: Record<string, string[] | undefined>;
}

const initialForm: LeadFormData = {
  name: "",
  email: "",
  phone: "",
  serviceType: "Landing Page",
  notes: "",
};

function buildWhatsAppUrl(data?: LeadFormData): string {
  const text = data
    ? [
        "Olá, ZyonTech! Acabei de enviar um pedido de orçamento pelo site.",
        `Nome: ${data.name}`,
        `E-mail: ${data.email}`,
        data.phone ? `WhatsApp: ${data.phone}` : null,
        `Serviço: ${data.serviceType}`,
        data.notes ? `Detalhes: ${data.notes}` : null,
      ]
        .filter(Boolean)
        .join("\n")
    : "Olá, ZyonTech! Gostaria de conversar sobre um novo projeto digital.";

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function LeadForm() {
  const [form, setForm] = useState<LeadFormData>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedLead, setSubmittedLead] = useState<LeadFormData | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const localErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      localErrors.name = "Informe seu nome (mínimo 2 caracteres).";
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      localErrors.email = "Informe um e-mail válido.";
    }
    if (!form.serviceType) {
      localErrors.serviceType = "Selecione o tipo de solução.";
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        serviceType: form.serviceType,
        notes: form.notes.trim() || undefined,
      };

      const response = await fetch(`${API_URL}/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.status === 400) {
        const body = (await response
          .json()
          .catch(() => null)) as ValidationErrorResponse | null;

        if (body?.errors) {
          const parsedErrors: Record<string, string> = {};
          for (const [key, messages] of Object.entries(body.errors)) {
            if (messages && messages.length > 0) {
              parsedErrors[key] = messages[0];
            }
          }
          setFieldErrors(parsedErrors);
        }

        setErrorMessage(
          "Revise os campos destacados antes de enviar sua solicitação.",
        );
        return;
      }

      if (response.status !== 201 && !response.ok) {
        setErrorMessage(
          "Não foi possível enviar sua solicitação agora. Tente novamente em instantes ou fale direto pelo WhatsApp.",
        );
        return;
      }

      setSubmittedLead({
        ...form,
        name: payload.name,
        email: payload.email,
        phone: form.phone.trim(),
        notes: form.notes.trim(),
      });
      setForm(initialForm);
    } catch {
      setErrorMessage(
        "Erro de conexão com a API. Tente novamente em instantes ou fale direto pelo WhatsApp.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contato" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#7D9EFF]">
              03 / VAMOS CONSTRUIR JUNTOS
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F7FF] sm:text-4xl">
              Pronto para tirar sua próxima ideia do papel?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#99A5BC]">
              Compartilhe o contexto do seu projeto pelo formulário ao lado.
              Retornamos com uma proposta clara de escopo, prazo e investimento.
            </p>

            <div className="mt-8 rounded-2xl border border-[#253047] bg-[#101622] p-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[#7D9EFF]">
                ATENDIMENTO DIRETO
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#99A5BC]">
                Prefere conversar agora? Inicie uma conversa direta com a equipe
                da ZyonTech pelo WhatsApp.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#253047] bg-[#0A101D] px-5 text-sm font-medium text-[#F5F7FF] transition-colors hover:border-[#7D9EFF]"
              >
                <MessageCircle className="h-4 w-4 text-[#7D9EFF]" />
                Conversar no WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#253047] bg-[#101622] p-6 sm:p-8">
              {submittedLead ? (
                <div className="py-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#253047] bg-[#0A101D] text-[#7D9EFF]">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#F5F7FF]">
                    Solicitação recebida com sucesso.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#99A5BC] sm:text-base">
                    Obrigado,{" "}
                    <span className="font-medium text-[#F5F7FF]">
                      {submittedLead.name}
                    </span>
                    . Registramos seu pedido para{" "}
                    <span className="font-medium text-[#7D9EFF]">
                      {submittedLead.serviceType}
                    </span>{" "}
                    e retornaremos em breve pelo e-mail{" "}
                    <span className="text-[#F5F7FF]">
                      {submittedLead.email}
                    </span>
                    .
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(submittedLead)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#386BFF] bg-[#0A101D] px-5 text-sm font-medium text-[#F5F7FF] transition-colors hover:border-[#507FFF] hover:bg-[#386BFF]/15"
                    >
                      <MessageCircle className="h-4 w-4 text-[#7D9EFF]" />
                      Enviar resumo no WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedLead(null)}
                      className="inline-flex h-11 items-center justify-center rounded-lg border border-[#253047] bg-[#080B12] px-5 text-sm font-medium text-[#99A5BC] transition-colors hover:border-[#7D9EFF] hover:text-[#F5F7FF]"
                    >
                      Enviar nova solicitação
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-sm font-medium text-[#F5F7FF]"
                      >
                        Nome <span className="text-[#7D9EFF]">*</span>
                      </label>
                      <input
                        id="lead-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        value={form.name}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            name: event.target.value,
                          }))
                        }
                        placeholder="Seu nome completo"
                        className="mt-2 h-11 w-full rounded-lg border border-[#253047] bg-[#080B12] px-3.5 text-sm text-[#F5F7FF] placeholder:text-[#99A5BC] focus:border-[#386BFF] focus:outline-none"
                      />
                      {fieldErrors.name && (
                        <p className="mt-1.5 text-xs text-[#7D9EFF]">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-email"
                        className="block text-sm font-medium text-[#F5F7FF]"
                      >
                        E-mail <span className="text-[#7D9EFF]">*</span>
                      </label>
                      <input
                        id="lead-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            email: event.target.value,
                          }))
                        }
                        placeholder="voce@empresa.com"
                        className="mt-2 h-11 w-full rounded-lg border border-[#253047] bg-[#080B12] px-3.5 text-sm text-[#F5F7FF] placeholder:text-[#99A5BC] focus:border-[#386BFF] focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-[#7D9EFF]">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-sm font-medium text-[#F5F7FF]"
                      >
                        WhatsApp{" "}
                        <span className="text-xs font-normal text-[#99A5BC]">
                          (opcional)
                        </span>
                      </label>
                      <input
                        id="lead-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: event.target.value,
                          }))
                        }
                        placeholder="(71) 99999-9999"
                        className="mt-2 h-11 w-full rounded-lg border border-[#253047] bg-[#080B12] px-3.5 text-sm text-[#F5F7FF] placeholder:text-[#99A5BC] focus:border-[#386BFF] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-service"
                        className="block text-sm font-medium text-[#F5F7FF]"
                      >
                        Tipo de solução{" "}
                        <span className="text-[#7D9EFF]">*</span>
                      </label>
                      <select
                        id="lead-service"
                        name="serviceType"
                        required
                        value={form.serviceType}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            serviceType: event.target
                              .value as LeadFormData["serviceType"],
                          }))
                        }
                        className="mt-2 h-11 w-full rounded-lg border border-[#253047] bg-[#080B12] px-3.5 text-sm text-[#F5F7FF] focus:border-[#386BFF] focus:outline-none"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-[#080B12] text-[#F5F7FF]"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.serviceType && (
                        <p className="mt-1.5 text-xs text-[#7D9EFF]">
                          {fieldErrors.serviceType}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-notes"
                      className="block text-sm font-medium text-[#F5F7FF]"
                    >
                      Detalhes do projeto{" "}
                      <span className="text-xs font-normal text-[#99A5BC]">
                        (opcional)
                      </span>
                    </label>
                    <textarea
                      id="lead-notes"
                      name="notes"
                      rows={4}
                      value={form.notes}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          notes: event.target.value,
                        }))
                      }
                      placeholder="Conte brevemente o objetivo do projeto, prazo desejado ou referências..."
                      className="mt-2 w-full resize-y rounded-lg border border-[#253047] bg-[#080B12] px-3.5 py-3 text-sm text-[#F5F7FF] placeholder:text-[#99A5BC] focus:border-[#386BFF] focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-[#253047] bg-[#0A101D] p-4 text-sm text-[#99A5BC]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7D9EFF]" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#99A5BC]">
                      Seus dados são usados apenas para responder seu orçamento.
                    </p>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#386BFF] px-6 text-sm font-medium text-[#F5F7FF] transition-colors hover:bg-[#507FFF] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          Enviar solicitação
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
