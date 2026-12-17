"use client";

import { type FormEvent, useState } from "react";

import { Icon } from "@/components/Icon";

const MAX_COMMENT = 500;

type Status = "idle" | "comment" | "sending" | "sent" | "error";

/** "Isto ajudou?" no fim dos artigos da Ajuda. Envia para /api/feedback (planilha, aba separada). */
/** Só aparece com NEXT_PUBLIC_HELP_FEEDBACK=1, depois de implantar o Code.gs com a ação "feedback". */
export function HelpFeedback({ path }: { path: string }) {
  if (process.env.NEXT_PUBLIC_HELP_FEEDBACK !== "1") return null;
  return <HelpFeedbackForm path={path} />;
}

function HelpFeedbackForm({ path }: { path: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [helpful, setHelpful] = useState<boolean | null>(null);
  const [comment, setComment] = useState("");

  async function send(value: boolean, text = "") {
    setStatus("sending");
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path,
          helpful: value,
          comment: text.trim().slice(0, MAX_COMMENT),
        }),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  function choose(value: boolean) {
    setHelpful(value);
    if (value) {
      void send(true);
    } else {
      setStatus("comment");
    }
  }

  function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(false, comment);
  }

  if (status === "sent") {
    return (
      <div className="help-feedback" role="status">
        <Icon name="circle-check" size={22} />
        <p className="help-feedback__question">
          Obrigado. Sua resposta ajuda a melhorar a Central de Ajuda.
        </p>
      </div>
    );
  }

  return (
    <div className="help-feedback">
      <p className="help-feedback__question" id="help-feedback-question">
        Isto ajudou?
      </p>
      <div
        className="help-feedback__choices"
        role="group"
        aria-labelledby="help-feedback-question"
      >
        <button
          type="button"
          className="help-feedback__choice"
          aria-pressed={helpful === true}
          disabled={status === "sending"}
          onClick={() => choose(true)}
        >
          <Icon name="thumbs-up" size={18} /> Sim
        </button>
        <button
          type="button"
          className="help-feedback__choice"
          aria-pressed={helpful === false}
          disabled={status === "sending"}
          onClick={() => choose(false)}
        >
          <Icon name="thumbs-down" size={18} /> Não
        </button>
      </div>

      {status === "comment" || (status !== "idle" && helpful === false) ? (
        <form className="help-feedback__form" onSubmit={submitComment}>
          <label htmlFor="help-feedback-comment">
            O que faltou? (opcional, sem dados pessoais)
          </label>
          <textarea
            id="help-feedback-comment"
            value={comment}
            maxLength={MAX_COMMENT}
            rows={3}
            onChange={(event) => setComment(event.target.value)}
          />
          <div className="help-feedback__actions">
            <small>
              {comment.length}/{MAX_COMMENT}
            </small>
            <button
              type="submit"
              className="button button--secondary"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Enviando..." : "Enviar"}
            </button>
          </div>
        </form>
      ) : null}

      {status === "error" ? (
        <p className="help-feedback__error" role="alert">
          Não foi possível enviar agora. Tente de novo em instantes.
        </p>
      ) : null}
    </div>
  );
}
