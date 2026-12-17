"use client";

import { useEffect, useState } from "react";

import { Icon } from "@/components/Icon";

/** Copia o endereço do artigo. Único trecho com JS do bloco de compartilhar. */
export function CopyLinkButton({ url }: { url: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2_400);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      setState("error");
    }
  }

  return (
    <button type="button" className="share-links__item" onClick={copy}>
      <Icon name={state === "copied" ? "check" : "copy"} size={18} />
      <span aria-live="polite">
        {state === "copied"
          ? "Link copiado"
          : state === "error"
            ? "Copie pela barra do navegador"
            : "Copiar link"}
      </span>
    </button>
  );
}
