import './style.css';
import { getBranches } from './api.js';

const $ = s => document.querySelector(s);
const grid = $('#grid'), countEl = $('#count');
const CACHE_KEY = 'ogl-branches';
const safeUrl = u => (/^https?:\/\//i.test(u) ? u : '');
let data = [];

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

function render(list) {
  countEl.textContent = list.length + ' Branch Office';
  if (!list.length) return state('Branch office tidak ditemukan.');
  grid.innerHTML = '';
  list.forEach(it => {
    const a = document.createElement('a');
    a.className = 'card';
    a.href = safeUrl(it.url);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.innerHTML = `<div class="ico">${PIN}</div><div class="info"><div class="name"></div><div class="hint">Buka folder</div></div>${CHEV}`;
    const n = a.querySelector('.name');
    n.textContent = it.name; n.title = it.name;
    grid.appendChild(a);
  });
}

$('#q').addEventListener('input', e => {
  const k = e.target.value.trim().toLowerCase();
  render(data.filter(d => d.name.toLowerCase().includes(k)));
});

async function init() {
  // tampilkan cache dulu agar terasa cepat, lalu segarkan dari spreadsheet
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (Array.isArray(c) && c.length) { data = c; render(data); } else skeleton();
  } catch { skeleton(); }

  try {
    data = await getBranches();
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch {}
    const k = $('#q').value.trim().toLowerCase();
    render(k ? data.filter(d => d.name.toLowerCase().includes(k)) : data);
  } catch (err) {
    if (!data.length) state(err.message, true);
  }
}
init();
