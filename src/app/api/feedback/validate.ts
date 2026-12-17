import { sanitizeSpreadsheetCell } from "@/lib/lead";

export const MAX_COMMENT_LENGTH = 500;
const MAX_PATH_LENGTH = 200;
/** Só artigos da Ajuda: /ajuda/<slug> ou /ajuda/erros/<slug>. */
const HELP_PATH = /^\/ajuda(?:\/[a-z0-9-]+){1,2}$/;

export type FeedbackInput = {
  path: string;
  helpful: boolean;
  comment: string;
};

export function validateFeedbackInput(
  value: unknown,
): { ok: true; data: FeedbackInput } | { ok: false; code: string } {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { ok: false, code: "VALIDATION_ERROR" };
  }

  const input = value as Record<string, unknown>;
  const allowedKeys = new Set(["path", "helpful", "comment"]);
  if (Object.keys(input).some((key) => !allowedKeys.has(key))) {
    return { ok: false, code: "VALIDATION_ERROR" };
  }

  if (
    typeof input.path !== "string" ||
    input.path.length > MAX_PATH_LENGTH ||
    !HELP_PATH.test(input.path)
  ) {
    return { ok: false, code: "VALIDATION_ERROR" };
  }

  if (typeof input.helpful !== "boolean") {
    return { ok: false, code: "VALIDATION_ERROR" };
  }

  const rawComment = input.comment ?? "";
  if (typeof rawComment !== "string") {
    return { ok: false, code: "VALIDATION_ERROR" };
  }
  if (rawComment.length > MAX_COMMENT_LENGTH) {
    return { ok: false, code: "COMMENT_TOO_LONG" };
  }

  return {
    ok: true,
    data: {
      path: input.path,
      helpful: input.helpful,
      comment: sanitizeSpreadsheetCell(rawComment),
    },
  };
}
