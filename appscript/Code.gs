/**
 * Backend One Gate Link
 * Sheet "Database": kolom A = Branch Office, kolom B = Link (data mulai baris 2)
 */
const SHEET_ID = '1GZ5kA-NRMSSNBjIwxttHKfIbVb8Pp1-NRWtFxBhFfpE';
const SHEET_NAME = 'Database';

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  try {
    return out_({ ok: true, items: list_() });
  } catch (err) {
    return out_({ ok: false, error: String(err.message || err) });
  }
}

function list_() {
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  if (!sh) throw new Error('Sheet "' + SHEET_NAME + '" tidak ditemukan');
  const last = sh.getLastRow();
  if (last < 2) return [];

  const range = sh.getRange(2, 1, last - 1, 2);
  const values = range.getDisplayValues();
  const rich = range.getRichTextValues();
  const items = [];

  values.forEach(function (r, i) {
    const name = String(r[0]).trim();
    let url = String(r[1]).trim();
    if (!/^https?:\/\//i.test(url)) {           // jika sel berisi teks dengan hyperlink tertanam
      url = (rich[i][1] && rich[i][1].getLinkUrl()) || '';
    }
    if (name && url) items.push({ name: name, url: url });
  });
  return items;
}
