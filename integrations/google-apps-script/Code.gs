/**
 * Webhook de leads do MoneySystem.
 *
 * 1. Abra Extensões > Apps Script na planilha de leads.
 * 2. Substitua o código atual por este arquivo.
 * 3. Opcional: em Configurações do projeto > Propriedades do script, crie
 *    LEAD_WEBHOOK_SECRET com o mesmo valor usado na Vercel.
 * 4. Implante uma nova versão do Web App mantendo o acesso necessário
 *    (Implantar > Gerenciar implantações > Editar > Nova versão), para a URL
 *    continuar a mesma.
 *
 * Operações (campo `action` do JSON):
 * - "create" (ou ausente): passo 1 do formulário. Cria a linha do lead.
 *   Um `submission_id` repetido não cria outra linha.
 * - "update": passo 2 do formulário. Atualiza "possui filiais" e "emite NF"
 *   da linha com o mesmo `submission_id` e marca `atualizado_em`.
 * - "feedback": grava { createdAt, path, helpful, comment } na aba "Feedback"
 *   (criada automaticamente na primeira vez).
 *
 * Colunas da aba de leads (a primeira aba que não se chama "Feedback"):
 *  1-8  data, nome, whatsapp, whatsapp formatado, possui filiais, emite NF,
 *       fonte, user agent  ← contrato original, não mudar a ordem
 *  9    submission_id
 *  10-19 utm_source, utm_medium, utm_campaign, utm_content, utm_term, gclid,
 *       fbclid, msclkid, referrer, landing_url
 *  20   origem (ex.: ad-form, ad-oficinas-form)
 *  21   consentimento (versão do texto LGPD exibido)
 *  22   atualizado_em (preenchida pelo passo 2)
 */
var FEEDBACK_SHEET_NAME = "Feedback";
var FEEDBACK_HEADERS = ["createdAt", "path", "helpful", "comment"];
var LEAD_COLUMN = {
  POSSUI_FILIAIS: 5,
  EMITE_NF: 6,
  SUBMISSION_ID: 9,
  ATUALIZADO_EM: 22,
};
var LEAD_NEW_HEADERS = [
  "submission_id",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
  "msclkid",
  "referrer",
  "landing_url",
  "origem",
  "consentimento",
  "atualizado_em",
];

function doPost(e) {
  var lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var expectedSecret =
      PropertiesService.getScriptProperties().getProperty(
        "LEAD_WEBHOOK_SECRET"
      );

    if (expectedSecret && data.secret !== expectedSecret) {
      return jsonResponse_({ ok: false, error: "unauthorized" });
    }

    var action = data.action || "create";
    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

    if (action === "feedback") {
      return handleFeedback_(spreadsheet, data);
    }

    var sh = getLeadSheet_(spreadsheet);
    ensureLeadColumns_(sh);

    if (action === "update") {
      return handleLeadUpdate_(sh, data);
    }

    if (action === "create") {
      return handleLeadCreate_(sh, data);
    }

    return jsonResponse_({ ok: false, error: "unknown_action" });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: "request_failed",
    });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function handleLeadCreate_(sh, data) {
  var submissionId = cleanCell_(data.submission_id || "");

  // A nona coluna guarda o identificador único. Assim, uma tentativa repetida
  // depois de timeout não cria duas linhas para o mesmo lead.
  if (submissionId && findLeadRow_(sh, submissionId)) {
    return jsonResponse_({
      ok: true,
      duplicate: true,
      submission_id: submissionId,
    });
  }

  var attribution = data.attribution || {};
  ensureLeadHeaders_(sh);

  // As oito primeiras colunas preservam o contrato da planilha existente.
  sh.appendRow([
    new Date(),
    cleanCell_(data.nome || ""),
    cleanCell_(data.whatsapp || ""),
    cleanCell_(data.whatsapp_formatado || ""),
    cleanCell_(data.possui_filiais || ""),
    cleanCell_(data.emite_nf || ""),
    cleanCell_(data.fonte || ""),
    cleanCell_(data.user_agent || ""),
    submissionId,
    cleanCell_(attribution.utm_source || ""),
    cleanCell_(attribution.utm_medium || ""),
    cleanCell_(attribution.utm_campaign || ""),
    cleanCell_(attribution.utm_content || ""),
    cleanCell_(attribution.utm_term || ""),
    cleanCell_(attribution.gclid || ""),
    cleanCell_(attribution.fbclid || ""),
    cleanCell_(attribution.msclkid || ""),
    cleanCell_(attribution.referrer || ""),
    cleanCell_(attribution.landing_url || ""),
    cleanCell_(data.origem || ""),
    cleanCell_(data.consentimento || ""),
    "",
  ]);

  return jsonResponse_({
    ok: true,
    submission_id: submissionId,
  });
}

