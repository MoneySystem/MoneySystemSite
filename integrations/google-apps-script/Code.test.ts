import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

import { describe, expect, it } from "vitest";

/**
 * Roda o Code.gs de verdade numa VM com dublês mínimos de SpreadsheetApp,
 * LockService, PropertiesService e ContentService.
 */
const source = readFileSync(
  fileURLToPath(new URL("./Code.gs", import.meta.url)),
  "utf8",
);

type Cell = unknown;

class FakeSheet {
  rows: Cell[][] = [];

  constructor(
    private readonly name: string,
    private maxColumns = 26,
  ) {}

  getMaxColumns() {
    return this.maxColumns;
  }

  insertColumnsAfter(_after: number, howMany: number) {
    this.maxColumns += howMany;
  }

  getName() {
    return this.name;
  }

  getLastRow() {
    return this.rows.length;
  }

  appendRow(values: Cell[]) {
    this.rows.push([...values]);
  }

  private ensure(row: number, column: number) {
    while (this.rows.length < row) this.rows.push([]);
    const target = this.rows[row - 1];
    while (target.length < column) target.push("");
  }

  getRange(row: number, column: number, numRows = 1, numColumns = 1) {
    // Como no Google Planilhas: fora da grade dá erro.
    if (column + numColumns - 1 > this.maxColumns) {
      throw new Error("The coordinates of the range are outside the sheet.");
    }
    return {
      getValue: () => this.rows[row - 1]?.[column - 1] ?? "",
      setValue: (value: Cell) => {
        this.ensure(row, column);
        this.rows[row - 1][column - 1] = value;
      },
      getValues: () =>
        Array.from({ length: numRows }, (_, r) =>
          Array.from(
            { length: numColumns },
            (_, c) => this.rows[row - 1 + r]?.[column - 1 + c] ?? "",
          ),
        ),
      setValues: (values: Cell[][]) => {
        values.forEach((line, r) =>
          line.forEach((value, c) => {
            this.ensure(row + r, column + c);
            this.rows[row - 1 + r][column - 1 + c] = value;
          }),
        );
      },
      createTextFinder: (text: string) => ({
        matchEntireCell: () => ({
          findNext: () => {
            for (let r = 0; r < numRows; r += 1) {
              if (String(this.rows[row - 1 + r]?.[column - 1] ?? "") === text) {
                return { getRow: () => row + r };
              }
            }
            return null;
          },
        }),
      }),
    };
  }
}

function setup(options: { secret?: string; header?: boolean; columns?: number } = {}) {
  const leads = new FakeSheet("Leads", options.columns);
  if (options.header) {
    leads.appendRow(["Data", "Nome", "WhatsApp"]);
  }
  const sheets: FakeSheet[] = [leads];
  const spreadsheet = {
    getSheets: () => sheets,
    getNumSheets: () => sheets.length,
    getSheetByName: (name: string) =>
      sheets.find((sheet) => sheet.getName() === name) ?? null,
    insertSheet: (name: string, index: number) => {
      const sheet = new FakeSheet(name);
      sheets.splice(index, 0, sheet);
      return sheet;
    },
  };
  const context = vm.createContext({
    SpreadsheetApp: { getActiveSpreadsheet: () => spreadsheet },
    LockService: {
      getScriptLock: () => ({
        waitLock: () => undefined,
        hasLock: () => true,
        releaseLock: () => undefined,
      }),
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: () => options.secret ?? null,
      }),
    },
    ContentService: {
      MimeType: { JSON: "json" },
      createTextOutput: (text: string) => ({
        setMimeType: () => JSON.parse(text),
      }),
    },
  });
  vm.runInContext(source, context);

  const post = (body: Record<string, unknown>) =>
    (context.doPost as (event: unknown) => Record<string, unknown>)({
      postData: { contents: JSON.stringify(body) },
    });

  return { post, leads, sheets };
}

const submissionId = "0f3a7377-a54a-4f64-b938-2a4051136b34";
const createBody = {
  action: "create",
  nome: "Ney Moraes",
  whatsapp: "https://wa.me/5548988745520",
  whatsapp_formatado: "(48) 98874-5520",
  possui_filiais: "",
  emite_nf: "",
  fonte: "/ad | utm_source=meta",
  user_agent: "Vitest",
  submission_id: submissionId,
  origem: "ad-oficinas-form",
  consentimento: "ad-lgpd-2026-12",
  attribution: { utm_source: "meta", landing_url: "https://x/ad" },
};

