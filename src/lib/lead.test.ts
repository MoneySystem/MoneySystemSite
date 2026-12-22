import { describe, expect, it } from "vitest";

import {
  buildFeedbackUpstreamPayload,
  buildLeadUpdateUpstreamPayload,
  buildLeadUpstreamPayload,
  buildLeadWhatsAppMessage,
  formatBrazilianWhatsApp,
  getLeadAction,
  LEAD_CONSENT_VERSION,
  normalizeBrazilianWhatsApp,
  sanitizeSpreadsheetCell,
  validateLeadInput,
  validateLeadUpdateInput,
} from "./lead";

const validLead = {
  nome: "  Ney   Moraes ",
  whatsapp: "(48) 98874-5520",
  possuiFiliais: true,
  desejaEmitirNota: false,
  submissionId: "0f3a7377-a54a-4f64-b938-2a4051136b34",
};

describe("normalização de WhatsApp", () => {
  it.each([
    ["(48) 98874-5520", "48988745520"],
    ["+55 48 98874-5520", "48988745520"],
    ["48 3333-4444", "4833334444"],
  ])("normaliza %s", (input, expected) => {
    expect(normalizeBrazilianWhatsApp(input)).toBe(expected);
  });

  it.each(["123", "00123456789", "2012345678", "48123456789", "48000000000"])(
    "rejeita %s",
    (input) => {
      expect(normalizeBrazilianWhatsApp(input)).toBeNull();
    },
  );

  it("formata celular brasileiro", () => {
    expect(formatBrazilianWhatsApp("48988745520")).toBe("(48) 98874-5520");
  });
});

describe("segurança de planilha", () => {
  it.each(["=SUM(1;1)", "+cmd", "-10", "@formula"])(
    "neutraliza fórmula %s",
    (input) => {
      expect(sanitizeSpreadsheetCell(input)).toBe(`'${input}`);
    },
  );
});

describe("validação do lead", () => {
  it("aceita e normaliza um lead válido", () => {
    const result = validateLeadInput(validLead);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.nome).toBe("Ney Moraes");
      expect(result.data.whatsappInternational).toBe("5548988745520");
    }
  });

  it("rejeita tipos e propriedades inesperadas", () => {
    const result = validateLeadInput({ ...validLead, admin: true });
    expect(result).toEqual({
      ok: false,
      errors: { form: "Dados inválidos." },
    });
  });

  it("retorna erros por campo", () => {
    const result = validateLeadInput({
      ...validLead,
      nome: "",
      whatsapp: "123",
      possuiFiliais: "sim",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.nome).toBeTruthy();
      expect(result.errors.whatsapp).toBeTruthy();
      expect(result.errors.possuiFiliais).toBeTruthy();
    }
  });
});

