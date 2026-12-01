import './style.css';
import { getData } from './api.js';

const $ = s => document.querySelector(s);
const grid = $('#grid'), formsEl = $('#forms'), countEl = $('#count');
const CACHE_KEY = 'ogl-data-v2';
const safeUrl = u => (/^https?:\/\//i.test(u) ? u : '');
let branches = [], forms = [];

const PIN = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
const CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';

function skeleton() {
  grid.innerHTML = '<div class="skeleton"></div>'.repeat(8);
  countEl.textContent = '';
}
function state(text, bad) {
  grid.innerHTML = '';
  const d = document.createElement('div');
  d.className = 'state' + (bad ? ' bad' : '');
  d.textContent = text;
  grid.appendChild(d);
}

function link(cls, html, item) {
  const a = document.createElement('a');
  a.className = cls;
  a.href = safeUrl(item.url);
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.innerHTML = html;
  const n = a.querySelector('.name');
  n.textContent = item.name; n.title = item.name;
  return a;
}

// Jumlah kotak per baris mengikuti jumlah link (maks 4 per baris)
function renderForms() {
  formsEl.innerHTML = '';
  formsEl.hidden = !forms.length;
  formsEl.style.setProperty('--cols', Math.min(forms.length, 4) || 1);
  forms.forEach(f => formsEl.appendChild(link('fbox', `<div class="name"></div>${CHEV}`, f)));
}

function renderBranches(list) {
  countEl.textContent = list.length + ' Branch Office';
  if (!list.length) return state('Branch office tidak ditemukan.');
  grid.innerHTML = '';
  list.forEach(it => grid.appendChild(
    link('card', `<div class="ico">${PIN}</div><div class="info"><div class="name"></div><div class="hint">Buka folder</div></div>${CHEV}`, it)
  ));
}

const filtered = () => {
  const k = $('#q').value.trim().toLowerCase();
  return k ? branches.filter(d => d.name.toLowerCase().includes(k)) : branches;
};
$('#q').addEventListener('input', () => renderBranches(filtered()));

async function init() {
  // tampilkan cache dulu agar terasa cepat, lalu segarkan dari spreadsheet
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (c && Array.isArray(c.items) && c.items.length) {
      branches = c.items; forms = c.forms || [];
      renderForms(); renderBranches(branches);
    } else skeleton();
  } catch { skeleton(); }

  try {
    const d = await getData();
    branches = d.items; forms = d.forms;
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(d)); } catch {}
    renderForms(); renderBranches(filtered());
  } catch (err) {
    if (!branches.length) state(err.message, true);
  }
}
init();
