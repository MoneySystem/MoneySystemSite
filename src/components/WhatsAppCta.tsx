import type { ReactNode } from "react";

import { ArrowIcon } from "@/components/ArrowIcon";
import { createWhatsAppUrl } from "@/lib/site";

type WhatsAppCtaProps = {
  children: ReactNode;
  message: string;
  className?: string;
  ariaLabel?: string;
  /** Origem do clique: vira `data-cta` (lido pelo MetaPixel) e `Ref:` na mensagem. */
  cta?: string;
};

export function WhatsAppCta({
  children,
  message,
  className = "button button--primary",
  ariaLabel,
  cta,
}: WhatsAppCtaProps) {
  return (
    <a
      className={className}
      href={createWhatsAppUrl(message, cta)}
      data-cta={cta}
      target="_blank"
      rel="noreferrer"
      aria-label={ariaLabel}
    >
      <span>{children}</span>
      <ArrowIcon />
    </a>
  );
}
