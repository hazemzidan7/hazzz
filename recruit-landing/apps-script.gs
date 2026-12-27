// بيستقبل طلبات التقديم ويضيفها في الـ Google Sheet المربوط بالسكريبت.
const FIELDS = ["name","phone","email","city","role","education","portfolio",
                "experience","tools","hours","offline","why","agree"];
const HEADERS = ["التاريخ","الاسم","الواتساب","الإيميل","المحافظة","التخصص","المؤهل","الأعمال",
                 "الخبرة","الأدوات","الساعات","الحضور","ليه","موافق على الشراكة","الحالة"];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return reply({ ok: true });               // فخ للـ bots
  if (FIELDS.some(k => !String(p[k] || "").trim())) return reply({ ok: false });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName("Applications") || ss.insertSheet("Applications");
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.setRightToLeft(true);
    }
    sheet.appendRow([new Date()].concat(FIELDS.map(k => clean(p[k])), ["جديد"]));
  } finally {
    lock.releaseLock();
  }
  return reply({ ok: true });
}

// أي قيمة تبدأ برمز معادلة أو رقم تتخزن كنص
function clean(v) {
  const s = String(v).slice(0, 1500);
  return /^[=+\-@0-9]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
