"use client";

import Link from "next/link";
import {
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import { normalizeBrazilianWhatsApp } from "@/lib/lead";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { trackOpenAIAdsEvent } from "@/lib/openai-ads-pixel";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      parameters?: Record<string, unknown>,
    ) => void;
  }
}

type FieldErrors = Partial<
  Record<
    "nome" | "whatsapp" | "possuiFiliais" | "desejaEmitirNota" | "form",
    string
  >
>;

type Step = "contact" | "details";

type LeadApiResult = {
  ok?: boolean;
  whatsappUrl?: string;
  leadId?: string;
  submissionId?: string;
  errors?: FieldErrors;
};

type AdLeadFormProps = {
  /** `Ref` do WhatsApp e coluna `origem` da planilha (ex.: "ad-oficinas-form"). */
  origem?: string;
  /** Horário/tempo de resposta, só quando o time tiver fornecido. */
  supportNote?: string | null;
};

const GENERIC_ERROR =
  "Não conseguimos enviar seus dados agora. Confira sua conexão e tente novamente.";

function maskWhatsApp(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.length > 11 && digits.startsWith("55")) {
    digits = digits.slice(2);
  }
  digits = digits.slice(0, 11);

  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function collectAttribution() {
  const params = new URLSearchParams(window.location.search);
  const keys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "gclid",
    "fbclid",
    "msclkid",
  ];
  const attribution: Record<string, string> = {};

  keys.forEach((key) => {
    const value = params.get(key);
    if (value) attribution[key] = value;
  });

  if (document.referrer) attribution.referrer = document.referrer;
  attribution.landing_url = window.location.href;

  return attribution;
}

async function postLead(body: Record<string, unknown>) {
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = (await response.json().catch(() => null)) as
    | LeadApiResult
    | null;

  return { response, result };
}

function ProgressIndicator({ step }: { step: 1 | 2 }) {
  return (
    <div className="lead-progress">
      <p className="lead-form__step">
        <span>Passo {step} de 2</span>
        <span>{step === 1 ? "Reunião sem custo" : "Opcional"}</span>
      </p>
      <div
        className="lead-progress__track"
        role="progressbar"
        aria-label="Progresso do formulário"
        aria-valuemin={1}
        aria-valuemax={2}
        aria-valuenow={step}
        aria-valuetext={`Passo ${step} de 2`}
      >
        <span data-step={step} />
      </div>
    </div>
  );
}

