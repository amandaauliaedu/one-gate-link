import { CONFIG } from './config.js';

// Mengembalikan { items: [...branch office], forms: [...form] }
export async function getData() {
  if (!CONFIG.API_URL) throw new Error('API_URL belum diisi. Buka src/config.js lalu tempel URL Web App Apps Script.');
  let res;
  try { res = await fetch(`${CONFIG.API_URL}?t=${Date.now()}`); }
  catch { throw new Error('Tidak bisa terhubung ke Apps Script. Pastikan akses Web App = "Anyone" dan URL berakhiran /exec.'); }
  let j;
  try { j = await res.json(); }
  catch { throw new Error('Respon server tidak valid. Pastikan Web App di-deploy dengan akses "Anyone".'); }
  if (!j.ok) throw new Error(j.error || 'Terjadi kesalahan');
  return { items: j.items || [], forms: j.forms || [] };
}