describe("Code.gs", () => {
  it("cria a linha preservando as 8 primeiras colunas e acrescenta as novas", () => {
    const { post, leads } = setup();
    expect(post(createBody)).toEqual({ ok: true, submission_id: submissionId });

    const row = leads.rows[0];
    expect(row).toHaveLength(22);
    expect(row[0]).toBeTruthy();
    expect(row.slice(1, 8)).toEqual([
      "Ney Moraes",
      "https://wa.me/5548988745520",
      "(48) 98874-5520",
      "",
      "",
      "/ad | utm_source=meta",
      "Vitest",
    ]);
    expect(row[8]).toBe(submissionId);
    expect(row[9]).toBe("meta");
    expect(row[18]).toBe("https://x/ad");
    expect(row.slice(19)).toEqual(["ad-oficinas-form", "ad-lgpd-2026-12", ""]);
  });

  it("aceita o payload legado sem action", () => {
    const { post, leads } = setup();
    const { action: _action, ...legacy } = createBody;
    expect(_action).toBe("create");
    expect(
      post({ ...legacy, possui_filiais: "Sim", emite_nf: "Não" }).ok,
    ).toBe(true);
    expect(leads.rows[0].slice(4, 6)).toEqual(["Sim", "Não"]);
  });

  it("não duplica o mesmo submissionId", () => {
    const { post, leads } = setup();
    post(createBody);
    expect(post(createBody)).toMatchObject({ ok: true, duplicate: true });
    expect(leads.rows).toHaveLength(1);
  });

  it("atualiza filiais, nota e atualizado_em da mesma linha", () => {
    const { post, leads } = setup();
    post(createBody);

    expect(
      post({
        action: "update",
        submission_id: submissionId,
        possui_filiais: "Sim",
        emite_nf: "Não",
      }),
    ).toEqual({ ok: true, updated: true, submission_id: submissionId });

    expect(leads.rows).toHaveLength(1);
    expect(leads.rows[0][4]).toBe("Sim");
    expect(leads.rows[0][5]).toBe("Não");
    expect(leads.rows[0][1]).toBe("Ney Moraes");
    expect(leads.rows[0][21]).toBeTruthy();
  });

  it("atualiza só o campo enviado", () => {
    const { post, leads } = setup();
    post(createBody);
    post({ action: "update", submission_id: submissionId, emite_nf: "Sim" });
    expect(leads.rows[0].slice(4, 6)).toEqual(["", "Sim"]);
  });

  it("não cria linha ao atualizar um submissionId desconhecido", () => {
    const { post, leads } = setup();
    expect(
      post({ action: "update", submission_id: submissionId, emite_nf: "Sim" }),
    ).toMatchObject({ ok: false, error: "not_found" });
    expect(leads.rows).toHaveLength(0);
  });

  it("preenche os títulos das colunas novas quando há linha de títulos", () => {
    const { post, leads } = setup({ header: true });
    post(createBody);
    expect(leads.rows[0].slice(19, 22)).toEqual([
      "origem",
      "consentimento",
      "atualizado_em",
    ]);
    expect(leads.rows[1][8]).toBe(submissionId);
  });

  it("cria as colunas que faltam numa planilha que termina na H", () => {
    const { post, leads } = setup({ header: true, columns: 8 });
    expect(post(createBody).ok).toBe(true);
    expect(
      post({ action: "update", submission_id: submissionId, emite_nf: "Sim" })
        .updated,
    ).toBe(true);
    expect(leads.getMaxColumns()).toBe(22);
    expect(leads.rows).toHaveLength(2);
    expect(leads.rows[0][8]).toBe("submission_id");
  });

  it("grava feedback na aba Feedback, sem tocar nos leads", () => {
    const { post, leads, sheets } = setup();
    expect(
      post({
        action: "feedback",
        path: "/ajuda/emitir-nota",
        helpful: false,
        comment: "=faltou exemplo",
        createdAt: "2026-12-17T12:00:00.000Z",
      }),
    ).toEqual({ ok: true });

    expect(leads.rows).toHaveLength(0);
    const feedback = sheets.find((sheet) => sheet.getName() === "Feedback");
    expect(sheets.at(-1)).toBe(feedback);
    expect(feedback?.rows[0]).toEqual([
      "createdAt",
      "path",
      "helpful",
      "comment",
    ]);
    expect(feedback?.rows[1].slice(1)).toEqual([
      "/ajuda/emitir-nota",
      "Não",
      "'=faltou exemplo",
    ]);
    expect(new Date(feedback?.rows[1][0] as Date).toISOString()).toBe(
      "2026-12-17T12:00:00.000Z",
    );

    // Com a aba Feedback existindo, os leads continuam indo para a aba certa.
    post(createBody);
    expect(leads.rows).toHaveLength(1);
  });

  it("exige o segredo em todas as operações quando configurado", () => {
    const { post, leads, sheets } = setup({ secret: "s3cr3t" });
    expect(post(createBody)).toEqual({ ok: false, error: "unauthorized" });
    expect(post({ action: "feedback", helpful: true })).toEqual({
      ok: false,
      error: "unauthorized",
    });
    expect(post({ ...createBody, secret: "s3cr3t" }).ok).toBe(true);
    expect(leads.rows).toHaveLength(1);
    expect(sheets).toHaveLength(1);
  });

  it("recusa operação desconhecida", () => {
    const { post, leads } = setup();
    expect(post({ action: "delete", submission_id: submissionId })).toEqual({
      ok: false,
      error: "unknown_action",
    });
    expect(leads.rows).toHaveLength(0);
  });
});