function ChoiceField({
  name,
  legend,
  value,
  onChange,
  error,
  errorId,
}: {
  name: "possuiFiliais" | "desejaEmitirNota";
  legend: string;
  value: boolean | null;
  onChange: (value: boolean) => void;
  error?: string;
  errorId: string;
}) {
  return (
    <fieldset
      className="form-field form-choice"
      aria-describedby={error ? errorId : undefined}
    >
      <legend>{legend}</legend>
      <div className="choice-grid">
        {[true, false].map((option) => (
          <label key={String(option)}>
            <input
              type="radio"
              name={name}
              value={option ? "sim" : "nao"}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span>{option ? "Sim" : "Não"}</span>
          </label>
        ))}
      </div>
      {error ? (
        <p className="field-error" id={errorId}>
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

export function AdLeadForm({
  origem = "ad-form",
  supportNote = null,
}: AdLeadFormProps) {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [possuiFiliais, setPossuiFiliais] = useState<boolean | null>(null);
  const [desejaEmitirNota, setDesejaEmitirNota] = useState<boolean | null>(
    null,
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [step, setStep] = useState<Step>("contact");
  const [submitting, setSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const startedAt = useRef(0);
  const honeypot = useRef("");
  const submissionId = useRef("");
  const leadTracked = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const whatsappRef = useRef<HTMLInputElement>(null);
  const detailsHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (step === "details") detailsHeadingRef.current?.focus();
  }, [step]);

  function getSubmissionId() {
    // Um id por formulário: uma nova tentativa depois de erro de rede não cria
    // outra linha (o Apps Script deduplica) e o evento mantém o mesmo id.
    if (!submissionId.current) submissionId.current = crypto.randomUUID();
    return submissionId.current;
  }

  function validateContact() {
    const nextErrors: FieldErrors = {};

    if (!nome.trim()) {
      nextErrors.nome = "Informe seu nome.";
    } else if (nome.trim().length < 2) {
      nextErrors.nome =
        "Digite seu nome completo ou como prefere ser chamado.";
    }

    if (!whatsapp.trim()) {
      nextErrors.whatsapp = "Informe seu número de WhatsApp.";
    } else if (!normalizeBrazilianWhatsApp(whatsapp)) {
      nextErrors.whatsapp = "Confira o DDD e o número informado.";
    }

    setErrors(nextErrors);
    if (nextErrors.nome) nameRef.current?.focus();
    else if (nextErrors.whatsapp) whatsappRef.current?.focus();

    return Object.keys(nextErrors).length === 0;
  }

  function trackLeadOnce(leadId: string | undefined) {
    if (leadTracked.current) return;
    leadTracked.current = true;

    trackMetaEvent(
      "Lead",
      {
        content_name: "Demonstração personalizada",
        content_category: "Página de anúncios",
      },
      leadId,
    );
    trackOpenAIAdsEvent("lead_created", { type: "customer_action" }, leadId);
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", { origem });
    }
  }

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || !validateContact()) return;

    setSubmitting(true);
    setErrors({});

    try {
      const { response, result } = await postLead({
        action: "create",
        nome,
        whatsapp,
        submissionId: getSubmissionId(),
        origem,
        attribution: collectAttribution(),
        website: honeypot.current,
        startedAt: startedAt.current,
      });

      if (!response.ok || !result?.ok || !result.whatsappUrl) {
        if (response.status === 400 && result?.errors) {
          setErrors(result.errors);
        } else if (response.status === 403) {
          setErrors({
            form: "Não conseguimos validar este envio. Recarregue a página e tente novamente.",
          });
        } else if (response.status === 429) {
          setErrors({
            form: "Já recebemos uma tentativa recente. Aguarde alguns minutos e envie novamente.",
          });
        } else {
          setErrors({ form: GENERIC_ERROR });
        }
        return;
      }

      setWhatsappUrl(result.whatsappUrl);
      trackLeadOnce(result.leadId ?? result.submissionId);
      setStep("details");
    } catch {
      setErrors({ form: GENERIC_ERROR });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDetailsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    // Sem respostas, segue direto: o lead já está salvo.
    if (possuiFiliais === null && desejaEmitirNota === null) {
      window.location.assign(whatsappUrl);
      return;
    }

    setSubmitting(true);
    setErrors({});
    let nextUrl = whatsappUrl;

    try {
      const { response, result } = await postLead({
        action: "update",
        submissionId: getSubmissionId(),
        nome,
        origem,
        ...(possuiFiliais !== null ? { possuiFiliais } : {}),
        ...(desejaEmitirNota !== null ? { desejaEmitirNota } : {}),
      });
      if (response.ok && result?.ok && result.whatsappUrl) {
        nextUrl = result.whatsappUrl;
      }
    } catch {
      // A atualização é opcional; a conversa continua com a mensagem do passo 1.
    }

    window.location.assign(nextUrl);
  }

  const microcopy = (
    <p className="lead-form__support">
      A primeira mensagem vem de uma pessoa da equipe.
      {supportNote ? ` ${supportNote}` : null}
    </p>
  );

  if (step === "details") {
    return (
      <form
        className="lead-form lead-form--details"
        id="lead-form"
        onSubmit={handleDetailsSubmit}
        noValidate
      >
        <ProgressIndicator step={2} />
        <div className="lead-form__heading">
          <p className="lead-form__saved" role="status">
            <span aria-hidden="true">✓</span> Recebemos seus dados.
          </p>
          <h2 ref={detailsHeadingRef} tabIndex={-1}>
            Ajude a preparar sua demonstração
          </h2>
          <p>
            Duas respostas rápidas para a equipe chegar preparada. Se preferir,
            pule e siga para o WhatsApp.
          </p>
        </div>

        <ChoiceField
          name="possuiFiliais"
          legend="Sua empresa possui filiais?"
          value={possuiFiliais}
          onChange={setPossuiFiliais}
          error={errors.possuiFiliais}
          errorId="lead-branches-error"
        />
        <ChoiceField
          name="desejaEmitirNota"
          legend="Deseja emitir nota fiscal?"
          value={desejaEmitirNota}
          onChange={setDesejaEmitirNota}
          error={errors.desejaEmitirNota}
          errorId="lead-invoice-error"
        />

        <button
          className="button button--primary button--full lead-form__submit"
          type="submit"
          disabled={submitting}
        >
          {submitting ? "Abrindo o WhatsApp…" : "Continuar para o WhatsApp"}
        </button>
        <a className="lead-form__skip" href={whatsappUrl} data-cta={origem}>
          Pular e abrir o WhatsApp
        </a>
        {microcopy}
      </form>
    );
  }

  return (
    <form
      className="lead-form"
      id="lead-form"
      onSubmit={handleContactSubmit}
      noValidate
    >
      <ProgressIndicator step={1} />
      <div className="lead-form__heading">
        <p className="eyebrow">Demonstração sem custo</p>
        <h2>Veja o MoneySystem na sua operação.</h2>
        <p>
          Deixe seu nome e WhatsApp. Depois do envio, você segue para o
          WhatsApp e fala com uma pessoa da nossa equipe.
        </p>
      </div>

      <div className="form-field">
        <label htmlFor="lead-name">Nome</label>
        <input
          ref={nameRef}
          id="lead-name"
          name="nome"
          type="text"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          placeholder="Como podemos chamar você?"
          autoComplete="name"
          aria-invalid={Boolean(errors.nome)}
          aria-describedby={errors.nome ? "lead-name-error" : undefined}
          maxLength={80}
        />
        {errors.nome ? (
          <p className="field-error" id="lead-name-error">
            {errors.nome}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="lead-whatsapp">Número do WhatsApp</label>
        <input
          ref={whatsappRef}
          id="lead-whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          value={whatsapp}
          onChange={(event) => setWhatsapp(maskWhatsApp(event.target.value))}
          placeholder="(00) 00000-0000"
          autoComplete="tel"
          aria-invalid={Boolean(errors.whatsapp)}
          aria-describedby={
            errors.whatsapp ? "lead-whatsapp-error" : "lead-whatsapp-hint"
          }
        />
        <p className="field-hint" id="lead-whatsapp-hint">
          Inclua o DDD.
        </p>
        {errors.whatsapp ? (
          <p className="field-error" id="lead-whatsapp-error">
            {errors.whatsapp}
          </p>
        ) : null}
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="lead-website">Site da empresa</label>
        <input
          id="lead-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          onChange={(event) => {
            honeypot.current = event.target.value;
          }}
        />
      </div>

      {errors.form ? (
        <p className="form-error" role="alert" aria-live="assertive">
          {errors.form}
        </p>
      ) : null}

      <p className="lead-form__privacy" id="lead-consent">
        Ao enviar, você concorda que a equipe MoneySystem use seu nome e
        WhatsApp para falar com você sobre a demonstração. Para medir os
        anúncios, os pixels da Meta e da OpenAI registram o envio e podem
        receber seu telefone e nome em formato de hash (codificados, sem o
        número aberto).{" "}
        <Link href="/termos#privacidade">
          Leia os Termos e a Política de Privacidade.
        </Link>
      </p>

      <button
        className="button button--primary button--full lead-form__submit"
        type="submit"
        disabled={submitting}
        aria-describedby="lead-consent"
      >
        {submitting
          ? "Enviando seus dados…"
          : "Receber a demonstração no WhatsApp"}
      </button>
      {microcopy}
      <noscript>
        Ative o JavaScript para enviar o formulário ou use o botão de WhatsApp
        ao lado.
      </noscript>
    </form>
  );
}
