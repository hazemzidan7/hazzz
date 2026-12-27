// Receives applications and appends them to the linked Google Sheet.
const FIELDS = ["name","phone","email","city","role","education","portfolio",
                "experience","tools","hours","offline","why","agree"];
const HEADERS = ["Date","Name","WhatsApp","Email","Governorate","Role","Education","Portfolio",
                 "Experience","Tools","Hours","On site","Why","Agreed","Status"];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return reply({ ok: true });               // bot trap
  if (FIELDS.some(k => !String(p[k] || "").trim())) return reply({ ok: false });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName("Applications") || ss.insertSheet("Applications");
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date()].concat(FIELDS.map(k => clean(p[k])), ["New"]));
  } finally {
    lock.releaseLock();
  }
  return reply({ ok: true });
}

// Store values that look like formulas or numbers as text
function clean(v) {
  const s = String(v).slice(0, 1500);
  return /^[=+\-@0-9]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
