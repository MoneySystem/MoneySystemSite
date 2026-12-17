import { MEASURED_RESPONSE_TIME, SUPPORT_HOURS } from "@/lib/site";

/**
 * "Atendimento agora: aberto/fechado". Só aparece quando o time informar o horário
 * oficial (SUPPORT_HOURS em src/lib/site.ts). Sem dado, não promete nada.
 */
export function SupportStatus() {
  if (!SUPPORT_HOURS) return null;
  const { label } = SUPPORT_HOURS;
  return (
    <p className="support-status">
      <span className="support-status__dot" aria-hidden="true" />
      <span>Atendimento: {label}.{MEASURED_RESPONSE_TIME ? ` Primeira resposta em até ${MEASURED_RESPONSE_TIME}.` : ""}</span>
    </p>
  );
}
