/**
 * Backend One Gate Link
 * Sheet "Database" : A = Branch Office, B = Link  (baris 2 ke bawah)
 * Sheet "Form"     : A = Form (judul),  B = Link  (baris 2 ke bawah)
 */
const SHEET_ID = '1GZ5kA-NRMSSNBjIwxttHKfIbVb8Pp1-NRWtFxBhFfpE';
const DATABASE_SHEET = 'Database';
const FORM_SHEET = 'Form';
const FORM_GID = 1666233841;   // gid sheet Form (dipakai lebih dulu, nama sheet sebagai cadangan)

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    return out_({
      ok: true,
      items: read_(ss.getSheetByName(DATABASE_SHEET), DATABASE_SHEET),
      forms: read_(formSheet_(ss), FORM_SHEET)
    });
  } catch (err) {
    return out_({ ok: false, error: String(err.message || err) });
  }
}

function formSheet_(ss) {
  const byGid = ss.getSheets().filter(function (s) { return s.getSheetId() === FORM_GID; })[0];
  return byGid || ss.getSheetByName(FORM_SHEET);
}

// Membaca kolom A (nama) dan B (link) mulai baris 2
function read_(sh, label) {
  if (!sh) throw new Error('Sheet "' + label + '" tidak ditemukan');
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