function handleLeadUpdate_(sh, data) {
  var submissionId = cleanCell_(data.submission_id || "");
  if (!submissionId) {
    return jsonResponse_({ ok: false, error: "missing_submission_id" });
  }

  var cell = findLeadRow_(sh, submissionId);
  if (!cell) {
    return jsonResponse_({
      ok: false,
      error: "not_found",
      submission_id: submissionId,
    });
  }

  var row = cell.getRow();
  if (data.possui_filiais !== undefined) {
    sh.getRange(row, LEAD_COLUMN.POSSUI_FILIAIS).setValue(
      cleanCell_(data.possui_filiais)
    );
  }
  if (data.emite_nf !== undefined) {
    sh.getRange(row, LEAD_COLUMN.EMITE_NF).setValue(cleanCell_(data.emite_nf));
  }
  ensureLeadHeaders_(sh);
  sh.getRange(row, LEAD_COLUMN.ATUALIZADO_EM).setValue(new Date());

  return jsonResponse_({
    ok: true,
    updated: true,
    submission_id: submissionId,
  });
}

function handleFeedback_(spreadsheet, data) {
  var sh = spreadsheet.getSheetByName(FEEDBACK_SHEET_NAME);
  if (!sh) {
    sh = spreadsheet.insertSheet(
      FEEDBACK_SHEET_NAME,
      spreadsheet.getNumSheets()
    );
    sh.appendRow(FEEDBACK_HEADERS);
  }

  var createdAt = new Date(data.createdAt);
  if (!data.createdAt || isNaN(createdAt.getTime())) {
    createdAt = new Date();
  }

  var helpful = "";
  if (data.helpful === true) helpful = "Sim";
  else if (data.helpful === false) helpful = "Não";
  else if (data.helpful !== undefined) helpful = cleanCell_(data.helpful);

  sh.appendRow([
    createdAt,
    cleanCell_(data.path || "").slice(0, 300),
    helpful,
    cleanCell_(data.comment || ""),
  ]);

  return jsonResponse_({ ok: true });
}

/** Aba de leads: a primeira que não é a de feedback (antes era sempre a 1ª). */
function getLeadSheet_(spreadsheet) {
  var sheets = spreadsheet.getSheets();
  for (var i = 0; i < sheets.length; i += 1) {
    if (sheets[i].getName() !== FEEDBACK_SHEET_NAME) {
      return sheets[i];
    }
  }
  return sheets[0];
}

/**
 * A planilha original termina na coluna H. Ler uma coluna que não existe dá
 * erro, então cria as que faltam até a última usada.
 */
function ensureLeadColumns_(sh) {
  var missing = LEAD_COLUMN.ATUALIZADO_EM - sh.getMaxColumns();
  if (missing > 0) {
    sh.insertColumnsAfter(sh.getMaxColumns(), missing);
  }
}

function findLeadRow_(sh, submissionId) {
  if (!submissionId || sh.getLastRow() < 1) return null;

  return sh
    .getRange(1, LEAD_COLUMN.SUBMISSION_ID, sh.getLastRow(), 1)
    .createTextFinder(submissionId)
    .matchEntireCell(true)
    .findNext();
}

/**
 * Se a primeira linha for de títulos (texto na coluna A), preenche os títulos
 * das colunas novas que ainda estiverem vazios. Não mexe em linhas de dados.
 */
function ensureLeadHeaders_(sh) {
  if (sh.getLastRow() < 1) return;

  var firstCell = sh.getRange(1, 1).getValue();
  if (typeof firstCell !== "string" || !firstCell) return;

  var range = sh.getRange(
    1,
    LEAD_COLUMN.SUBMISSION_ID,
    1,
    LEAD_NEW_HEADERS.length
  );
  var current = range.getValues()[0];
  var changed = false;

  for (var i = 0; i < LEAD_NEW_HEADERS.length; i += 1) {
    if (!current[i]) {
      current[i] = LEAD_NEW_HEADERS[i];
      changed = true;
    }
  }

  if (changed) {
    range.setValues([current]);
  }
}

function cleanCell_(value) {
  var text = String(value)
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1000);

  if (/^[=+\-@]/.test(text)) {
    return "'" + text;
  }

  return text;
}

function jsonResponse_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}