describe("integrações", () => {
  it("monta a mensagem comercial aprovada", () => {
    expect(
      buildLeadWhatsAppMessage({
        nome: "Ney",
        possuiFiliais: false,
        desejaEmitirNota: true,
      }),
    ).toContain(
      "Minha empresa não possui filiais e deseja emitir nota fiscal.",
    );
  });

  it("mantém o contrato legado do Apps Script", () => {
    const result = validateLeadInput({
      ...validLead,
      attribution: { utm_source: "google", utm_campaign: "erp" },
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    const payload = buildLeadUpstreamPayload(
      result.data,
      "Vitest",
      "secret",
    );
    expect(payload).toMatchObject({
      nome: "Ney Moraes",
      whatsapp: "https://wa.me/5548988745520",
      whatsapp_formatado: "(48) 98874-5520",
      possui_filiais: "Sim",
      emite_nf: "Não",
      fonte: "/ad | utm_source=google | utm_campaign=erp",
      user_agent: "Vitest",
      secret: "secret",
    });
  });
});

describe("passo 1: criação só com nome e WhatsApp", () => {
  const stepOne = {
    nome: "Ney Moraes",
    whatsapp: "(48) 98874-5520",
    submissionId: "0f3a7377-a54a-4f64-b938-2a4051136b34",
  };

  it("aceita lead sem as perguntas do passo 2 e usa a origem padrão", () => {
    const result = validateLeadInput(stepOne);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.data.possuiFiliais).toBeUndefined();
    expect(result.data.desejaEmitirNota).toBeUndefined();
    expect(result.data.origem).toBe("ad-form");
  });

  it("aceita action create e origem de segmento", () => {
    const result = validateLeadInput({
      ...stepOne,
      action: "create",
      origem: "ad-peliculas-e-ppf-form",
    });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.origem).toBe("ad-peliculas-e-ppf-form");
  });

  it.each(["home-hero", "ad-form; DROP", "=ad-form", "AD-FORM", 42])(
    "recusa origem fora do padrão (%s)",
    (origem) => {
      expect(validateLeadInput({ ...stepOne, origem }).ok).toBe(false);
    },
  );

  it("recusa outra action no validador de criação", () => {
    expect(validateLeadInput({ ...stepOne, action: "update" }).ok).toBe(false);
  });

  it("deixa as colunas 5 e 6 vazias e grava origem e consentimento", () => {
    const result = validateLeadInput({
      ...stepOne,
      origem: "ad-oficinas-form",
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    const payload = buildLeadUpstreamPayload(result.data, "Vitest");
    expect(payload).toMatchObject({
      action: "create",
      possui_filiais: "",
      emite_nf: "",
      fonte: "/ad",
      submission_id: stepOne.submissionId,
      origem: "ad-oficinas-form",
      consentimento: LEAD_CONSENT_VERSION,
    });
    expect(payload).not.toHaveProperty("secret");
  });

  it("monta mensagem sem respostas do passo 2", () => {
    const message = buildLeadWhatsAppMessage({ nome: "Ney" });
    expect(message).toBe(
      "Olá! Sou Ney e acabei de preencher o formulário do MoneySystem. Quero testar o sistema grátis e falar com uma pessoa da equipe.",
    );
  });
});

describe("passo 2: atualização pelo submissionId", () => {
  const stepTwo = {
    action: "update",
    submissionId: "0f3a7377-a54a-4f64-b938-2a4051136b34",
    nome: "Ney Moraes",
    origem: "ad-form",
    possuiFiliais: true,
    desejaEmitirNota: false,
  };

  it("identifica a operação pedida", () => {
    expect(getLeadAction({})).toBe("create");
    expect(getLeadAction({ action: "create" })).toBe("create");
    expect(getLeadAction({ action: "update" })).toBe("update");
    expect(getLeadAction({ action: "feedback" })).toBeNull();
    expect(getLeadAction(null)).toBeNull();
    expect(getLeadAction([])).toBeNull();
  });

  it("aceita uma atualização válida", () => {
    const result = validateLeadUpdateInput(stepTwo);
    expect(result).toEqual({
      ok: true,
      data: {
        submissionId: stepTwo.submissionId,
        nome: "Ney Moraes",
        origem: "ad-form",
        possuiFiliais: true,
        desejaEmitirNota: false,
      },
    });
  });

  it("aceita só uma das respostas", () => {
    const result = validateLeadUpdateInput({
      action: "update",
      submissionId: stepTwo.submissionId,
      nome: stepTwo.nome,
      possuiFiliais: true,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    const payload = buildLeadUpdateUpstreamPayload(result.data, "secret");
    expect(payload).toMatchObject({
      action: "update",
      submission_id: stepTwo.submissionId,
      possui_filiais: "Sim",
      secret: "secret",
    });
    expect(payload).not.toHaveProperty("emite_nf");
    expect(payload).not.toHaveProperty("nome");
    expect(buildLeadWhatsAppMessage(result.data)).toContain(
      "Minha empresa possui filiais.",
    );
  });

  it("exige pelo menos uma resposta", () => {
    const result = validateLeadUpdateInput({
      action: "update",
      submissionId: stepTwo.submissionId,
      nome: "Ney",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.form).toBeTruthy();
  });

  it("recusa submissionId inválido, campos extras e telefone", () => {
    expect(
      validateLeadUpdateInput({ ...stepTwo, submissionId: "abc" }).ok,
    ).toBe(false);
    expect(
      validateLeadUpdateInput({ ...stepTwo, whatsapp: "48988745520" }),
    ).toEqual({ ok: false, errors: { form: "Dados inválidos." } });
    expect(validateLeadUpdateInput({ ...stepTwo, action: "create" }).ok).toBe(
      false,
    );
  });

  it("recusa resposta que não é booleana", () => {
    const result = validateLeadUpdateInput({
      ...stepTwo,
      possuiFiliais: "sim",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.possuiFiliais).toBeTruthy();
  });
});

describe("feedback", () => {
  it("monta o payload da aba Feedback com a mesma proteção de planilha", () => {
    expect(
      buildFeedbackUpstreamPayload(
        {
          path: "/ajuda/emitir-nota",
          helpful: false,
          comment: "=HYPERLINK(1)",
          createdAt: "2026-12-17T12:00:00.000Z",
        },
        "secret",
      ),
    ).toEqual({
      action: "feedback",
      path: "/ajuda/emitir-nota",
      helpful: false,
      comment: "'=HYPERLINK(1)",
      createdAt: "2026-12-17T12:00:00.000Z",
      secret: "secret",
    });
  });
});
