"use client";

import { useId, useState } from "react";

import { createWhatsAppUrl, HOME_WHATSAPP_MESSAGE } from "@/lib/site";

const WEEKS_PER_MONTH = 4.33;

/** "Quanto tempo vai embora": uma pergunta só, resposta em horas por mês, sem preço. */
export function TimeQuestion() {
  const id = useId();
  const [hours, setHours] = useState("");
  const value = Number(hours.replace(",", "."));
  const valid = Number.isFinite(value) && value > 0 && value <= 80;
  const perMonth = valid ? Math.round(value * WEEKS_PER_MONTH) : null;
  const message = perMonth
    ? `${HOME_WHATSAPP_MESSAGE} Hoje perco cerca de ${perMonth} horas por mês procurando informação e refazendo conta.`
    : HOME_WHATSAPP_MESSAGE;

  return (
    <div className="time-question">
      <label htmlFor={id}>
        Quantas horas por semana vão em procurar informação e refazer conta?
      </label>
      <div className="time-question__field">
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          placeholder="Ex.: 5"
          value={hours}
          onChange={(event) => setHours(event.target.value.replace(/[^\d,.]/g, "").slice(0, 4))}
          aria-describedby={`${id}-result`}
        />
        <span>horas/semana</span>
      </div>
      <p className="time-question__result" id={`${id}-result`} aria-live="polite">
        {perMonth ? (
          <>São cerca de <strong>{perMonth} horas por mês</strong> que podem voltar para o negócio.</>
        ) : (
          "Digite um número para ver quanto isso dá no mês."
        )}
      </p>
      <a
        className="button button--primary"
        href={createWhatsAppUrl(message, "home-horas")}
        data-cta="home-horas"
        target="_blank"
        rel="noreferrer"
      >
        <span>Quero esse tempo de volta</span>
      </a>
    </div>
  );
}
