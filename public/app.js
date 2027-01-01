'use strict';
// Ayvo Team-Panel. Alle Inhalte von Nutzern werden nur als Text gesetzt (textContent), nie als HTML.

// Linien-Icons (24er Raster, basieren auf Lucide, ISC-Lizenz). Feste Werte, keine Nutzerdaten.
const ICONS = {
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M10.7 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2"/><path d="M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="m2 2 20 20"/>',
  copy: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
  expand: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/>',
  shrink: '<path d="m14 10 7-7"/><path d="M20 10h-6V4"/><path d="m3 21 7-7"/><path d="M4 14h6v6"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
  next: '<path d="m9 18 6-6-6-6"/>',
  hdd: '<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01"/><path d="M10 16h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  flask: '<path d="M10 2v7.53a2 2 0 0 1-.21.9L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.07-10.13a2 2 0 0 1-.21-.9V2"/><path d="M8.5 2h7M7 16h10"/>',
  bug: '<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3 3 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6zM12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  claim: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
  login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5M15 12H3"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  idcard: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M14 10h4M14 14h4"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  sort: '<path d="m18 15-6-6-6 6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
  external: '<path d="M15 3h6v6M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  send: '<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  clip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  dot: '<circle cx="12" cy="12" r="10"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  userplus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  plus: '<circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/>',
  add: '<path d="M12 5v14M5 12h14"/>',
  device: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  minus: '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>',
  at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
};
const STATUS = { open: 'Offen', claimed: 'In Bearbeitung', closed: 'Geschlossen' };
const FILTERS = [['open', 'Offen'], ['claimed', 'In Bearbeitung'], ['closed', 'Geschlossen'], ['all', 'Alle']];
const EMPTY = {
  open: ['Keine offenen Tickets', 'Alles erledigt. Neue Tickets erscheinen hier automatisch.'],
  claimed: ['Nichts in Bearbeitung', 'Übernommene Tickets erscheinen hier.'],
  closed: ['Noch keine geschlossenen Tickets', 'Der Verlauf geschlossener Tickets bleibt hier lesbar.'],
  all: ['Noch keine Tickets', 'Sobald jemand in #support ein Ticket eröffnet, erscheint es hier.'],
};
const S = { data: null, filter: 'open', query: '', selected: null, detail: null, timer: null, kind: 'ticket' }; // kind: ticket oder apply (Bereich Bewerbungen)

// ---------- DOM-Helfer ----------
const $ = (sel) => document.querySelector(sel);
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false && kid !== '') el.append(kid instanceof Node ? kid : String(kid));
  return el;
}
function icon(name, cls = 'icon') {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  return t.content.firstChild;
}
const avatar = (u, size = '') => (u.avatar
  ? h('img', { class: `avatar ${size}`, src: u.avatar, alt: '', loading: 'lazy' })
  : h('span', { class: `avatar avatar-fallback ${size}`, 'aria-hidden': 'true' }, (u.name || '?').slice(0, 1).toUpperCase()));
const chip = (status) => h('span', { class: `status status-${status}` }, STATUS[status]);

// Personen-Auswahl mit Profilbild und Suche statt <select>. people: [{ id, name, tag?, avatar? }], extra: Eintrag ganz oben (z.B. "Alle").
// Gibt den Knopf zurück; die Liste schwebt fest über allem, damit sie in Tabellen und Karten nicht abgeschnitten wird.
function personPicker({ people, onPick, label, content, cls = 'btn', title = label, extra = null, disabled = false }) {
  const btn = h('button', { class: `${cls} picker-btn`, type: 'button', title, 'aria-label': label, 'aria-haspopup': 'listbox', disabled: disabled || (!people.length && !extra) }, ...[].concat(content ?? label));
  btn.addEventListener('click', () => openPicker(btn, people, onPick, label, extra));
  return btn;
}
let PICKER = null;
function closePicker() { PICKER?.remove(); PICKER = null; }
function openPicker(anchor, people, onPick, label, extra) {
  if (PICKER) return closePicker();
  const search = h('input', { type: 'search', placeholder: 'Name suchen', 'aria-label': `${label}: Name suchen`, autocomplete: 'off' });
  const list = h('div', { class: 'picker-list', role: 'listbox', 'aria-label': label });
  let rows = [];
  let at = 0;
  const pick = (id) => { closePicker(); anchor.focus(); onPick(id); };
  const mark = () => rows.forEach((r, n) => { r.classList.toggle('active', n === at); if (n === at) r.scrollIntoView({ block: 'nearest' }); });
  const render = () => {
    const q = search.value.trim().toLowerCase();
    const all = people.filter((p) => !q || `${p.name} ${p.tag ?? ''}`.toLowerCase().includes(q));
    const items = [...(extra && !q ? [extra] : []), ...all.slice(0, 80)]; // viele Mitglieder: Rest über die Suche
    rows = items.map((p) => h('button', { class: 'picker-row', type: 'button', role: 'option', onclick: () => pick(p.id) },
      p.icon ? h('span', { class: 'avatar avatar-fallback' }, icon(p.icon)) : avatar(p), h('span', { class: 'picker-name' }, h('strong', {}, p.name), p.tag && h('span', { class: 'muted small' }, `@${p.tag}`))));
    at = 0;
    list.replaceChildren(...(rows.length ? rows : [h('p', { class: 'muted small picker-none' }, 'Niemand gefunden')]), ...(all.length > 80 ? [h('p', { class: 'muted small picker-none' }, `${all.length - 80} weitere: Namen tippen`)] : []));
    mark();
  };
  search.addEventListener('input', render);
  search.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : rows.length - 1)) % Math.max(rows.length, 1); mark(); }
    if (e.key === 'Enter' && rows[at]) { e.preventDefault(); rows[at].click(); }
    if (e.key === 'Escape') { closePicker(); anchor.focus(); }
  });
  PICKER = h('div', { class: 'picker-pop' }, search, list);
  document.body.append(PICKER);
  render();
  // Unter dem Knopf, sonst darüber; nie aus dem Fenster heraus
  const r = anchor.getBoundingClientRect();
  const w = PICKER.offsetWidth;
  const hgt = PICKER.offsetHeight;
  PICKER.style.left = `${Math.max(8, Math.min(r.left, innerWidth - w - 8))}px`;
  PICKER.style.top = `${r.bottom + 6 + hgt > innerHeight && r.top - hgt - 6 > 0 ? r.top - hgt - 6 : r.bottom + 6}px`;
  search.focus();
}
document.addEventListener('mousedown', (e) => { if (PICKER && !PICKER.contains(e.target) && !e.target.closest?.('.picker-btn')) closePicker(); });
addEventListener('resize', closePicker);
document.addEventListener('scroll', (e) => { if (PICKER && !PICKER.contains(e.target)) closePicker(); }, true);
// Beim ersten Laden steht "Wird geladen" im leeren Bereich; beim Aktualisieren bleibt die alte Liste stehen.
function loading(...sels) {
  for (const sel of sels) {
    const el = $(sel);
    if (el.children.length) continue;
    const box = h('div', { class: 'loading', role: 'status' }, h('span', { class: 'spinner', 'aria-hidden': 'true' }), 'Wird geladen …');
    el.replaceChildren(el.tagName === 'TBODY' ? h('tr', {}, h('td', { colspan: '99' }, box)) : el.tagName === 'UL' ? h('li', {}, box) : box);
  }
}
const empty = (ic, title, text) => h('div', { class: 'empty' }, h('div', { class: 'empty-icon' }, icon(ic)), h('strong', {}, title), h('p', {}, text));

// ---------- Zeit ----------
const rtf = new Intl.RelativeTimeFormat('de', { numeric: 'auto' });
function rel(ts) {
  if (!ts) return '–';
  const s = (ts - Date.now()) / 1000;
  for (const [unit, sec] of [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]]) {
    if (Math.abs(s) >= sec) return rtf.format(Math.round(s / sec), unit);
  }
  return 'gerade eben';
}
const abs = (ts) => new Date(ts).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' });
const time = (ts) => (ts ? h('time', { datetime: new Date(ts).toISOString(), title: abs(ts) }, rel(ts)) : h('span', {}, '–'));

// ---------- Server ----------
async function api(path, body) {
  const res = await fetch(path, body === undefined ? {} : {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  if (res.status === 401) { showLogin(); throw new Error('Bitte erneut anmelden.'); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Unbekannter Fehler');
  return data;
}
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 4500);
}

// ---------- Anmeldung ----------
function showLogin(err) {
  clearInterval(S.timer);
  clearInterval(S.live);
  $('#app').hidden = true;
  $('#login').hidden = false;
  const msg = {
    team: 'Dein Discord-Konto hat keine Team-Rolle auf dem Ayvo-Server.',
    login: 'Die Anmeldung hat nicht geklappt. Bitte versuche es erneut.',
  }[err];
  $('#login-error').textContent = msg ?? '';
  $('#login-error').hidden = !msg;
}

// drive.… und developers.… sind eigene Dashboards: nur der eine Bereich, ohne Seitenleiste
const SOLO = { drive: 'drive', developers: 'dev' }[location.hostname.split('.')[0]] ?? null;
const SOLO_NAME = { drive: 'Drive', dev: 'Developers' }[SOLO];

async function boot() {
  // In der Desktop-App (AYVO für Windows) hat das Fenster eigene Leisten: Kopf und Seitenleiste des Panels ausblenden
  if (/\bAyvoDesktop\//.test(navigator.userAgent)) document.documentElement.classList.add('desktop');
  if (SOLO) {
    document.body.classList.add('solo');
    document.title = `Ayvo ${SOLO_NAME}`;
    $('#login .eyebrow').textContent = SOLO_NAME;
    $('.brand-label').textContent = SOLO_NAME;
    VIEW_PATHS[SOLO] = '/';
  }
  document.querySelectorAll('[data-icon]').forEach((el) => el.replaceWith(icon(el.dataset.icon)));
  const err = new URLSearchParams(location.search).get('fehler');
  // Link aus #team-ticket-log (/#ticket=<id>): über den Discord-Login hinweg merken
  const linked = location.hash.match(/^#ticket=(\d{17,20})$/)?.[1];
  if (linked) sessionStorage.setItem('ayvo-ticket', linked);
  // Eigener Link je Ticket (/ticket/49): bleibt beim Neuladen offen, auch über den Discord-Login hinweg
  const ticketNum = location.pathname.match(/^\/ticket\/(\d{1,7})$/)?.[1];
  if (ticketNum) sessionStorage.setItem('ayvo-ticket-num', ticketNum);
  const caseNum = location.pathname.match(/^\/panel\/akten\/(\d{1,7})$/)?.[1];
  if (caseNum) { sessionStorage.setItem('ayvo-case', caseNum); sessionStorage.setItem('ayvo-view', 'cases'); }
  // Eigener Link je Reiter (/panel/team ...): über den Discord-Login hinweg merken, der kommt immer auf /panel zurück
  const fromPath = Object.keys(VIEW_PATHS).find((v) => VIEW_PATHS[v] === (location.pathname.replace(/\/$/, '') || '/'));
  if (fromPath && fromPath !== 'support') sessionStorage.setItem('ayvo-view', fromPath);
  history.replaceState(null, '', VIEW_PATHS[fromPath] ?? '/'); // altes /panel landet auf /
  let me;
  try { me = await api('/api/me'); } catch { return showLogin(err); }
  $('#login').hidden = true;
  $('#app').hidden = false;
  $('#me-avatar').src = me.avatar;
  $('#me-name').textContent = me.name;
  $('#me-role').textContent = me.role;
  EMOJIS = (me.emojis ?? []).sort((a, b) => (a.name === 'ayvo' ? -1 : b.name === 'ayvo' ? 1 : a.name.localeCompare(b.name)));
  HOME = me.canSupport ? 'support' : me.canApps || me.canApplyTickets ? 'apps' : me.canDev ? 'dev' : me.canDrive ? 'drive' : 'apps'; // Startbereich je nach Rechten
  if (SOLO) return bootSolo(me);
  SUBURL = { dev: me.devUrl, drive: me.driveUrl, mail: me.mailUrl }; // Mail ist immer eine eigene Seite (Subdomain oder /mail)
  for (const [v, u] of Object.entries(SUBURL)) if (u) $(`#views [data-view="${v}"]`).append(icon('external'));
  setupViews(me); // Seitenleiste immer, auch wenn nur Tickets freigegeben sind
  if (me.canTeam) setupTeam();
  if (me.canTeamData) setupData();
  if (me.canUpdates) setupUpdates();
  if (me.canDev) setupDev();
  setupAi();
  if (me.canGiveaway) setupGiveaways();
  if (me.canBeta) setupBeta();
  if (me.canMod) setupAutomod();
  if (me.canAccess) setupAccess();
  if (me.canMessages) setupMessages();
  if (me.canDrive) setupDrive();
  if (me.canStorage) $('#st-search').addEventListener('input', renderStorage);
  if (me.canLegal) setupLegal();
  if (me.canVault) setupVault();
  if (me.canApp) setupApp();
  APPS_ONLINE = me.canApps;
  const start = sessionStorage.getItem('ayvo-view');
  sessionStorage.removeItem('ayvo-view');
  TICKETS = me.canSupport || me.canApplyTickets;
  if (start || !me.canSupport) showView(start ?? HOME, 'replace'); // ohne Support startet der Bereich Bewerbungen
  addEventListener('popstate', () => { const ck = location.pathname.match(/^\/panel\/akten\/(\d{1,7})$/)?.[1]; if (ck && K.data) { if ($('#view-cases').hidden) showView('cases', 'none'); return selectCase(ck, false); } if (location.pathname === VIEW_PATHS.cases && K.sel) selectCase(null, false); if (openTicketPath()) return; if (S.selected) deselect(); showView(Object.keys(VIEW_PATHS).find((v) => VIEW_PATHS[v] === location.pathname) ?? 'support', 'none'); });
  $('#logout').addEventListener('click', async () => {
    await fetch('/auth/logout', { method: 'POST', headers: { 'Content-Type': 'application/json' } });
    showLogin();
  });
  if (!TICKETS) return; // nur Online-Bewerbungen: keine Ticket-Ansicht
  $('#search').addEventListener('input', (e) => { S.query = e.target.value.trim().toLowerCase(); renderList(); });
  $('#tabs').append(...FILTERS.map(([key, label]) => h('button', {
    class: 'tab', role: 'tab', type: 'button', 'data-filter': key, 'aria-selected': String(S.filter === key),
    onclick: () => { S.filter = key; renderList(); },
  }, label, h('span', { class: 'tab-count' }, '0'))));
  renderDetailEmpty();
  await refresh();
  const open = sessionStorage.getItem('ayvo-ticket');
  const num = sessionStorage.getItem('ayvo-ticket-num');
  sessionStorage.removeItem('ayvo-ticket');
  sessionStorage.removeItem('ayvo-ticket-num');
  const first = S.data?.tickets.find((t) => (open && t.id === open) || (num && Number(t.num) === Number(num)));
  if (first) openTicket(first);
  else if (num) toast(`Ticket #${num} gibt es nicht oder du darfst es nicht sehen.`);
  S.timer = setInterval(() => { if (!document.hidden) refresh(); }, 10_000);
  // Offenes Ticket öfter abgleichen, damit der Chat sich wie in Discord anfühlt
  S.live = setInterval(() => { if (!document.hidden && S.selected) loadDetail(S.selected); }, 4_000);
}

// ---------- Übersicht ----------
async function refresh() {
  try {
    S.data = await api('/api/overview');
  } catch (e) {
    return toast(e.message);
  }
  const { stats, voice } = S.data;
  $('#stat-open').textContent = stats.open;
  $('#stat-claimed').textContent = stats.claimed;
  $('#stat-closed').textContent = stats.closedToday;
  $('#stat-total').textContent = stats.total;
  renderVoice(voice);
  renderList();
  if (S.selected) loadDetail(S.selected);
}

function renderVoice(voice) {
  $('#voice-count').textContent = voice.waiting.length;
  const box = $('#voice-list');
  box.replaceChildren();
  for (const w of voice.waiting) {
    const r = rel(w.since);
    box.append(h('div', { class: 'caller' }, avatar(w), h('span', { class: 'caller-name' }, w.name),
      h('span', { class: 'muted' }, w.since && r.startsWith('vor ') ? `wartet seit ${r.slice(4)}` : 'gerade gekommen')));
  }
  for (const room of voice.rooms) {
    box.append(h('div', { class: 'room', title: room.members.join(', ') }, icon('mic'), room.name));
  }
  if (!box.childElementCount) box.append(h('p', { class: 'muted small' }, 'Niemand im Warteraum. Angenommene Gespräche erscheinen hier als Raum.'));
}

function renderList() {
  const all = (S.data?.tickets ?? []).filter((t) => t.kind === S.kind);
  const count = (f) => (f === 'all' ? all.length : all.filter((t) => t.status === f).length);
  for (const tab of $('#tabs').children) {
    tab.setAttribute('aria-selected', String(tab.dataset.filter === S.filter));
    tab.lastChild.textContent = count(tab.dataset.filter);
  }
  const list = all.filter((t) => (S.filter === 'all' || t.status === S.filter)
    && (!S.query || [`#${t.num}`, t.subject, t.user.name, t.user.tag, t.type].join(' ').toLowerCase().includes(S.query)));
  const ul = $('#tickets');
  if (!list.length) {
    const [title, text] = S.query ? ['Keine Treffer', 'Für diese Suche gibt es nichts.'] : S.kind === 'apply' ? ['Keine Bewerbungs-Tickets', 'Hier erscheinen Tickets aus Bewerbungen, getrennt vom Support.'] : EMPTY[S.filter];
    return ul.replaceChildren(h('li', {}, empty('ticket', title, text)));
  }
  ul.replaceChildren(...list.map((t) => h('li', {}, h('button', {
    class: 'ticket', type: 'button', 'aria-current': String(t.id === S.selected), onclick: () => select(t.id),
  },
  avatar(t.user),
  h('span', { class: 't-main' },
    h('span', { class: 't-top' }, h('span', { class: 't-num' }, `#${t.num}`), h('span', {}, t.type)),
    h('span', { class: 't-subject' }, t.subject || 'Ohne Betreff'),
    h('span', { class: 't-user' }, t.user.name)),
  h('span', { class: 't-side' }, chip(t.status), time(t.createdAt))))));
}

// ---------- Ticket-Detail ----------
// Ticket öffnen, auch von außen (Link, Neuladen): passenden Bereich zeigen, dann auswählen
function openTicket(t) {
  showView(t.kind === 'apply' ? 'apps' : 'support', 'none');
  select(t.id);
}
// Zurück/Vor im Browser auf einen Ticket-Link
function openTicketPath() {
  const num = location.pathname.match(/^\/ticket\/(\d{1,7})$/)?.[1];
  const t = num && S.data?.tickets.find((x) => Number(x.num) === Number(num));
  if (t) openTicket(t);
  return !!t;
}
function select(id) {
  S.selected = id;
  // Eigene Adresse je Ticket, damit Neuladen und Teilen das Ticket wieder öffnen
  const t = S.data?.tickets.find((x) => x.id === id);
  if (t && location.pathname !== `/ticket/${Number(t.num)}`) history.pushState(null, '', `/ticket/${Number(t.num)}`);
  S.detail = null;
  $('#workspace').classList.add('has-selection');
  renderList();
  $('#detail').replaceChildren(h('div', { class: 'd-body' }, ...[60, 90, 75, 40].map(() => h('div', { class: 'skeleton' }))));
  loadDetail(id);
  if (matchMedia('(max-width: 900px)').matches) $('#workspace').scrollIntoView({ block: 'start' });
}
// Groß: das offene Ticket füllt das ganze Fenster (Liste und Seitenleiste ausgeblendet), Escape macht es wieder klein
function setBig(on) {
  $('#workspace').classList.toggle('big', on);
  document.querySelectorAll('.big-toggle').forEach((b) => b.replaceWith(bigButton()));
}
function bigButton() {
  const on = $('#workspace').classList.contains('big');
  const label = on ? 'Wieder klein' : 'Groß anzeigen';
  return h('button', { class: 'btn btn-icon big-toggle', type: 'button', title: `${label} (Escape: klein)`, 'aria-label': label, 'aria-pressed': String(on), onclick: () => setBig(!on) }, icon(on ? 'shrink' : 'expand'));
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#workspace')?.classList.contains('big') && !document.querySelector('dialog[open], .emoji-pop:not([hidden])')) setBig(false);
});

function deselect() {
  setBig(false);
  S.selected = null;
  const back = VIEW_PATHS[S.kind === 'apply' ? 'apps' : 'support'];
  if (location.pathname.startsWith('/ticket/')) history.replaceState(null, '', back);
  S.detail = null;
  $('#workspace').classList.remove('has-selection');
  renderList();
  renderDetailEmpty();
}
function renderDetailEmpty() {
  $('#detail').replaceChildren(empty('ticket', 'Kein Ticket ausgewählt', 'Wähle links ein Ticket, um den Verlauf zu lesen und zu antworten.'));
}

async function loadDetail(id) {
  let d;
  try { d = await api(`/api/tickets/${id}`); } catch (e) { return toast(e.message); }
  if (S.selected !== id) return; // inzwischen anderes Ticket gewählt
  const full = !S.detail || S.detail.status !== d.status || S.detail.claimedByName !== d.claimedByName || S.detail.bot !== d.bot || S.detail.writeHint !== d.writeHint;
  S.detail = d;
  if (full) renderDetail(d);
  renderMessages(d, full);
}

function renderDetail(d) {
  $('#detail').replaceChildren(
    h('header', { class: 'd-head' },
      h('button', { class: 'icon-btn back', type: 'button', 'aria-label': 'Zurück zur Liste', onclick: deselect }, icon('back')),
      h('div', { class: 'd-title' },
        h('div', { class: 'd-kicker' }, `Ticket #${d.num}`, h('span', { class: 'sep' }), d.type),
        h('h2', {}, d.subject || 'Ohne Betreff'),
        h('div', { class: 'd-meta' },
          avatar(d.user, 'xs'), h('span', {}, d.user.name), d.user.tag && h('span', { class: 'muted' }, `@${d.user.tag}`),
          h('span', { class: 'dot-sep' }), h('span', { class: 'muted' }, 'eröffnet'), time(d.createdAt),
          h('span', { class: 'dot-sep' }), chip(d.status),
          d.bot && h('span', { class: 'muted' }, 'Der KI-Assistent antwortet'),
          d.claimedByName && h('span', { class: 'muted' }, `Bearbeiter: ${d.claimedByName}`))),
      h('div', { class: 'd-actions' },
        d.status === 'open' && h('button', { class: 'btn', type: 'button', onclick: (e) => act(d.id, 'claim', e.currentTarget) }, icon('claim'), 'Übernehmen'),
        d.status === 'claimed' && h('button', { class: 'btn', type: 'button', onclick: (e) => act(d.id, 'unclaim', e.currentTarget) }, icon('back'), 'Freigeben'),
        d.status !== 'closed' && assignSelect(d),
        d.status !== 'closed' && h('button', { class: 'btn', type: 'button', title: 'Schließen anfragen: die Person im Ticket fragen, ob ihr Anliegen erledigt ist (wie /close fragen:True)', 'aria-label': 'Schließen anfragen', onclick: (e) => act(d.id, 'close-request', e.currentTarget) }, icon('check'), 'Erledigt?'),
        d.status !== 'closed' && closeButton(d.id),
        // Nebensachen nur als Symbol: so passt alles neben den Titel und der Verlauf bekommt mehr Höhe
        bigButton(),
        h('a', { class: 'btn btn-icon', href: `/transkript/${d.id}`, target: '_blank', rel: 'noopener', title: 'Transkript ansehen', 'aria-label': 'Transkript ansehen' }, icon('layers')),
        h('a', { class: 'btn btn-icon', href: `/transkript/${d.id}?download`, download: '', title: 'Transkript herunterladen', 'aria-label': 'Transkript herunterladen' }, icon('download')),
        d.url && h('a', { class: 'btn btn-icon', href: d.url, target: '_blank', rel: 'noopener noreferrer', title: 'In Discord öffnen', 'aria-label': 'In Discord öffnen' }, icon('external')))),
    ...[applicationBox(d.application)].filter(Boolean), // replaceChildren schreibt null sonst als Text
    h('div', { class: 'd-body', id: 'messages' }),
    d.status === 'closed'
      ? h('div', { class: 'd-closed' }, icon('lock'), `Geschlossen ${rel(d.closedAt)} von ${d.closedByName ?? 'Unbekannt'}. Der Verlauf bleibt lesbar.`)
      : d.writeHint ? h('div', { class: 'd-closed' }, icon('lock'), d.writeHint) : composer(d.id, d.people),
  );
}

// Bewerbungs-Ticket: die Bewerbung als schmale Leiste über dem Verlauf, per Klick aufklappbar (Zustand bleibt gemerkt)
const appOpen = (num) => localStorage.getItem('ayvo-app-open') === String(num);
function applicationBox(a) {
  if (!a) return null;
  const facts = [['Name', a.name], ['Alter', `${a.age} Jahre`], ['Position', a.position], ['Verfügbarkeit', a.hours],
    ...(a.github ? [['GitHub', a.github], ['Vibe Coding', a.vibe], ['Testaufgabe', a.task?.url ?? 'noch nicht abgegeben']] : [])];
  const box = h('details', { class: 'd-app', open: appOpen(a.num) },
    h('summary', {}, icon('layers'), h('strong', {}, `Bewerbung #${a.num}`),
      h('span', { class: 'muted' }, [a.position, `${a.age} Jahre`, a.status].join(' · ')),
      h('span', { class: 'd-app-toggle' }, h('span', { class: 'closed-only' }, 'Anzeigen'), h('span', { class: 'open-only' }, 'Ausblenden'), icon('chevron'))),
    h('dl', {}, facts.map(([k, v]) => h('div', {}, h('dt', {}, k),
      h('dd', {}, /^https:\/\/github\.com\//.test(v) ? h('a', { href: v, target: '_blank', rel: 'noopener noreferrer' }, v) : String(v))))),
    [['Vorgeschichte', a.vorgeschichte], ['Über mich', a.about], ['Erfahrung', a.experience], ['Motivation', a.motivation], ['Anmerkung zur Testaufgabe', a.task?.note]].filter(([, t]) => t)
      .map(([k, t]) => h('section', {}, h('h3', {}, k), h('p', {}, t))),
    h('div', { class: 'd-app-actions' },
      h('a', { class: 'btn', href: `/bewerbung/${a.num}`, target: '_blank', rel: 'noopener' }, icon('external'), 'Online ansehen'),
      h('a', { class: 'btn', href: `/bewerbung/${a.num}?pdf` }, icon('download'), 'PDF')));
  box.addEventListener('toggle', () => (box.open ? localStorage.setItem('ayvo-app-open', a.num) : localStorage.removeItem('ayvo-app-open')));
  return box;
}

function renderMessages(d, force) {
  const box = $('#messages');
  if (!box) return;
  const sig = `${d.messages.length}:${d.messages.at(-1)?.id}`;
  if (!force && box.dataset.sig === sig) return;
  const atBottom = force || box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  box.dataset.sig = sig;
  box.replaceChildren(...(d.messages.length
    ? d.messages.map(message)
    : [h('article', { class: 'msg msg-system' }, avatar(d.user, 'sm'), h('div', { class: 'msg-body' },
      h('div', { class: 'msg-head' }, h('strong', {}, 'Anliegen')), h('div', { class: 'msg-text md' }, d.details ? markdown(d.details) : 'Kein Verlauf verfügbar.')))]));
  if (atBottom) box.scrollTop = box.scrollHeight;
}

// Eigene Discord-Emojis (<:name:id>, animiert <a:name:id>) als Bild vom Discord-CDN
// ---------- Eigene Emojis: Auswahl fügt :name: ein, der Bot macht beim Senden das Emoji daraus ----------
let EMOJIS = [];
const emojiUrl = (id) => `https://cdn.discordapp.com/emojis/${id}.webp?size=48`;
const withTags = (text) => text.replace(/(?<!<):(ayvo(?:_[a-z]+)?):/g, (m, n) => {
  const e = EMOJIS.find((x) => x.name === n);
  return e ? `<:${n}:${e.id}>` : m;
});
function insertText(ta, text) {
  const { selectionStart: a, selectionEnd: b, value } = ta;
  ta.value = value.slice(0, a) + text + value.slice(b);
  ta.selectionStart = ta.selectionEnd = a + text.length;
  ta.focus();
  ta.dispatchEvent(new Event('input', { bubbles: true }));
}
/** Knopf mit Emoji-Raster. target(): das Textfeld, in das eingefügt wird. */
function emojiPicker(target) {
  if (!EMOJIS.length) return null;
  const pop = h('div', { class: 'emoji-pop', role: 'group', 'aria-label': 'Emojis', hidden: true }, EMOJIS.map((e) => h('button', {
    type: 'button', class: 'emoji-pick', title: `:${e.name}:`, 'aria-label': e.name.replace(/^ayvo_?/, '') || 'ayvo',
    onclick: () => { insertText(target(), `:${e.name}:`); toggle(false); },
  }, h('img', { src: emojiUrl(e.id), alt: '', loading: 'lazy' }))));
  const btn = h('button', { type: 'button', class: 'btn btn-icon', title: 'Emoji einfügen', 'aria-label': 'Emoji einfügen', 'aria-expanded': 'false',
    onclick: () => toggle(pop.hidden) }, icon('smile'));
  const toggle = (open) => { pop.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
  return h('div', { class: 'emoji-wrap' }, btn, pop);
}
// Offene Auswahl schließen: Klick daneben oder Escape
document.addEventListener('click', (e) => document.querySelectorAll('.emoji-wrap').forEach((w) => {
  if (!w.contains(e.target)) { w.lastChild.hidden = true; w.firstChild.setAttribute('aria-expanded', 'false'); }
}));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelectorAll('.emoji-pop').forEach((p) => { p.hidden = true; });
});

// Eigene Emojis als Bild, Links (http/https, auch Discords <https://...>) anklickbar; Satzzeichen am Ende gehören nicht zum Link
function emojify(text) {
  const out = [];
  let last = 0;
  for (const x of text.matchAll(/<(a?):(\w+):(\d+)>|<?(https?:\/\/[^\s<>]+[^\s<>.,;:!?)\]'"])>?/g)) {
    out.push(text.slice(last, x.index), x[4]
      ? h('a', { class: 'msg-link', href: x[4], target: '_blank', rel: 'noopener noreferrer' }, x[4])
      : h('img', { class: 'emoji', src: `https://cdn.discordapp.com/emojis/${x[3]}.${x[1] ? 'gif' : 'webp'}?size=48`, alt: `:${x[2]}:`, title: `:${x[2]}:` }));
    last = x.index + x[0].length;
  }
  out.push(text.slice(last));
  return out;
}

// ---------- Discord-Markdown im Verlauf: baut sichere Elemente (kein innerHTML) ----------
// Blöcke: ```Code```, > Zitat, # Überschrift, - Liste, -# Kleintext. Im Text: `code`, **fett**, __unterstrichen__, *kursiv*, _kursiv_, ~~durch~~, ||Spoiler||, Links, Emojis.
const MD_INLINE = /`([^`\n]+)`|\*\*(.+?)\*\*|__(.+?)__|~~(.+?)~~|\|\|(.+?)\|\||\*([^*\s](?:[^*]*?[^*\s])?)\*|(?<![\w])_([^_\s](?:[^_]*?[^_\s])?)_(?![\w])/s;
function mdInline(text) {
  const out = [];
  let rest = text;
  for (let m = rest.match(MD_INLINE); m; m = rest.match(MD_INLINE)) {
    out.push(...emojify(rest.slice(0, m.index)));
    if (m[1] != null) out.push(h('code', {}, m[1]));
    else if (m[2] != null) out.push(h('strong', {}, mdInline(m[2])));
    else if (m[3] != null) out.push(h('u', {}, mdInline(m[3])));
    else if (m[4] != null) out.push(h('s', {}, mdInline(m[4])));
    else if (m[5] != null) {
      const sp = h('span', { class: 'md-spoiler', tabindex: '0', title: 'Spoiler: klicken zum Anzeigen' }, mdInline(m[5]));
      sp.addEventListener('click', () => sp.classList.add('shown'));
      out.push(sp);
    } else out.push(h('em', {}, mdInline(m[6] ?? m[7])));
    rest = rest.slice(m.index + m[0].length);
  }
  out.push(...emojify(rest));
  return out;
}
function markdown(text) {
  const out = [];
  // Codeblöcke zuerst, ihr Inhalt bleibt unverändert
  const parts = text.split(/```(?:([\w+-]{1,20})\n)?([\s\S]*?)```/);
  for (let n = 0; n < parts.length; n += 3) {
    if (parts[n]) out.push(...mdBlocks(parts[n]));
    if (n + 2 < parts.length) out.push(h('pre', { class: 'md-code' }, h('code', {}, parts[n + 2].replace(/^\n|\n$/g, ''))));
  }
  return out;
}
function mdBlocks(text) {
  const out = [];
  let para = [];
  let list = null;
  let quote = [];
  const flush = () => {
    if (para.length) out.push(h('p', {}, mdInline(para.join('\n'))));
    if (quote.length) out.push(h('blockquote', { class: 'md-quote' }, mdInline(quote.join('\n'))));
    if (list) out.push(list);
    para = []; quote = []; list = null;
  };
  for (const line of text.replace(/^\n+|\n+$/g, '').split('\n')) {
    let m;
    if ((m = line.match(/^(#{1,3}) (.+)/))) { flush(); out.push(h(`h${m[1].length + 3}`, { class: 'md-h' }, mdInline(m[2]))); }
    else if ((m = line.match(/^-# (.+)/))) { flush(); out.push(h('p', { class: 'md-sub' }, mdInline(m[1]))); }
    else if ((m = line.match(/^>>> ?([\s\S]*)/))) { flush(); quote.push(m[1]); }
    else if ((m = line.match(/^> ?(.*)/))) { if (para.length || list) flush(); quote.push(m[1]); }
    else if ((m = line.match(/^\s*(?:[-*]|(\d+)\.) (.+)/))) {
      if (para.length || quote.length) flush();
      list ??= h(m[1] ? 'ol' : 'ul', { class: 'md-list' });
      list.append(h('li', {}, mdInline(m[2])));
    } else { if (quote.length || list) flush(); para.push(line); }
  }
  flush();
  return out;
}

function message(m) {
  let name = m.author.name;
  let text = m.text;
  // Antworten aus dem Panel postet der Bot als "Name · Ayvo Support" (Beta-Gespräche: "Ayvo Beta-Team")
  const staff = m.author.bot && text.match(/^(.+) · Ayvo (?:Support|Beta-Team)\n/);
  if (staff) { name = staff[1]; text = text.slice(staff[0].length); }
  const files = m.attachments.filter((a) => a.url.startsWith('https://'));
  return h('article', { class: `msg${m.author.bot && !staff ? ' msg-system' : ''}` },
    avatar(m.author, 'sm'),
    h('div', { class: 'msg-body' },
      h('div', { class: 'msg-head' }, h('strong', {}, name),
        m.author.bot && h('span', { class: `badge${staff ? ' badge-team' : ''}` }, staff ? 'Team' : 'Bot'), time(m.at)),
      text && h('div', { class: 'msg-text md' }, markdown(text)),
      !text && !m.author.bot && !files.length && h('p', { class: 'msg-text muted' },
        'Text nicht lesbar: Im Discord Developer Portal unter Bot den „Message Content Intent“ einschalten.'),
      files.length > 0 && h('div', { class: 'files' }, files.map((a) => (a.image
        ? h('a', { class: 'file-img', href: a.url, target: '_blank', rel: 'noopener noreferrer' }, h('img', { src: a.url, alt: a.name, loading: 'lazy' }))
        : h('a', { class: 'file', href: a.url, target: '_blank', rel: 'noopener noreferrer' }, icon('clip'), a.name))))));
}

/** Knopf mit Personenliste: fügt @Name ein, beim Senden wird daraus eine echte Erwähnung. */
function mentionPicker(target, people) {
  if (!people?.length) return null;
  const pick = (p) => h('button', { type: 'button', class: 'mention-pick', onclick: () => { insertText(target(), `@${p.name} `); toggle(false); } }, p.name);
  const inT = people.filter((p) => p.inTicket);
  const rest = people.filter((p) => !p.inTicket);
  const pop = h('div', { class: 'emoji-pop mention-pop', role: 'group', 'aria-label': 'Person markieren', hidden: true },
    ...(inT.length ? [h('p', { class: 'mention-head' }, 'Im Ticket'), ...inT.map(pick)] : []),
    ...(rest.length ? [h('p', { class: 'mention-head' }, 'Team'), ...rest.map(pick)] : []));
  const btn = h('button', { type: 'button', class: 'btn btn-icon', title: 'Person markieren', 'aria-label': 'Person markieren', 'aria-expanded': 'false',
    onclick: () => toggle(pop.hidden) }, icon('at'));
  const toggle = (open) => { pop.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
  return h('div', { class: 'emoji-wrap' }, btn, pop);
}
/** @Name -> <@id>, längste Namen zuerst (damit "@Max Muster" nicht als "@Max" endet). */
// @Anzeigename und @benutzername werden zu <@id>, längere Namen zuerst ("Max Muster" vor "Max")
const withMentions = (text, people = []) => people.flatMap((p) => [p.name, p.tag].filter(Boolean).map((name) => ({ id: p.id, name }))).sort((a, b) => b.name.length - a.name.length)
  .reduce((s, p) => s.replace(new RegExp(`(^|[^\\w<])@${p.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\w)`, 'g'), `$1<@${p.id}>`), text);

function composer(id, people) {
  const ta = h('textarea', { rows: '1', maxlength: '1800', placeholder: 'Antwort an den Nutzer schreiben …', 'aria-label': 'Antwort' });
  const btn = h('button', { class: 'btn btn-primary', type: 'submit' }, icon('send'), 'Senden');
  const grow = () => { ta.style.height = 'auto'; ta.style.height = `${Math.min(ta.scrollHeight, 140)}px`; }; // langer Text scrollt im Feld, der Verlauf bleibt sichtbar
  ta.addEventListener('input', grow);
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); form.requestSubmit(); }
  });
  const form = h('form', {
    class: 'composer',
    onsubmit: async (e) => {
      e.preventDefault();
      const text = ta.value.trim();
      if (!text) return;
      btn.disabled = true;
      try {
        await api(`/api/tickets/${id}/reply`, { text: withMentions(text, people) });
        ta.value = '';
        grow();
        await loadDetail(id);
      } catch (err) {
        toast(err.message);
      } finally {
        btn.disabled = false;
        ta.focus();
      }
    },
  }, h('div', { class: 'composer-box' }, ta, mentionPicker(() => ta, people), emojiPicker(() => ta), btn),
  h('p', { class: 'hint' }, 'Strg + Enter zum Senden. Der Bot postet die Antwort mit deinem Namen im Ticket-Thread.'));
  return form;
}

function closeButton(id) {
  const label = h('span', {}, 'Schließen');
  const b = h('button', { class: 'btn btn-danger', type: 'button' }, icon('lock'), label);
  let armed;
  b.addEventListener('click', () => {
    if (!armed) { // zweiter Klick bestätigt
      label.textContent = 'Wirklich schließen?';
      armed = setTimeout(() => { armed = null; label.textContent = 'Schließen'; }, 4000);
      return;
    }
    clearTimeout(armed);
    act(id, 'close', b);
  });
  return b;
}

// Zuweisen: nur an Teammitglieder, die in den letzten 30 Minuten geschrieben haben (liefert der Server mit)
function assignSelect(d) {
  const people = (d.active ?? []).filter((p) => p.name !== d.claimedByName);
  const btn = personPicker({ people, label: 'Ticket zuweisen', content: [icon('users'), people.length ? 'Zuweisen' : 'Niemand aktiv'],
    title: people.length ? 'An jemanden geben, der in den letzten 30 Minuten geschrieben hat' : 'Gerade hat niemand aus dem Team in den letzten 30 Minuten geschrieben',
    onPick: async (userId) => {
      btn.disabled = true;
      try {
        await api(`/api/tickets/${d.id}/assign`, { userId });
        toast('Ticket zugewiesen.');
        await refresh();
      } catch (e) {
        toast(e.message);
        btn.disabled = false;
      }
    } });
  return btn;
}

async function act(id, action, button) {
  button.disabled = true;
  try {
    await api(`/api/tickets/${id}/${action}`, {});
    toast({ claim: 'Ticket übernommen.', unclaim: 'Ticket freigegeben.', close: 'Ticket geschlossen.', 'close-request': 'Frage gesendet: Die Person kann im Ticket mit Ja oder Nein antworten.' }[action]);
    await refresh();
  } catch (e) {
    toast(e.message);
    button.disabled = false;
  }
}

// ---------- Team-Verwaltung (Founder, Discord Manager, Management, Team-Leitungen) ----------
const T = { data: null, query: '', role: '', closed: new Set(), pick: null, awayPick: null };
const role = (k) => T.data.roles.find((r) => r.key === k);
const label = (p) => `${p.name} (@${p.tag})`;
const tint = (el, r) => { el.style.setProperty('--c1', r.color); el.style.setProperty('--c2', r.color2 ?? r.color); return el; };

function bootSolo(me) {
  const ok = SOLO === 'drive' ? me.canDrive : me.canDev;
  setupViews(me);
  $('#logout').addEventListener('click', async () => {
    await fetch('/auth/logout', { method: 'POST', headers: { 'Content-Type': 'application/json' } });
    showLogin();
  });
  // Zurück ins Team-Panel: team.<gleiche Domain>
  $('.me').prepend(h('a', { class: 'btn to-team', href: `${location.protocol}//${location.hostname.replace(/^[^.]+/, 'team')}/`, title: 'Zum Team-Panel', 'aria-label': 'Zum Team-Panel' }, icon('external'), h('span', { class: 'to-team-label' }, 'Team-Panel')));
  if (!ok) {
    $('#page-title').textContent = SOLO_NAME;
    $('#page-sub').hidden = true;
    $('#view-support').hidden = true;
    return toast(SOLO === 'drive' ? 'Den Drive hat nur das Ayvo Team.' : 'Das Entwickler-Dashboard sehen nur Developer und Leitungen.');
  }
  HOME = SOLO;
  (SOLO === 'drive' ? setupDrive : setupDev)();
  // Handy: Bereichsmenü hinter dem Hamburger schließt sich, sobald man etwas darin wählt
  document.querySelectorAll('.drive-side').forEach((s) => s.addEventListener('click', (e) => { if (e.target.closest('button, a')) navOpen(false); }));
  $('#nav-toggle').setAttribute('aria-controls', SOLO === 'drive' ? 'view-drive' : 'view-dev');
  showView(SOLO, 'replace');
}

function setupViews(me) {
  $('#views').hidden = false;
  $('#views [data-view="team"]').hidden = !me.canTeam;
  $('#views [data-view="data"]').hidden = !me.canTeamData;
  $('#views [data-view="updates"]').hidden = !me.canUpdates;
  $('#views [data-view="dev"]').hidden = !me.canDev;
  $('#views [data-view="apps"]').hidden = !me.canApps && !me.canApplyTickets;
  $('#views [data-view="access"]').hidden = !me.canAccess;
  $('#views [data-view="messages"]').hidden = !me.canMessages;
  $('#views [data-view="drive"]').hidden = !me.canDrive;
  $('#views [data-view="mail"]').hidden = !me.canMail;
  $('#views [data-view="storage"]').hidden = !me.canStorage;
  $('#views [data-view="legal"]').hidden = !me.canLegal;
  $('#views [data-view="vault"]').hidden = !me.canVault;
  $('#views [data-view="app"]').hidden = !me.canApp;
  $('#views [data-view="support"]').hidden = !me.canSupport;
  $('#views [data-view="giveaways"]').hidden = !me.canGiveaway;
  $('#views [data-view="beta"]').hidden = !me.canBeta;
  $('#views [data-view="automod"]').hidden = !me.canMod;
  $('#views [data-view="cases"]').hidden = !me.canMod;
  $('#views [data-view="observe"]').hidden = !me.canObserve;
  $('#zg-form').hidden = !me.canServer;
  renderBottomNav();
  // Gruppen ohne sichtbaren Eintrag (z.B. Team für Support) ganz ausblenden
  document.querySelectorAll('#views .nav-group').forEach((g) => { g.hidden = ![...g.querySelectorAll('.tab')].some((t) => !t.hidden); });
  document.querySelectorAll('#views .tab').forEach((b) => b.addEventListener('click', () => { showView(b.dataset.view); navOpen(false); }));
  // Handy: Seitenleiste als Menü hinter dem Hamburger-Knopf
  $('#nav-toggle').addEventListener('click', () => navOpen($('#nav-toggle').getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') navOpen(false); });
  $('.shell').addEventListener('click', (e) => { if (e.target === e.currentTarget) navOpen(false); });
  if (me.mustChange) forcePassword();
}
const VIEW_PATHS = { support: '/', team: '/panel/team', data: '/panel/teamdaten', updates: '/panel/updates', dev: '/panel/entwicklung', apps: '/panel/bewerbungen', giveaways: '/panel/giveaways', automod: '/panel/automod', access: '/panel/rechte', cases: '/panel/akten', messages: '/panel/nachrichten', drive: '/panel/drive', storage: '/panel/speicher', legal: '/panel/rechtliches', vault: '/panel/passwoerter', app: '/panel/app', beta: '/panel/beta', ai: '/panel/ai' };
let TICKETS = false; // Ticket-Ansicht eingerichtet (Support oder Bewerbungs-Tickets)
let APPS_ONLINE = false; // darf Online-Bewerbungen sehen
let SUBURL = {}; // eigene Subdomains (Entwicklung, Drive): der Reiter im Team-Panel leitet dorthin weiter
let HOME = 'support'; // Start-Reiter: Support, oder Bewerbungen für Personen ohne Team-Rolle

function setupTeam() {
  $('#team-search').addEventListener('input', (e) => { T.query = e.target.value.trim().toLowerCase(); renderTeam(); });
  $('#team-role').addEventListener('change', (e) => { T.role = e.target.value; renderTeam(); });
  $('#grant-role').addEventListener('change', syncAnnounce);
  $('#grant').addEventListener('submit', grant);
  $('#away-form').addEventListener('submit', saveAway);
  $('#server-update').addEventListener('click', serverUpdate);
}

/** history: 'push' (Klick auf Reiter), 'replace' (Start) oder 'none' (Zurück im Browser). */
function navOpen(open) {
  $('.shell').classList.toggle('nav-open', open);
  $('#nav-toggle').setAttribute('aria-expanded', String(open));
  $('#nav-toggle').setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
}

// Handy: untere Leiste wie in einer App, mit den ersten drei Reitern, die man sehen darf, und „Menü“ für den Rest
function renderBottomNav() {
  const view = document.querySelector('#views .tab[aria-current]')?.dataset.view;
  const tabs = [...document.querySelectorAll('#views .tab')].filter((b) => !b.hidden && !b.closest('[hidden]')).slice(0, 3);
  const inBar = tabs.some((b) => b.dataset.view === view);
  $('#bottom-nav').replaceChildren(...tabs.map((b) => h('button', { type: 'button', 'aria-current': b.dataset.view === view ? 'page' : null, onclick: () => { navOpen(false); b.click(); } },
    b.querySelector('svg')?.cloneNode(true), h('span', {}, b.textContent.trim()))),
  h('button', { type: 'button', 'aria-current': inBar ? null : 'page', 'aria-controls': 'sidebar', onclick: () => navOpen(!$('.shell').classList.contains('nav-open')) }, icon('menu'), h('span', {}, 'Menü')));
}

function showView(view, history = 'push') {
  if (!SOLO && SUBURL[view]) return location.assign(SUBURL[view]);
  const tab = $(`#views [data-view="${view}"]`);
  if (!tab || tab.hidden || $('#views').hidden) view = HOME; // Reiter ohne Berechtigung: Startseite zeigen
  if (history !== 'none' && location.pathname !== VIEW_PATHS[view]) window.history[`${history}State`](null, '', VIEW_PATHS[view]);
  document.querySelectorAll('#views .tab').forEach((b) => (b.dataset.view === view ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  const more = document.querySelector('#views .nav-more'); if (more && tab?.closest('.nav-more')) more.open = true; // Verwaltung klappt auf, wenn man darin ist
  $('#view-support').hidden = view !== 'support';
  $('#view-team').hidden = view !== 'team';
  $('#view-data').hidden = view !== 'data';
  $('#view-updates').hidden = view !== 'updates';
  $('#view-dev').hidden = view !== 'dev';
  $('#view-apps').hidden = view !== 'apps';
  $('#view-giveaways').hidden = view !== 'giveaways';
  $('#view-ai').hidden = view !== 'ai';
  $('#view-beta').hidden = view !== 'beta';
  $('#view-automod').hidden = view !== 'automod';
  $('#view-access').hidden = view !== 'access';
  $('#view-cases').hidden = view !== 'cases';
  $('#view-messages').hidden = view !== 'messages';
  $('#view-drive').hidden = view !== 'drive';
  $('#view-storage').hidden = view !== 'storage';
  $('#view-legal').hidden = view !== 'legal';
  $('#view-vault').hidden = view !== 'vault';
  $('#view-observe').hidden = view !== 'observe';
  $('#view-app').hidden = view !== 'app';
  if (TICKETS) $('#workspace').classList.remove('big'); // z.B. Zurück im Browser: anderer Bereich, Ticket wieder klein
  renderBottomNav();
  // Eine Ticket-Ansicht für beide Bereiche: im Support normale Tickets, unter Bewerbungen nur Bewerbungs-Tickets
  if (TICKETS && (view === 'support' || view === 'apps')) {
    const kind = view === 'apps' ? 'apply' : 'ticket';
    (view === 'apps' ? $('#apps-slot') : $('#view-support')).append($('#workspace'));
    if (S.kind !== kind) { S.kind = kind; if (S.selected) deselect(); else renderList(); }
  }
  $('#apps-online-head').hidden = !TICKETS || !APPS_ONLINE;
  $('#page-title').textContent = { support: 'Support', team: 'Team', data: 'Teamdaten', updates: 'Updates', dev: 'Entwicklung', apps: 'Bewerbungen', giveaways: 'Giveaways', automod: 'AutoMod', access: 'Rechte', cases: 'Akten', messages: 'Nachrichten', drive: 'Drive', storage: 'Speicher', legal: 'Rechtliches', vault: 'Passwörter', observe: 'Beobachtung', app: 'App und Geräte', beta: 'Beta', ai: 'Ayvo AI' }[view];
  $('#page-sub').hidden = view !== 'support';
  if (view === 'team') loadTeam();
  if (view === 'data') loadData();
  if (view === 'updates') loadUpdates();
  if (view === 'dev') loadDev();
  if (view === 'apps' && APPS_ONLINE) loadApps();
  if (view === 'access') { loadAccess(); if (!$('#zg-form').hidden) renderZugang(); }
  if (view === 'cases') loadCases();
  if (view === 'messages') loadMessages();
  if (view === 'drive') loadDrive();
  if (view === 'storage') loadStorage();
  if (view === 'legal') loadLegal();
  if (view === 'vault') loadVault();
  if (view === 'observe') loadObserve();
  if (view === 'app') loadApp();
  if (view === 'giveaways') loadGiveaways();
  if (view === 'beta') loadBeta();
  if (view === 'ai') { $('#ai-input').focus({ preventScroll: true }); }
  if (view === 'automod') loadAutomod();
}

// ---------- Nachrichten ----------
const MSG = { link: null };
function setupMessages() {
  $('#msg-send-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const ch = $('#msg-channel').selectedOptions[0]?.textContent ?? '';
    if (!$('#msg-text').value.trim()) return toast('Bitte einen Text eingeben.');
    if (!confirm(`Als Bot in ${ch} senden?`)) return;
    $('#msg-send').disabled = true;
    try {
      const r = await api('/api/messages/send', { channel: $('#msg-channel').value, text: $('#msg-text').value, style: document.querySelector('input[name="msg-style"]:checked').value });
      $('#msg-text').value = '';
      $('#msg-link').value = r.url; // gleich zum Bearbeiten bereit
      toast(`Gesendet in ${ch}.`);
    } catch (err) { toast(err.message); } finally { $('#msg-send').disabled = false; }
  });
  $('#msg-load').addEventListener('click', async () => {
    try {
      const r = await api('/api/messages/load', { link: $('#msg-link').value.trim() });
      MSG.link = $('#msg-link').value.trim();
      $('#msg-blocks').replaceChildren(h('p', { class: 'muted small' }, `${r.kind === 'card' ? 'Karte' : 'Nachricht'} in #${r.channel}, ${r.blocks.length} ${r.blocks.length === 1 ? 'Textblock' : 'Textblöcke'}. Knöpfe und Bilder bleiben.`),
        ...r.blocks.map((b, n) => h('label', { class: 'field' }, h('span', {}, `Block ${n + 1}`), h('textarea', { rows: String(Math.min(12, b.split('\n').length + 1)), maxlength: '4000', 'data-block': '' }, b))));
      $('#msg-save').hidden = false;
    } catch (err) { toast(err.message); }
  });
  $('#msg-edit-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!MSG.link) return toast('Erst eine Nachricht laden.');
    $('#msg-save').disabled = true;
    try {
      await api('/api/messages/edit', { link: MSG.link, blocks: [...document.querySelectorAll('#msg-blocks textarea')].map((t) => t.value) });
      toast('Nachricht geändert.');
    } catch (err) { toast(err.message); } finally { $('#msg-save').disabled = false; }
  });
  $('#msg-texts-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('#msg-texts-save').disabled = true;
    const texts = Object.fromEntries([...document.querySelectorAll('#msg-texts textarea')].map((t) => [t.dataset.key, t.value]));
    // Handbuch nur mitschicken, wenn geändert: sonst gilt weiter die Datei im Repo
    const manual = $('#msg-manual').value !== MSG.manual ? $('#msg-manual').value : undefined;
    try { await api('/api/messages/texts', { texts, manual }); if (manual !== undefined) MSG.manual = manual; toast('Texte gespeichert.'); } catch (err) { toast(err.message); } finally { $('#msg-texts-save').disabled = false; }
  });
}

async function loadMessages() {
  let d;
  try { d = await api('/api/messages'); } catch (e) { return toast(e.message); }
  const keep = $('#msg-channel').value;
  $('#msg-channel').replaceChildren(...d.channels.map((c) => h('option', { value: c.id }, `#${c.name}${c.category ? ` (${c.category})` : ''}`)));
  if (keep) $('#msg-channel').value = keep;
  // Nur „Als Bot schreiben“ freigegeben: Bearbeiten, feste Texte und KI-Handbuch ausblenden
  $('#msg-edit-form').hidden = $('#msg-texts-form').hidden = !!d.limited;
  if (d.limited) return;
  $('#msg-texts').replaceChildren(...d.texts.map((t) => h('label', { class: 'field' }, h('span', {}, t.label, h('em', {}, t.hint)),
    h('textarea', { rows: '3', maxlength: '1000', placeholder: t.def, 'data-key': t.key }, t.value))));
  $('#msg-manual').value = d.manual;
  MSG.manual = d.manual;
}

// ---------- Drive: Ablage mit Ordnern wie Google Drive, dauerhafte Freigabe-Links ----------
const GB = 1024 ** 3;
const size = (b) => (!b ? "0 KB" : b >= GB ? `${(b / GB).toFixed(1)} GB` : b >= 1024 ** 2 ? `${(b / 1024 ** 2).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`).replace('.', ',');
const when = (t) => new Date(t).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' });
const DR = { data: null, folder: null, mode: 'mine', query: '' };
const folderOf = (id) => DR.data.folders.find((f) => f.id === id);
// Pfad bis zum Ordner, oberste Ebene zuerst
function pathTo(id) {
  const out = [];
  for (let f = folderOf(id); f; f = folderOf(f.parent)) out.unshift(f);
  return out;
}

// Kleiner Dialog für Namen und Ziel-Ordner (statt prompt)
function driveAsk({ title, value = '', choices = null, ok = 'Speichern' }) {
  const dlg = $('#drive-dialog');
  $('#drive-dialog-title').textContent = title;
  $('#drive-dialog-ok').textContent = ok;
  $('#drive-dialog-input').hidden = !!choices;
  $('#drive-dialog-select').hidden = !choices;
  if (choices) $('#drive-dialog-select').replaceChildren(...choices.map(([v, label]) => h('option', { value: v }, label)));
  else $('#drive-dialog-input').value = value;
  dlg.showModal();
  (choices ? $('#drive-dialog-select') : $('#drive-dialog-input')).focus();
  if (!choices) $('#drive-dialog-input').select();
  return new Promise((done) => dlg.addEventListener('close', () => done(dlg.returnValue === 'ok' ? (choices ? $('#drive-dialog-select').value : $('#drive-dialog-input').value.trim()) : null), { once: true }));
}

// Datei-Editor: Textdateien im Drive öffnen, bearbeiten, speichern. Was keine Textdatei ist, meldet der Server.
const TEXT_EXT = /\.(txt|md|markdown|json|jsonc|js|mjs|cjs|ts|tsx|jsx|css|scss|html?|xml|svg|csv|tsv|ya?ml|toml|ini|cfg|conf|env|log|sql|py|sh|bat|ps1|php|java|c|cpp|h|cs|go|rs|lua|vue)$/i;
const isText = (item) => TEXT_EXT.test(item.name) || !/\.[^.]+$/.test(item.name);
const ED = { id: null, at: null, saved: '' };
async function openEditor(item) {
  let r;
  try { r = await api(`/api/drive/${item.id}/text`); } catch (err) { return toast(err.message); }
  Object.assign(ED, { id: item.id, at: r.at, saved: r.text });
  $('#editor-name').textContent = r.name;
  $('#editor-text').value = r.text;
  const locked = !!DR.data?.locked;
  $('#editor-text').readOnly = locked;
  $('#editor-save').hidden = $('#editor-hint').hidden = locked;
  $('#editor-state').textContent = locked ? 'Nur lesen' : '';
  $('#drive-editor').showModal();
  $('#editor-text').focus();
  $('#editor-text').setSelectionRange(0, 0);
}
async function saveEditor() {
  const text = $('#editor-text').value;
  $('#editor-state').textContent = 'Wird gespeichert …';
  try {
    const r = await api(`/api/drive/${ED.id}/save`, { text, at: ED.at });
    Object.assign(ED, { at: r.at, saved: text });
    $('#editor-state').textContent = 'Gespeichert';
    loadDrive();
  } catch (err) { $('#editor-state').textContent = ''; toast(err.message); }
}
function setupEditor() {
  const text = $('#editor-text');
  const dirty = () => text.value !== ED.saved;
  text.addEventListener('input', () => { $('#editor-state').textContent = dirty() ? 'Nicht gespeichert' : ''; });
  text.addEventListener('keydown', (e) => {
    if (e.key === 's' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (!text.readOnly) saveEditor(); }
    if (text.readOnly) return;
    // Tab rückt ein statt das Feld zu verlassen; Esc + Tab kommt trotzdem raus
    if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); text.setRangeText('  ', text.selectionStart, text.selectionEnd, 'end'); text.dispatchEvent(new Event('input')); }
  });
  $('#editor-save').addEventListener('click', saveEditor);
  // Schließen (Knopf oder Esc) mit ungespeicherten Änderungen nachfragen
  $('#editor-close').addEventListener('click', () => { if (!dirty() || confirm('Änderungen verwerfen?')) $('#drive-editor').close(); });
  $('#drive-editor').addEventListener('cancel', (e) => { if (dirty() && !confirm('Änderungen verwerfen?')) e.preventDefault(); });
}

function setupDrive() {
  setupEditor();
  $('#drive-newfile').addEventListener('click', async () => {
    const name = await driveAsk({ title: 'Neue Datei', value: 'Notiz.txt', ok: 'Erstellen' });
    if (!name) return;
    try {
      const f = await api('/api/drive/newfile', { name, folder: DR.mode === 'mine' ? DR.folder : null });
      loadDrive();
      openEditor(f);
    } catch (err) { toast(err.message); }
  });
  $('#drive-file').addEventListener('change', (e) => { driveUploadAll([...e.target.files]); e.target.value = ''; });
  $('#drive-newfolder').addEventListener('click', async () => {
    const name = await driveAsk({ title: 'Neuer Ordner', value: 'Neuer Ordner', ok: 'Erstellen' });
    if (!name) return;
    try { await api('/api/drive/folder', { name, parent: DR.mode === 'mine' ? DR.folder : null }); loadDrive(); } catch (err) { toast(err.message); }
  });
  for (const b of document.querySelectorAll('#drive-nav [data-mode]')) b.addEventListener('click', () => { DR.mode = b.dataset.mode; DR.folder = null; renderDrive(); });
  $('#drive-search').addEventListener('input', (e) => { DR.query = e.target.value.trim().toLowerCase(); renderDrive(); });
  // Dateien vom Computer in den Bereich ziehen: landen im offenen Ordner
  const zone = $('#drive-main');
  zone.addEventListener('dragover', (e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); if (!DR.data?.locked) zone.classList.add('drop'); } });
  zone.addEventListener('dragleave', (e) => { if (!zone.contains(e.relatedTarget)) zone.classList.remove('drop'); });
  zone.addEventListener('drop', (e) => {
    zone.classList.remove('drop');
    if (!e.dataTransfer.files.length) return;
    e.preventDefault();
    if (DR.data?.locked) return toast('Der Drive nimmt nichts Neues mehr an.');
    driveUploadAll([...e.dataTransfer.files]);
  });
  $('#drive-dialog').addEventListener('submit', (e) => { e.preventDefault(); $('#drive-dialog').close('ok'); });
  $('#drive-dialog-cancel').addEventListener('click', () => $('#drive-dialog').close('cancel'));
}

// Große Dateien in Stücken: der nginx des Hosters vor dem Bot nimmt nur Anfragen bis etwa 60 MB an
const CHUNK = 32 * 1024 ** 2;
async function driveSend(f, folder) {
  let upload = null;
  let off = 0;
  do {
    const big = f.size > CHUNK;
    // XHR statt fetch: zeigt den Fortschritt bei großen Dateien
    const r = await new Promise((done) => {
      const x = new XMLHttpRequest();
      x.open('POST', '/api/drive/upload');
      x.setRequestHeader('X-File-Name', encodeURIComponent(f.name));
      if (folder) x.setRequestHeader('X-Folder', folder);
      if (big) {
        x.setRequestHeader('X-Total', String(f.size));
        x.setRequestHeader('X-Offset', String(off));
        if (upload) x.setRequestHeader('X-Upload', upload);
      }
      x.upload.onprogress = (p) => { if (p.lengthComputable) $('#drive-status').textContent = `${f.name}: ${Math.round(((off + p.loaded) / f.size) * 100)} %`; };
      x.onload = () => { let j = {}; try { j = JSON.parse(x.responseText); } catch {} done(x.status === 200 ? j : { error: j.error || `Fehler ${x.status}` }); };
      x.onerror = () => done({ error: 'Verbindung abgebrochen.' });
      x.send(big ? f.slice(off, off + CHUNK) : f);
    });
    if (r.error) return r.error;
    upload = r.upload ?? upload;
    off += CHUNK;
  } while (off < f.size);
  return null;
}

async function driveUploadAll(files) {
  const folder = DR.mode === 'mine' ? DR.folder : null;
  for (const f of files) {
    $('#drive-status').textContent = `${f.name} wird hochgeladen …`;
    const err = await driveSend(f, folder);
    if (err) toast(`${f.name}: ${err}`);
  }
  $('#drive-status').textContent = '';
  loadDrive();
}

async function loadDrive() {
  if (!DR.data) loading('#drive-list');
  try { DR.data = await api('/api/drive'); } catch (e) { return toast(e.message); }
  if (DR.folder && !folderOf(DR.folder)) DR.folder = null;
  renderDrive();
}

async function driveMove(item, isFolder, to) {
  try { await api(`/api/drive/${item.id}/move`, { folder: to }); loadDrive(); } catch (err) { toast(err.message); }
}

function driveRow(item, isFolder) {
  const open = () => { DR.mode = 'mine'; DR.folder = item.id; DR.query = ''; $('#drive-search').value = ''; renderDrive(); };
  const where = !isFolder && (DR.mode !== 'mine' || DR.query) ? (pathTo(item.folder).map((f) => f.name).join(' / ') || 'Meine Ablage') : null;
  const locked = DR.data.locked;
  const row = h('div', { class: 'drive-row', draggable: locked ? 'false' : 'true', role: 'row' },
    h('div', { class: 'drive-name', role: 'cell' },
      icon(isFolder ? 'folder' : 'file'),
      isFolder ? h('button', { class: 'linkish', type: 'button', onclick: open }, item.name)
        : isText(item) ? h('button', { class: 'linkish', type: 'button', title: locked ? 'Ansehen' : 'Im Editor öffnen', onclick: () => openEditor(item) }, item.name)
        : h('a', { href: `/api/drive/${item.id}/download`, title: 'Herunterladen' }, item.name),
      item.share && h('span', { class: 'drive-tag', title: 'Per Link freigegeben' }, icon('link'), 'freigegeben'),
      where && h('span', { class: 'muted small' }, where)),
    h('span', { class: 'muted small', role: 'cell' }, when(item.at)),
    h('span', { class: 'muted small', role: 'cell' }, isFolder ? '' : size(item.size)),
    h('div', { class: 'drive-actions', role: 'cell' },
      !isFolder && h('button', { class: 'icon-btn', type: 'button', title: item.share ? 'Freigabe aufheben' : 'Freigeben', 'aria-label': item.share ? 'Freigabe aufheben' : 'Freigeben', onclick: async () => {
        try {
          const r = await api(`/api/drive/${item.id}/share`, { on: !item.share });
          if (r.share) { await navigator.clipboard?.writeText(r.share).catch(() => {}); toast('Freigegeben. Link kopiert, er gilt dauerhaft.'); } else toast('Freigabe aufgehoben.');
          loadDrive();
        } catch (err) { toast(err.message); }
      } }, icon(item.share ? 'x' : 'link')),
      item.share && h('button', { class: 'icon-btn', type: 'button', title: 'Link kopieren', 'aria-label': 'Link kopieren', onclick: async () => {
        try { await navigator.clipboard.writeText(item.share); toast('Link kopiert.'); } catch { driveAsk({ title: 'Freigabe-Link', value: item.share, ok: 'Fertig' }); }
      } }, icon('clip')),
      !isFolder && isText(item) && h('button', { class: 'icon-btn', type: 'button', title: locked ? 'Ansehen' : 'Bearbeiten', 'aria-label': locked ? 'Ansehen' : 'Bearbeiten', onclick: () => openEditor(item) }, icon(locked ? 'eye' : 'code')),
      !locked && h('button', { class: 'icon-btn', type: 'button', title: 'Umbenennen', 'aria-label': 'Umbenennen', onclick: async () => {
        const name = await driveAsk({ title: 'Umbenennen', value: item.name });
        if (!name || name === item.name) return;
        try { await api(`/api/drive/${item.id}/rename`, { name }); loadDrive(); } catch (err) { toast(err.message); }
      } }, icon('pencil')),
      !locked && h('button', { class: 'icon-btn', type: 'button', title: 'Verschieben', 'aria-label': 'Verschieben', onclick: async () => {
        // Ziele: alle Ordner außer dem eigenen (und bei Ordnern alles darunter)
        const blocked = new Set(isFolder ? DR.data.folders.filter((f) => pathTo(f.id).some((p) => p.id === item.id)).map((f) => f.id) : []);
        const choices = [['', 'Meine Ablage'], ...DR.data.folders.filter((f) => !blocked.has(f.id))
          .map((f) => [f.id, pathTo(f.id).map((p) => p.name).join(' / ')]).sort((a, b) => a[1].localeCompare(b[1]))];
        const to = await driveAsk({ title: `„${item.name}“ verschieben nach`, choices, ok: 'Verschieben' });
        if (to !== null) driveMove(item, isFolder, to || null);
      } }, icon('folder')),
      !isFolder && h('a', { class: 'icon-btn', href: `/api/drive/${item.id}/download`, title: 'Herunterladen', 'aria-label': 'Herunterladen' }, icon('download')),
      h('button', { class: 'icon-btn', type: 'button', title: 'Löschen', 'aria-label': 'Löschen', onclick: async () => {
        if (!confirm(isFolder ? `Ordner „${item.name}“ mit allem darin endgültig löschen?` : `„${item.name}“ endgültig löschen? Freigabe-Links funktionieren dann nicht mehr.`)) return;
        try { await api(`/api/drive/${item.id}/delete`, {}); loadDrive(); } catch (err) { toast(err.message); }
      } }, icon('trash'))));
  // Ziehen und auf einen Ordner fallen lassen: verschieben
  row.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/ayvo-drive', JSON.stringify({ id: item.id, folder: isFolder })); });
  if (isFolder) dropTarget(row, item.id);
  return row;
}
function dropTarget(el, folderId) {
  el.addEventListener('dragover', (e) => { if (e.dataTransfer.types.includes('text/ayvo-drive')) { e.preventDefault(); el.classList.add('drop'); } });
  el.addEventListener('dragleave', () => el.classList.remove('drop'));
  el.addEventListener('drop', (e) => {
    el.classList.remove('drop');
    const raw = e.dataTransfer.getData('text/ayvo-drive');
    if (!raw) return;
    e.preventDefault();
    e.stopPropagation();
    const { id, folder } = JSON.parse(raw);
    if (id !== folderId) driveMove({ id }, folder, folderId);
  });
}

function renderDrive() {
  const d = DR.data;
  if (!d) return;
  $('#drive-new').hidden = $('#drive-hint').hidden = $('#drive-meter').hidden = d.locked;
  $('#drive-locked').hidden = !d.locked;
  $('#drive-usage').textContent = d.locked ? `${size(d.used)} belegt` : `${size(d.used)} von ${size(d.quota)} belegt`;
  $('#drive-meter').value = d.quota ? Math.min(1, d.used / d.quota) : 1;
  for (const b of document.querySelectorAll('#drive-nav [data-mode]')) b.toggleAttribute('aria-current', b.dataset.mode === DR.mode && !DR.query);
  // Brotkrumen: Meine Ablage > Ordner > Unterordner (jedes Stück ist auch ein Ziel zum Hineinziehen)
  const crumb = (label, id) => {
    const b = h('button', { class: 'crumb', type: 'button', onclick: () => { DR.mode = 'mine'; DR.folder = id; renderDrive(); } }, label);
    dropTarget(b, id);
    return b;
  };
  $('#drive-crumbs').replaceChildren(...(DR.query ? [h('strong', {}, `Suche: ${DR.query}`)]
    : DR.mode === 'recent' ? [h('strong', {}, 'Zuletzt')] : DR.mode === 'shared' ? [h('strong', {}, 'Freigegeben')]
    : [crumb('Meine Ablage', null), ...pathTo(DR.folder).flatMap((f) => [icon('next'), crumb(f.name, f.id)])]));
  let folders = [];
  let files = [];
  if (DR.query) {
    folders = d.folders.filter((f) => f.name.toLowerCase().includes(DR.query));
    files = d.files.filter((f) => f.name.toLowerCase().includes(DR.query));
  } else if (DR.mode === 'recent') files = [...d.files].sort((a, b) => b.at - a.at).slice(0, 30);
  else if (DR.mode === 'shared') files = d.files.filter((f) => f.share);
  else {
    folders = d.folders.filter((f) => f.parent === DR.folder);
    files = d.files.filter((f) => f.folder === DR.folder);
  }
  const byName = (a, b) => a.name.localeCompare(b.name, 'de', { numeric: true });
  folders.sort(byName);
  if (DR.mode === 'mine' && !DR.query) files.sort(byName);
  $('#drive-newfolder').disabled = $('#drive-newfile').disabled = DR.mode !== 'mine' || !!DR.query;
  $('#drive-list').replaceChildren(...(folders.length + files.length
    ? [...folders.map((f) => driveRow(f, true)), ...files.map((f) => driveRow(f, false))]
    : [empty(DR.mode === 'shared' ? 'link' : 'folder', DR.query ? 'Nichts gefunden' : DR.mode === 'shared' ? 'Nichts freigegeben' : 'Hier ist noch nichts',
      DR.query ? 'Kein Ordner und keine Datei mit diesem Namen.' : DR.mode === 'shared' ? 'Freigegebene Dateien stehen hier, mit dauerhaftem Link.' : d.locked ? 'In diesem Ordner liegen keine Dateien.' : 'Zieh Dateien hierher oder lade sie über Hochladen hoch.')]));
}

// ---------- Speicher (Verwaltung): Platz im Drive pro Person ----------
let STORAGE = null;
async function loadStorage() {
  if (!STORAGE) loading('#st-list');
  try { STORAGE = await api('/api/storage'); } catch (e) { return toast(e.message); }
  renderStorage();
}
function renderStorage() {
  const d = STORAGE;
  if (!d) return;
  if (d.locked) $('#st-hint').textContent = 'Der Drive nimmt nichts Neues mehr an, darum lässt sich hier kein Platz mehr vergeben. Vorhandene Dateien bleiben, bis ihre Besitzer sie löschen. Die Dateien selbst siehst du hier nicht.';
  const promised = d.list.reduce((s, p) => s + (p.gb ?? d.defaultGb) * GB, 0);
  $('#st-used').textContent = size(d.used);
  $('#st-free').textContent = d.diskFree == null ? 'unbekannt' : size(d.diskFree);
  $('#st-promised').textContent = size(promised);
  $('#st-default').textContent = `${d.defaultGb} GB`;
  const q = $('#st-search').value.trim().toLowerCase();
  const list = d.list.filter((p) => !q || `${p.name} ${p.tag}`.toLowerCase().includes(q));
  $('#st-list').replaceChildren(...(list.length ? list.map((p) => {
    const limit = (p.gb ?? d.defaultGb) * GB;
    const input = h('input', { type: 'number', min: '0', max: '1000', step: '0.5', value: p.gb ?? '', placeholder: String(d.defaultGb), 'aria-label': `Speicher für ${p.name} in GB` });
    const saveBtn = h('button', { class: 'btn', type: 'button', onclick: async () => {
      saveBtn.disabled = true;
      try { await api('/api/storage', { userId: p.id, gb: input.value }); toast(`Speicher für ${p.name} gespeichert.`); loadStorage(); } catch (err) { toast(err.message); } finally { saveBtn.disabled = false; }
    } }, icon('check'), 'Speichern');
    return h('div', { class: 'st-row', role: 'row' },
      h('div', { class: 'gw-main', role: 'cell' }, h('strong', {}, p.name), h('span', { class: 'muted small' }, `${p.tag ? `@${p.tag} · ` : ''}${p.files} ${p.files === 1 ? 'Datei' : 'Dateien'}`)),
      h('div', { class: 'st-use', role: 'cell' }, h('progress', { max: '1', value: String(limit ? Math.min(1, p.used / limit) : 1) }), h('span', { class: 'muted small' }, `${size(p.used)} von ${size(limit)}`)),
      !d.locked && h('label', { class: 'st-gb', role: 'cell' }, input, h('span', { class: 'muted small' }, 'GB')),
      !d.locked && saveBtn);
  }) : [empty('users', 'Niemand gefunden', 'Im Team gibt es niemanden mit diesem Namen.')]));
}

// ---------- App und Geräte ----------
const AP = { status: null, devices: null, open: null, timer: null, search: null };
const TYPE_LABEL = { crash: 'Absturz', error: 'Fehler', ai: 'KI-Fehler', security: 'Sicherheitscheck fehlgeschlagen' };
const CMD_STATUS = { pending: 'Wartet auf das Gerät', sent: 'Vom Gerät abgeholt', done: 'Erledigt', failed: 'Fehlgeschlagen', cancelled: 'Zurückgezogen' };
function setupApp() {
  $('#ap-dev-search').addEventListener('input', () => { clearTimeout(AP.search); AP.search = setTimeout(loadDevices, 250); });
  $('#ap-dev-add').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const d = await api('/api/devices', { action: 'add', serial: $('#ap-dev-serial').value, model: $('#ap-dev-model').value });
      toast(`Gerät ${d.serial} angelegt.`);
      $('#ap-dev-serial').value = $('#ap-dev-model').value = '';
      AP.open = d.serial; $('#ap-dev-search').value = d.serial; loadDevices();
    } catch (err) { toast(err.message); }
  });
}
async function loadApp() {
  if (!AP.status) loading('#ap-days', '#ap-devices');
  clearTimeout(AP.timer);
  try { AP.status = await api('/api/appstatus'); renderAppStatus(); } catch (e) { return toast(e.message); }
  loadDevices();
  // Live-Zahlen aktualisieren sich, solange der Reiter offen ist
  AP.timer = setTimeout(() => { if (!$('#view-app').hidden) loadApp(); }, 30_000);
}
function renderAppStatus() {
  const d = AP.status;
  const today = d.days.at(-1) ?? {};
  $('#ap-setup').hidden = d.configured;
  $('#ap-live').textContent = d.live;
  $('#ap-today').textContent = d.today;
  $('#ap-crash').textContent = today.crash ?? 0;
  $('#ap-ai').textContent = `${today.ai ?? 0}${today.aiErr ? ` (${today.aiErr} Fehler)` : ''}`;
  const s = d.security;
  $('#ap-security').replaceChildren(s
    ? h('div', { class: `ap-sec ${s.ok ? 'ok' : 'bad'}` }, icon(s.ok ? 'check' : 'x'), h('div', {}, h('strong', {}, s.ok ? 'Bestanden' : 'Fehlgeschlagen'),
      h('span', { class: 'muted small' }, 'Zuletzt ', time(s.at), ` · Version ${s.version}${s.message ? ` · ${s.message}` : ''}`)))
    : h('p', { class: 'muted small' }, 'Die App hat noch keinen Sicherheitscheck gemeldet.'));
  const total = d.versions.reduce((n, [, c]) => n + c, 0);
  $('#ap-versions').replaceChildren(...(d.versions.length ? d.versions.map(([v, c]) => h('div', { class: 'ap-ver' },
    h('span', {}, `Version ${v}`, v === d.newest ? h('span', { class: 'badge' }, 'neueste') : ''),
    h('progress', { max: String(total), value: String(c) }), h('span', { class: 'muted small' }, `${c} ${d.live ? 'live' : 'heute'}`)))
    : [h('p', { class: 'muted small' }, 'Noch keine Daten.')]));
  const max = Math.max(1, ...d.days.map((x) => x.ai ?? 0));
  const dayName = (k) => new Date(`${k}T12:00:00`).toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
  $('#ap-days').replaceChildren(
    h('div', { class: 'ap-day ap-day-head', role: 'row' }, ...['Tag', 'KI-Antworten', 'Abstürze', 'Fehler', 'Checks'].map((t) => h('span', { role: 'columnheader' }, t))),
    ...d.days.slice().reverse().map((x) => h('div', { class: 'ap-day', role: 'row' },
      h('span', { role: 'cell' }, dayName(x.day)),
      h('span', { role: 'cell', class: 'ap-bar' }, h('i', { style: `width:${((x.ai ?? 0) / max) * 100}%` }), h('b', {}, String(x.ai ?? 0)), x.aiErr ? h('em', {}, ` ${x.aiErr} Fehler`) : ''),
      h('span', { role: 'cell', class: x.crash ? 'ap-warn' : '' }, String(x.crash ?? 0)),
      h('span', { role: 'cell', class: x.error ? 'ap-warn' : '' }, String(x.error ?? 0)),
      h('span', { role: 'cell', class: x.securityFail ? 'ap-warn' : '' }, x.security ? `${x.security - (x.securityFail ?? 0)}/${x.security}` : '–'))));
  $('#ap-events').replaceChildren(...(d.events.length ? d.events.map((e) => h('div', { class: 'ap-event' },
    h('span', { class: 'badge' }, TYPE_LABEL[e.type] ?? e.type), h('span', { class: 'ap-ev-msg' }, e.message || 'ohne Beschreibung'),
    h('span', { class: 'muted small' }, `Version ${e.version} · `, time(e.at))))
    : [empty('check', 'Keine Abstürze oder Fehler', 'Sobald die App etwas meldet, steht es hier.')]));
}
async function loadDevices() {
  try { AP.devices = await api(`/api/devices?q=${encodeURIComponent($('#ap-dev-search').value)}`); } catch (e) { return toast(e.message); }
  renderDevices();
}
function warranty(t) {
  const days = Math.ceil((t - Date.now()) / 86400e3);
  const date = new Date(t).toLocaleDateString('de-DE', { dateStyle: 'medium' });
  if (days < 0) return [`abgelaufen seit ${date}`, 'ap-warn'];
  const left = days >= 60 ? `noch ${Math.round(days / 30.4)} Monate` : `noch ${days} ${days === 1 ? 'Tag' : 'Tage'}`;
  return [`bis ${date} (${left})`, days < 30 ? 'ap-warn' : ''];
}
function renderDevices() {
  const d = AP.devices;
  if (!d.devices.length) return $('#ap-devices').replaceChildren(empty('device', d.total ? 'Kein Gerät gefunden' : 'Noch keine Geräte', d.total ? 'Zu dieser Suche passt keine Seriennummer.' : 'Geräte erscheinen hier, sobald sie sich anmelden oder du eines anlegst.'));
  $('#ap-devices').replaceChildren(...d.devices.map((x) => {
    const open = AP.open === x.serial;
    const [wText, wClass] = warranty(x.warrantyUntil);
    const head = h('button', { class: 'ap-dev-row', type: 'button', 'aria-expanded': String(open), onclick: () => { AP.open = open ? null : x.serial; renderDevices(); } },
      h('span', { class: `ap-dot ${x.online ? 'on' : ''}`, title: x.online ? 'Online' : 'Offline' }),
      h('strong', { class: 'ap-serial' }, x.serial),
      h('span', { class: 'muted' }, x.model || 'Modell unbekannt'),
      h('span', {}, x.version ? `Software ${x.version}` : 'Version unbekannt'),
      h('span', { class: `small ${wClass}` }, `Garantie ${wText}`),
      icon(open ? 'sort' : 'chevron'));
    return h('div', { class: `ap-dev ${open ? 'open' : ''}` }, head, open ? deviceDetail(x, d) : '');
  }));
}
function deviceDetail(x, d) {
  const run = async (body, done) => {
    try { const n = await api('/api/devices', { serial: x.serial, ...body }); Object.assign(x, n); toast(done); renderDevices(); } catch (err) { toast(err.message); }
  };
  const ver = h('input', { class: 'ap-input', placeholder: 'Zielversion (leer = neueste)', 'aria-label': 'Zielversion für das Update', autocomplete: 'off' });
  const until = h('input', { type: 'date', value: new Date(x.warrantyUntil).toISOString().slice(0, 10), 'aria-label': 'Garantie bis' });
  const note = h('textarea', { rows: '2', maxlength: '500', placeholder: 'Notiz (z.B. Austauschgerät, Kunde hat Ticket #0042)', 'aria-label': 'Notiz' }, x.note ?? '');
  return h('div', { class: 'ap-dev-detail' },
    h('div', { class: 'ap-facts' },
      h('span', {}, h('span', { class: 'muted small' }, 'Status'), x.online ? 'Online' : 'Offline'),
      h('span', {}, h('span', { class: 'muted small' }, 'Zuletzt gemeldet'), time(x.lastSeen)),
      h('span', {}, h('span', { class: 'muted small' }, 'Erstmals gesehen'), time(x.firstSeen)),
      h('span', {}, h('span', { class: 'muted small' }, 'Software'), x.version || 'unbekannt')),
    d.canCommand ? h('div', { class: 'ap-cmds' },
      h('button', { class: 'btn', type: 'button', onclick: () => confirm(`Gerät ${x.serial} neu starten?`) && run({ action: 'command', type: 'restart' }, 'Neustart geschickt.') }, icon('refresh'), 'Neustart'),
      h('span', { class: 'ap-upd' }, ver, h('button', { class: 'btn', type: 'button', onclick: () => confirm(`Software-Update an ${x.serial} schicken?`) && run({ action: 'command', type: 'update', version: ver.value.trim() }, 'Software-Update geschickt.') }, icon('download'), 'Software-Update')),
      h('button', { class: 'btn btn-danger', type: 'button', onclick: () => confirm(`Gerät ${x.serial} wirklich auf Werkseinstellungen zurücksetzen? Alle Einstellungen auf dem Gerät gehen verloren.`) && run({ action: 'command', type: 'reset' }, 'Zurücksetzen geschickt.') }, icon('trash'), 'Zurücksetzen'))
      : h('p', { class: 'muted small' }, 'Befehle an Geräte schicken Lead Developer und die Leitung.'),
    h('form', { class: 'ap-edit', onsubmit: (e) => { e.preventDefault(); run({ action: 'edit', warrantyUntil: until.value, note: note.value }, 'Gespeichert.'); } },
      h('label', { class: 'field' }, h('span', {}, 'Garantie bis'), until),
      h('label', { class: 'field' }, h('span', {}, 'Notiz'), note),
      h('button', { class: 'btn', type: 'submit' }, icon('check'), 'Speichern')),
    h('div', { class: 'ap-history' }, h('span', { class: 'muted small' }, 'Befehle'),
      ...(x.commands.length ? x.commands.map((c) => h('div', { class: 'ap-cmd' },
        h('strong', {}, d.commands[c.type] ?? c.type, c.version ? ` auf ${c.version}` : ''),
        h('span', { class: `small ${c.status === 'failed' ? 'ap-warn' : 'muted'}` }, CMD_STATUS[c.status] ?? c.status, c.result ? `: ${c.result}` : ''),
        h('span', { class: 'muted small' }, `${c.by} · `, time(c.at)),
        c.status === 'pending' && d.canCommand ? h('button', { class: 'btn btn-sm', type: 'button', onclick: () => run({ action: 'cancel', id: c.id }, 'Befehl zurückgezogen.') }, 'Zurückziehen') : ''))
      : [h('p', { class: 'muted small' }, 'Noch keine Befehle.')])));
}

// ---------- Passwörter: gemeinsamer Tresor fürs Management ----------
// Die Liste kommt ohne Passwörter. Anzeigen und Kopieren holen das Passwort einzeln, der Server protokolliert beides.
const PW = { list: null, sel: null, edit: false, shown: null, timer: null, off: null };
function setupVault() {
  $('#pw-search').addEventListener('input', renderVault);
  $('#pw-new').addEventListener('click', () => { PW.sel = null; PW.edit = true; renderVault(); });
}
async function loadVault() {
  if (!PW.list) loading('#pw-list');
  try { PW.list = (await api('/api/vault')).entries; PW.off = null; } catch (e) { PW.list = []; PW.off = e.message; }
  renderVault();
}
function genPassword(n = 20) {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!#$%&*+-=?@_';
  const out = [];
  while (out.length < n) for (const b of crypto.getRandomValues(new Uint8Array(n))) if (b < 256 - (256 % abc.length) && out.length < n) out.push(abc[b % abc.length]); // ohne Verzerrung
  return out.join('');
}
async function copyText(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg); } catch { toast('Kopieren nicht möglich. Bitte anzeigen und von Hand kopieren.'); }
}
async function reveal(e, act) {
  try {
    const { pass } = await api(`/api/vault/${e.id}/reveal`, { act });
    if (act === 'copy') return copyText(pass, 'Passwort kopiert.');
    PW.shown = pass;
    clearTimeout(PW.timer);
    PW.timer = setTimeout(() => { PW.shown = null; renderVaultDetail(); }, 30_000); // nach 30 Sekunden wieder verbergen
    loadVault();
  } catch (err) { toast(err.message); }
}
function renderVault() {
  $('#pw-new').disabled = !!PW.off;
  if (PW.off) {
    $('#pw-list').replaceChildren();
    return $('#pw-detail').replaceChildren(empty('lock', 'Tresor nicht verfügbar', PW.off));
  }
  const q = $('#pw-search').value.trim().toLowerCase();
  const list = (PW.list ?? []).filter((e) => !q || `${e.name} ${e.user} ${e.url} ${e.cat} ${e.note}`.toLowerCase().includes(q));
  $('#pw-list').replaceChildren(...(list.length ? list.map((e) => h('li', {}, h('button', { class: 'ticket legal-person vault-row', type: 'button', 'aria-current': String(PW.sel === e.id),
    onclick: () => { if (PW.sel !== e.id) PW.shown = null; PW.sel = e.id; PW.edit = false; renderVault(); $('#pw-detail').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } },
    h('span', { class: 'avatar avatar-fallback' }, icon('key')),
    h('span', { class: 'legal-who' }, h('strong', {}, e.name), h('span', { class: 'muted small' }, e.user || e.url || '–')),
    e.cat ? h('span', { class: 'legal-kind' }, e.cat) : '')))
    : [empty('key', q ? 'Nichts gefunden' : 'Noch keine Zugänge', q ? 'Kein Zugang passt zur Suche.' : 'Lege mit „Neu“ den ersten gemeinsamen Zugang an.')]));
  renderVaultDetail();
}
const vaultField = (label, value, ...actions) => h('div', { class: 'vault-field' }, h('span', { class: 'muted small' }, label), h('div', { class: 'vault-value' }, value, ...actions));
const iconBtn = (ic, label, onclick) => h('button', { class: 'icon-btn', type: 'button', title: label, 'aria-label': label, onclick }, icon(ic));
function renderVaultDetail() {
  const e = PW.list?.find((x) => x.id === PW.sel);
  if (PW.edit) return renderVaultForm(e);
  if (!e) return $('#pw-detail').replaceChildren(empty('key', 'Kein Zugang ausgewählt', 'Wähle links einen Zugang oder lege mit „Neu“ einen an. Passwörter bleiben verborgen, bis du sie anzeigst.'));
  const url = /^https?:\/\//i.test(e.url) ? e.url : e.url ? `https://${e.url}` : '';
  $('#pw-detail').replaceChildren(
    h('div', { class: 'legal-head' }, h('span', { class: 'avatar avatar-fallback lg' }, icon('key')), h('div', {}, h('h2', {}, e.name), h('p', { class: 'muted small' }, `${e.cat ? `${e.cat} · ` : ''}angelegt von ${e.by} ${rel(e.at)}${e.edited ? `, zuletzt geändert ${rel(e.edited)}` : ''}`))),
    vaultField('Benutzername oder E-Mail', h('span', { class: 'vault-text' }, e.user || '–'), e.user && iconBtn('copy', 'Benutzername kopieren', () => copyText(e.user, 'Benutzername kopiert.'))),
    vaultField('Passwort', h('code', { class: 'vault-text vault-pass' }, PW.shown ?? '••••••••••••'),
      PW.shown ? iconBtn('eyeoff', 'Passwort verbergen', () => { PW.shown = null; renderVaultDetail(); }) : iconBtn('eye', 'Passwort anzeigen', () => reveal(e, 'show')),
      iconBtn('copy', 'Passwort kopieren', () => reveal(e, 'copy'))),
    vaultField('Adresse', url ? h('a', { class: 'vault-text', href: url, target: '_blank', rel: 'noopener noreferrer' }, e.url) : h('span', { class: 'vault-text' }, '–')),
    e.note && vaultField('Notiz', h('p', { class: 'vault-note' }, e.note)),
    h('div', { class: 'vault-actions' },
      h('button', { class: 'btn', type: 'button', onclick: () => { PW.edit = true; renderVaultDetail(); } }, icon('pencil'), 'Bearbeiten'),
      h('button', { class: 'btn', type: 'button', onclick: async () => {
        if (!confirm(`Zugang „${e.name}“ endgültig löschen? Das Passwort ist danach weg.`)) return;
        try { await api(`/api/vault/${e.id}/delete`, {}); PW.sel = null; toast('Gelöscht.'); loadVault(); } catch (err) { toast(err.message); }
      } }, icon('trash'), 'Löschen')),
    h('h3', { class: 'legal-sub' }, 'Verlauf'),
    e.log.length ? h('ul', { class: 'vault-log' }, e.log.map((l) => h('li', {}, h('strong', {}, l.by), ` ${l.act} `, time(l.at)))) : h('p', { class: 'muted small' }, 'Noch nichts.'));
}
function renderVaultForm(e) {
  const input = (name, label, attrs = {}) => h('label', { class: 'field' }, h('span', {}, label), h('input', { name, value: e?.[name] ?? '', autocomplete: 'off', ...attrs }));
  const pass = h('input', { name: 'pass', type: 'password', autocomplete: 'new-password', maxlength: '500', placeholder: e ? 'Leer lassen, um es zu behalten' : '', required: !e });
  const cats = [...new Set((PW.list ?? []).map((x) => x.cat).filter(Boolean))];
  const form = h('form', { class: 'vault-form', novalidate: true },
    h('h2', {}, e ? `${e.name} bearbeiten` : 'Neuer Zugang'),
    input('name', 'Name', { maxlength: '120', required: true, placeholder: 'z.B. Instagram' }),
    input('user', 'Benutzername oder E-Mail', { maxlength: '200' }),
    h('label', { class: 'field' }, h('span', {}, 'Passwort'), h('div', { class: 'vault-value' }, pass,
      iconBtn('eye', 'Passwort zeigen oder verbergen', () => { pass.type = pass.type === 'password' ? 'text' : 'password'; }),
      iconBtn('refresh', 'Sicheres Passwort erzeugen', () => { pass.value = genPassword(); pass.type = 'text'; }))),
    input('url', 'Adresse (URL)', { maxlength: '500', inputmode: 'url', placeholder: 'https://' }),
    input('cat', 'Kategorie (optional)', { maxlength: '60', list: 'pw-cats' }),
    h('datalist', { id: 'pw-cats' }, cats.map((c) => h('option', { value: c }))),
    h('label', { class: 'field' }, h('span', {}, 'Notiz'), h('textarea', { name: 'note', maxlength: '2000', rows: '4' }, e?.note ?? '')),
    h('div', { class: 'vault-actions' },
      h('button', { class: 'btn btn-primary', type: 'submit' }, icon('check'), 'Speichern'),
      h('button', { class: 'btn', type: 'button', onclick: () => { PW.edit = false; renderVaultDetail(); } }, 'Abbrechen')));
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const body = Object.fromEntries(new FormData(form));
    if (!body.name.trim() || (!e && !body.pass)) return toast(e ? 'Name ist Pflicht.' : 'Name und Passwort sind Pflicht.');
    try {
      const saved = await api(e ? `/api/vault/${e.id}` : '/api/vault', body);
      PW.sel = saved.id; PW.edit = false; PW.shown = null;
      toast('Gespeichert.');
      loadVault();
    } catch (err) { toast(err.message); }
  });
  $('#pw-detail').replaceChildren(form);
  form.elements.name.focus();
}

// ---------- Rechtliches: Verträge und Erklärungen pro Person (nur LEGAL_IDS) ----------
const LG = { data: null, sel: null, kind: 'nda', filter: 'all' };
function setupLegal() {
  $('#lg-search').addEventListener('input', renderLegal);
  for (const b of document.querySelectorAll('.legal-filter .tab')) b.addEventListener('click', () => {
    LG.filter = b.dataset.filter;
    document.querySelectorAll('.legal-filter .tab').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    renderLegal();
  });
  $('#lg-email-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try { const r = await api('/api/legal/email', { email: $('#lg-email').value }); LG.data.email = r.email; toast('Gespeichert. Impressum, Datenschutz und AGB zeigen jetzt diese Adresse.'); } catch (err) { toast(err.message); }
  });
}
async function loadLegal() {
  if (!LG.data) loading('#lg-list');
  try { LG.data = await api('/api/legal'); } catch (e) { return toast(e.message); }
  $('#lg-email').value = LG.data.email ?? '';
  renderLegal();
}
const docsOf = (uid) => LG.data.docs.filter((d) => d.user === uid);
function renderLegal() {
  const d = LG.data;
  if (!d) return;
  const q = $('#lg-search').value.trim().toLowerCase();
  const list = d.people.filter((p) => (!q || `${p.name} ${p.tag}`.toLowerCase().includes(q)) && (LG.filter !== 'missing' || !docsOf(p.id).some((x) => x.kind === 'nda')));
  $('#lg-list').replaceChildren(...(list.length ? list.map((p) => {
    const docs = docsOf(p.id);
    const nda = docs.some((x) => x.kind === 'nda');
    return h('li', {}, h('button', { class: 'ticket legal-person', type: 'button', 'aria-current': String(LG.sel === p.id), onclick: () => { LG.sel = p.id; renderLegal(); } },
      avatar(p),
      h('span', { class: 'legal-who' }, h('strong', {}, p.name), h('span', { class: 'muted small' }, p.role)),
      h('span', { class: `legal-badge ${nda ? 'ok' : ''}`, title: nda ? 'Verschwiegenheitserklärung liegt vor' : 'Keine Verschwiegenheitserklärung' }, icon(nda ? 'check' : 'shield'), String(docs.length))));
  }) : [empty('users', 'Niemand gefunden', LG.filter === 'missing' ? 'Für alle liegt eine Verschwiegenheitserklärung vor.' : 'Im Team gibt es niemanden mit diesem Namen.')]));
  renderLegalDetail();
}
function renderLegalDetail() {
  const p = LG.data.people.find((x) => x.id === LG.sel);
  if (!p) return $('#lg-detail').replaceChildren(empty('shield', 'Niemand ausgewählt', 'Wähle links eine Person, um ihre Verträge und Erklärungen zu sehen oder neue hochzuladen.'));
  const docs = docsOf(p.id);
  const file = h('input', { type: 'file', hidden: true, multiple: true, accept: '.pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.odt,.txt' });
  file.addEventListener('change', () => { legalUpload(p, [...file.files]); file.value = ''; });
  const zone = h('label', { class: 'legal-drop' }, file, icon('upload'), h('strong', {}, 'Dokument hochladen'), h('span', { class: 'muted small' }, 'Hierher ziehen oder klicken. PDF, Bild oder Word, höchstens 25 MB.'));
  zone.addEventListener('dragover', (e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); zone.classList.add('drop'); } });
  zone.addEventListener('dragleave', () => zone.classList.remove('drop'));
  zone.addEventListener('drop', (e) => { e.preventDefault(); zone.classList.remove('drop'); legalUpload(p, [...e.dataTransfer.files]); });
  $('#lg-detail').replaceChildren(
    h('div', { class: 'legal-head' }, avatar(p, 'lg'), h('div', {}, h('h2', {}, p.name), h('p', { class: 'muted small' }, `${p.tag ? `@${p.tag} · ` : ''}${p.role}`))),
    h('div', { class: 'legal-upload' },
      h('div', { class: 'tabs legal-kinds', role: 'radiogroup', 'aria-label': 'Art des Dokuments' }, Object.entries(LG.data.kinds).map(([k, l]) =>
        h('button', { class: 'tab', type: 'button', role: 'radio', 'aria-checked': String(LG.kind === k), 'aria-selected': String(LG.kind === k), onclick: () => { LG.kind = k; renderLegalDetail(); } }, l))),
      zone,
      h('span', { id: 'lg-status', class: 'small muted', 'aria-live': 'polite' })),
    h('a', { class: 'btn legal-nda', href: `/api/legal/nda?user=${p.id}` }, icon('download'), 'Geheimhaltungsvereinbarung für diese Person (PDF)'),
    h('h3', { class: 'legal-sub' }, `Dokumente (${docs.length})`),
    docs.length ? h('div', { class: 'legal-docs' }, docs.map((x) => h('div', { class: 'drive-row legal-doc' },
      h('div', { class: 'legal-file' }, icon('file'), h('div', { class: 'legal-who' },
        h('a', { href: `/api/legal/${x.id}/download`, title: 'Herunterladen' }, x.name),
        h('span', { class: 'muted small' }, `${when(x.at)} · ${size(x.size)} · von ${x.by}`))),
      h('span', { class: 'legal-kind' }, LG.data.kinds[x.kind] ?? x.kind),
      h('div', { class: 'drive-actions' },
        h('a', { class: 'icon-btn', href: `/api/legal/${x.id}/download`, title: 'Herunterladen', 'aria-label': 'Herunterladen' }, icon('download')),
        h('button', { class: 'icon-btn', type: 'button', title: 'Löschen', 'aria-label': 'Löschen', onclick: async () => {
          if (!confirm(`„${x.name}“ endgültig löschen?`)) return;
          try { await api(`/api/legal/${x.id}/delete`, {}); toast('Gelöscht.'); loadLegal(); } catch (err) { toast(err.message); }
        } }, icon('trash'))))))
      : h('p', { class: 'muted small' }, 'Noch nichts hinterlegt.'));
}
async function legalUpload(p, files) {
  for (const f of files) {
    $('#lg-status').textContent = `${f.name} wird hochgeladen …`;
    const err = await new Promise((done) => {
      const x = new XMLHttpRequest();
      x.open('POST', '/api/legal/upload');
      x.setRequestHeader('X-File-Name', encodeURIComponent(f.name));
      x.setRequestHeader('X-User', p.id);
      x.setRequestHeader('X-Kind', LG.kind);
      x.upload.onprogress = (e) => { if (e.lengthComputable && $('#lg-status')) $('#lg-status').textContent = `${f.name}: ${Math.round((e.loaded / e.total) * 100)} %`; };
      x.onload = () => { let r = {}; try { r = JSON.parse(x.responseText); } catch {} done(x.status === 200 ? null : r.error || `Fehler ${x.status}`); };
      x.onerror = () => done('Verbindung abgebrochen.');
      x.send(f);
    });
    toast(err ? `${f.name}: ${err}` : `${f.name} für ${p.name} gespeichert.`);
  }
  loadLegal();
}

// ---------- Rechte ----------
const A = { data: null, pick: null, channels: new Set() };
// Kanalauswahl für „Als Bot schreiben“: nur sichtbar, wenn der Haken gesetzt ist; nach Kategorie gruppiert, mit Suche
function renderAccChannels() {
  const on = !!document.querySelector('#acc-areas input[value="botmsg"]:checked');
  $('#acc-channels-field').hidden = !on;
  if (!on || !A.data) return;
  const q = $('#acc-ch-search').value.trim().toLowerCase();
  const groups = new Map();
  for (const c of A.data.channels) if (!q || `${c.name} ${c.category}`.toLowerCase().includes(q)) (groups.get(c.category) ?? groups.set(c.category, []).get(c.category)).push(c);
  $('#acc-ch-count').textContent = A.channels.size ? `${A.channels.size} gewählt` : 'noch keiner gewählt';
  $('#acc-channels').replaceChildren(...(groups.size ? [...groups].map(([cat, list]) => h('div', { class: 'acc-ch-group' },
    h('div', { class: 'acc-ch-cat' }, cat || 'Ohne Kategorie'),
    ...list.map((c) => h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: A.channels.has(c.id),
      onchange: (e) => { if (e.target.checked) A.channels.add(c.id); else A.channels.delete(c.id); $('#acc-ch-count').textContent = A.channels.size ? `${A.channels.size} gewählt` : 'noch keiner gewählt'; } }), `#${c.name}`))))
    : [h('p', { class: 'muted small' }, 'Kein Kanal gefunden.')]));
}
function setupAccess() {
  $('#zg-form')?.addEventListener('submit', zgSubmit);
  $('#acc-areas').addEventListener('change', renderAccChannels);
  $('#acc-ch-search').addEventListener('input', renderAccChannels);
  $('#acc-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const p = A.data?.people.find((x) => x.id === A.pick) ?? A.data?.list.find((x) => x.id === A.pick);
    if (!p) return toast('Bitte zuerst eine Person wählen.');
    const areas = [...document.querySelectorAll('#acc-areas input:checked')].map((x) => x.value);
    const channels = areas.includes('botmsg') ? [...A.channels] : [];
    $('#acc-save').disabled = true;
    try {
      A.data = await api('/api/access', { userId: p.id, areas, channels });
      toast(areas.length ? `${p.name}: Freigaben gespeichert.` : `${p.name}: Freigaben entfernt.`);
      renderAccess();
    } catch (err) { toast(err.message); } finally { $('#acc-save').disabled = false; }
  });
}

async function loadAccess() {
  loading('#acc-list');
  try { A.data = await api('/api/access'); } catch (e) { return toast(e.message); }
  if (!$('#acc-areas').children.length) {
    $('#acc-areas').replaceChildren(...Object.entries(A.data.areas).map(([key, text]) => h('label', { class: 'check' }, h('input', { type: 'checkbox', value: key }), text)));
  }
  renderAccess();
  if (!$('#zg-form').hidden) renderZugang();
}

function renderAccess() {
  const pick = (id) => {
    A.pick = id;
    const p = A.data.people.find((x) => x.id === id) ?? A.data.list.find((x) => x.id === id);
    const has = A.data.list.find((x) => x.id === id)?.areas ?? [];
    for (const box of document.querySelectorAll('#acc-areas input')) box.checked = has.includes(box.value);
    A.channels = new Set(A.data.list.find((x) => x.id === id)?.channels ?? []);
    $('#acc-ch-search').value = '';
    renderAccChannels();
    $('#acc-pick').replaceChildren(personPicker({ people: A.data.people, label: 'Person wählen', cls: 'btn picker-field', onPick: pick,
      content: p ? [avatar(p, 'xs'), h('span', {}, p.name), p.tag && h('span', { class: 'muted small' }, `@${p.tag}`)] : [icon('search'), h('span', { class: 'muted' }, 'Person suchen')] }));
  };
  const edit = (p) => { pick(p.id); $('#acc-pick button').focus(); };
  if (!$('#acc-pick').childElementCount || !A.pick) pick(A.pick);
  $('#acc-list').replaceChildren(...(A.data.list.length ? A.data.list.map((p) => h('div', { class: 'gw-item' }, avatar(p, 'sm'),
    h('div', { class: 'gw-main' }, h('strong', {}, p.name), h('span', { class: 'muted small' }, p.areas.map((a) => (a === 'botmsg' && p.channelNames?.length ? `Als Bot schreiben in ${p.channelNames.map((n) => `#${n}`).join(', ')}` : A.data.areas[a] ?? a)).join(' · '))),
    h('button', { class: 'btn', type: 'button', onclick: () => edit(p) }, icon('pencil'), 'Ändern')))
    : [h('p', { class: 'muted small' }, 'Noch keine zusätzlichen Freigaben.')]));
}

// ---------- AutoMod ----------
function setupAutomod() {
  setupCases();
  $('#spam-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('#spam-save').disabled = true;
    try {
      await api('/api/automod/spam', { enabled: $('#spam-on').checked, messages: $('#spam-messages').value, seconds: $('#spam-seconds').value, repeats: $('#spam-repeats').value });
      toast('Anti-Spam gespeichert.');
    } catch (err) { toast(err.message); } finally { $('#spam-save').disabled = false; }
  });
  $('#raid-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('#raid-save').disabled = true;
    try {
      await api('/api/automod/raid', { enabled: $('#raid-on').checked, joins: $('#raid-joins').value, seconds: $('#raid-seconds').value,
        minAgeDays: $('#raid-age').value, pauseInvites: $('#raid-pause').checked });
      toast('Anti-Raid gespeichert.');
      loadAutomod();
    } catch (err) { toast(err.message); } finally { $('#raid-save').disabled = false; }
  });
  $('#am-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('#am-save').disabled = true;
    try { await api('/api/automod/words', { words: $('#am-words').value }); toast('Gesperrte Wörter gespeichert.'); loadAutomod(); } catch (err) { toast(err.message); } finally { $('#am-save').disabled = false; }
  });
}

async function loadAutomod() {
  loading('#am-rules');
  let d;
  try { d = await api('/api/automod'); } catch (e) { return toast(e.message); }
  $('#am-words').value = d.words.join('\n');
  const r = d.antiRaid;
  $('#raid-on').checked = r.enabled;
  $('#raid-joins').value = r.joins;
  $('#raid-seconds').value = r.seconds;
  $('#raid-age').value = r.minAgeDays;
  $('#raid-pause').checked = r.pauseInvites;
  for (const el of document.querySelectorAll('#raid-form input')) el.disabled = !d.canEdit;
  $('#raid-save').hidden = !d.canEdit;
  $('#raid-status').hidden = !d.raid;
  if (d.raid) {
    $('#raid-status').replaceChildren(h('div', {}, h('strong', {}, 'Raid-Modus ist an'),
      h('span', { class: 'small' }, `seit ${new Date(d.raid.since).toLocaleTimeString('de-DE', { timeStyle: 'short' })} · ${d.raid.joins} Beitritte · ${d.raid.kicked} gekickt`)),
    h('button', { class: 'btn btn-danger', type: 'button', onclick: async () => {
      try { await api('/api/automod/raidend', {}); toast('Raid-Modus beendet.'); loadAutomod(); } catch (err) { toast(err.message); }
    } }, icon('x'), 'Beenden'));
  }
  $('#am-words').disabled = !d.canEdit;
  $('#am-save').hidden = !d.canEdit;
  $('#am-rules').replaceChildren(...d.rules.map((r) => {
    const box = h('input', { type: 'checkbox', checked: r.exists && r.enabled, disabled: !d.canEdit || (r.words && !d.words.length),
      onchange: async () => {
        try { await api('/api/automod/rule', { key: r.key, enabled: box.checked }); toast(`${r.name} ${box.checked ? 'an' : 'aus'}.`); } catch (err) { box.checked = !box.checked; toast(err.message); }
      } });
    return h('label', { class: 'check am-rule' }, box, h('span', {}, h('strong', {}, r.name), h('span', { class: 'muted small' },
      r.words && !d.words.length ? ' · erst Wörter eintragen' : !r.exists ? ' · fehlt, /server update ausführen' : ` · blockt ${r.label}`)));
  }));
  const s = d.antiSpam;
  $('#spam-on').checked = s.enabled;
  $('#spam-messages').value = s.messages;
  $('#spam-seconds').value = s.seconds;
  $('#spam-repeats').value = s.repeats;
  for (const el of document.querySelectorAll('#spam-form input')) el.disabled = !d.canEdit;
  $('#spam-save').hidden = !d.canEdit;
}

// ---------- Akten: jede Verwarnung mit Nummer, eigener Adresse (/panel/akten/12), Chat-Auszug und Beweis ----------
const K = { data: null, query: '', by: '', active: false, sel: null };
const caseKey = (w) => (w.case ? String(w.case) : `t${w.at}`); // ältere Verwarnungen haben keine Nummer
function setupCases() {
  $('#case-search').addEventListener('input', (e) => { K.query = e.target.value.trim().toLowerCase(); renderCases(); });
  $('#case-by').addEventListener('change', (e) => { K.by = e.target.value; renderCases(); });
  $('#case-active').addEventListener('change', (e) => { K.active = e.target.checked; renderCases(); });
}
async function loadCases() {
  if (!K.data) loading('#case-list');
  try { K.data = await api('/api/automod'); } catch (e) { return toast(e.message); }
  const by = [...new Set(K.data.warnings.map((w) => w.by))].sort((a, b) => (a === 'AutoMod' ? -1 : b === 'AutoMod' ? 1 : a.localeCompare(b)));
  $('#case-by').replaceChildren(h('option', { value: '' }, 'Alle'), ...by.map((b) => h('option', { value: b }, b)));
  if (!by.includes(K.by)) K.by = '';
  $('#case-by').value = K.by;
  // Akte aus der Adresse (/panel/akten/12), auch nach dem Login
  const want = sessionStorage.getItem('ayvo-case');
  sessionStorage.removeItem('ayvo-case');
  if (want) {
    if (K.data.warnings.some((w) => caseKey(w) === want)) K.sel = want;
    else toast(`Akte #${want} gibt es nicht (mehr).`);
  }
  if (K.sel && !K.sel.startsWith('t') && location.pathname === VIEW_PATHS.cases) history.replaceState(null, '', `/panel/akten/${K.sel}`);
  renderCases();
}
function selectCase(key, push = true) {
  K.sel = key;
  const path = key && !key.startsWith('t') ? `/panel/akten/${key}` : VIEW_PATHS.cases;
  if (push && location.pathname !== path) history.pushState(null, '', path);
  renderCases();
  if (key && matchMedia('(max-width: 900px)').matches) $('#case-detail').scrollIntoView({ block: 'start' });
}
const caseDate = (t) => new Date(t).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' });
function renderCases() {
  const d = K.data;
  if (!d) return;
  const q = K.query.replace(/^#/, '');
  const list = d.warnings.filter((w) => (!K.by || w.by === K.by) && (!K.active || w.active)
    && (!q || (w.case && String(w.case) === q) || [w.case ? `#${w.case}` : '', w.name, w.tag, w.reason, w.paragraf ?? '', w.evidence?.content ?? '', w.evidence?.match ?? '', ...(w.evidence?.chat ?? []).map((m) => m.text)]
      .join(' ').toLowerCase().includes(K.query)));
  $('#case-count').textContent = `${list.length} ${list.length === 1 ? 'Akte' : 'Akten'}`;
  $('#case-list').replaceChildren(...(list.length ? list.map((w) => h('li', {}, h('button', {
    class: 'ticket case-row', type: 'button', 'aria-current': String(caseKey(w) === K.sel), onclick: () => selectCase(caseKey(w)),
  },
  avatar(w),
  h('span', { class: 't-main' },
    h('span', { class: 't-top' }, h('span', { class: 't-num' }, w.case ? `Akte #${w.case}` : 'Ohne Nummer'), h('span', {}, w.by)),
    h('span', { class: 't-subject' }, w.name),
    h('span', { class: 't-user' }, w.paragraf ? `${w.paragraf}: ${w.reason}` : w.reason)),
  h('span', { class: 't-side' }, h('span', { class: `status ${w.active ? 'status-open' : 'status-closed'}` }, w.active ? 'aktiv' : 'abgelaufen'), time(w.at)))))
    : [h('li', {}, empty('shield', 'Keine Akten', K.query || K.by || K.active ? 'Für diesen Filter gibt es nichts.' : `Noch keine Verwarnungen. Sie zählen ${d.warnDays} Tage.`))]));
  renderCaseDetail();
}
function renderCaseDetail() {
  const d = K.data;
  const w = d.warnings.find((x) => caseKey(x) === K.sel);
  $('#case-detail').closest('.cases').classList.toggle('has-selection', !!w);
  if (!w) return $('#case-detail').replaceChildren(empty('shield', 'Keine Akte geöffnet', 'Wähle links eine Akte. Du siehst dann den Chat-Auszug, den Beweis und alle anderen Akten der Person.'));
  const ev = w.evidence ?? {};
  const until = w.at + d.warnDays * 86_400_000;
  const others = d.warnings.filter((x) => x.userId === w.userId && x !== w);
  const fact = (label, value) => value && h('div', {}, h('dt', {}, label), h('dd', {}, value));
  $('#case-detail').replaceChildren(
    h('header', { class: 'case-top' },
      h('button', { class: 'icon-btn back', type: 'button', 'aria-label': 'Zurück zur Liste', onclick: () => selectCase(null) }, icon('back')),
      h('div', { class: 'case-title' },
        h('div', { class: 'd-kicker' }, w.case ? `Akte #${w.case}` : 'Akte ohne Nummer', h('span', { class: 'sep' }), w.by === 'AutoMod' || w.by === 'Bot' ? 'automatisch' : 'vom Team'),
        h('h2', {}, w.reason),
        w.paragraf && h('p', { class: 'muted' }, 'Verstoß gegen ', w.paragrafUrl ? h('a', { href: w.paragrafUrl, target: '_blank', rel: 'noopener' }, w.paragraf) : w.paragraf),
        h('div', { class: 'd-meta' }, avatar(w, 'xs'), h('strong', {}, w.name), w.tag && h('span', { class: 'muted' }, `@${w.tag}`),
          h('span', { class: 'dot-sep' }), h('span', { class: `status ${w.active ? 'status-open' : 'status-closed'}` }, w.active ? 'aktiv' : 'abgelaufen'),
          !w.onServer && h('span', { class: 'muted' }, 'nicht mehr auf dem Server'))),
      h('div', { class: 'd-actions' },
        w.case && h('button', { class: 'btn btn-icon', type: 'button', title: 'Link zur Akte kopieren', 'aria-label': 'Link zur Akte kopieren', onclick: async () => {
          try { await navigator.clipboard.writeText(location.origin + `/panel/akten/${w.case}`); toast('Link kopiert.'); } catch { toast(location.origin + `/panel/akten/${w.case}`); }
        } }, icon('link')),
        ev.url && h('a', { class: 'btn', href: ev.url, target: '_blank', rel: 'noopener noreferrer' }, icon('external'), 'In Discord'),
        h('button', { class: 'btn btn-danger', type: 'button', onclick: async () => {
          if (!confirm(`${w.case ? `Akte #${w.case}` : 'Akte'} von ${w.name} entfernen? Die Verwarnung zählt dann nicht mehr.`)) return;
          try { await api('/api/automod/unwarn', { userId: w.userId, at: w.at }); toast('Akte entfernt.'); K.sel = null; history.replaceState(null, '', VIEW_PATHS.cases); loadCases(); } catch (err) { toast(err.message); }
        } }, icon('trash'), 'Entfernen'))),
    h('div', { class: 'case-body' },
      h('dl', { class: 'case-facts' },
        fact('Vergeben', `${caseDate(w.at)} von ${w.by}`),
        fact(w.active ? 'Zählt bis' : 'Abgelaufen am', caseDate(until)),
        fact('Aktive Verwarnungen', `${w.activeCount} in ${d.warnDays} Tagen`),
        fact('Timeout', w.timeout ? `bis ${caseDate(w.timeout)}` : null),
        fact('Kanal', ev.channelName ? `#${ev.channelName}` : null),
        fact('Treffer', ev.match)),
      ev.ai && h('div', { class: 'case-ai' }, icon('info'), h('div', {}, h('strong', {}, 'KI-Prüfung'), h('p', {}, ev.ai))),
      h('section', {},
        h('h3', { class: 'legal-sub' }, ev.channelName ? `Chat-Auszug aus #${ev.channelName}` : 'Chat-Auszug'),
        ev.chat?.length
          ? h('div', { class: 'case-chat' }, ev.chat.map((m) => h('article', { class: `msg${m.hit ? ' case-hit' : ''}${m.own ? ' case-own' : ''}` },
            avatar({ name: m.name, avatar: m.avatar }, 'sm'),
            h('div', { class: 'msg-body' },
              h('div', { class: 'msg-head' }, h('strong', {}, m.name), m.bot && h('span', { class: 'badge' }, 'Bot'), time(m.at),
                m.hit && h('span', { class: 'case-flag' }, m.blocked ? 'von AutoMod blockiert' : 'Verstoß')),
              m.text ? h('div', { class: 'msg-text md' }, markdown(m.text)) : h('p', { class: 'msg-text muted' }, m.files ? `${m.files} Anhang` : 'Ohne Text')))))
          : ev.content ? h('blockquote', { class: 'case-quote' }, ev.content)
            : h('p', { class: 'muted small' }, 'Kein Auszug gespeichert. Ältere Akten haben noch keinen.')),
      others.length > 0 && h('section', {},
        h('h3', { class: 'legal-sub' }, `Weitere Akten von ${w.name} (${others.length})`),
        h('div', { class: 'case-others' }, others.map((x) => h('button', { class: 'case-other', type: 'button', onclick: () => selectCase(caseKey(x)) },
          h('span', { class: 't-num' }, x.case ? `#${x.case}` : 'ohne Nr.'), h('span', {}, x.reason), h('span', { class: 'muted small' }, caseDate(x.at)),
          h('span', { class: `status ${x.active ? 'status-open' : 'status-closed'}` }, x.active ? 'aktiv' : 'abgelaufen')))))));
}

// ---------- Giveaways ----------
function setupGiveaways() {
  $('#gw-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#gw-send');
    btn.disabled = true;
    try {
      await api('/api/giveaways', { prize: $('#gw-prize').value, duration: $('#gw-duration').value, winners: Number($('#gw-winners').value),
        minLevel: Number($('#gw-level').value), text: $('#gw-text').value });
      toast('Giveaway gestartet.');
      $('#gw-prize').value = '';
      $('#gw-text').value = '';
      loadGiveaways();
    } catch (err) { toast(err.message); } finally { btn.disabled = false; }
  });
}

// ---------- Ayvo AI ----------
const AI = { msgs: [], busy: false };
function aiAdd(role, content, image) {
  const log = $('#ai-log');
  const el = h('div', { class: `ai-msg ${role}` }, h('p', {}, content));
  if (image) el.append(h('img', { src: image, alt: 'Von Ayvo AI erzeugtes Bild', loading: 'lazy' }));
  log.append(el); log.scrollTop = log.scrollHeight;
  return el;
}
function setupAi() {
  const input = $('#ai-input');
  const clear = () => { AI.msgs = []; $('#ai-log').replaceChildren(h('p', { class: 'ai-empty' }, 'Ayvo AI hilft dem Team beim Schreiben, Nachdenken und Planen. Frag einfach los. Das Team kann gestellte Fragen anonym ansehen, um Ayvo AI zu verbessern.')); };
  clear(); $('#ai-clear').addEventListener('click', clear);
  api('/api/ai/status').then((s) => { // in der Verwaltung ausgeschaltete Modelle sind nicht wählbar
    const ok = { 'ayvo-auto': s.chat, ...s.models, image: s.image };
    for (const o of $('#ai-model').options) if (!ok[o.value]) { o.disabled = true; o.textContent += ' (nicht verfügbar)'; }
    if ($('#ai-model').selectedOptions[0]?.disabled) $('#ai-model').value = [...$('#ai-model').options].find((o) => !o.disabled)?.value ?? 'ayvo-auto';
  }).catch(() => {});
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#ai-form').requestSubmit(); } });
  input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = `${Math.min(input.scrollHeight, 160)}px`; });
  $('#ai-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = input.value.trim(); if (!q || AI.busy) return;
    AI.busy = true; $('#ai-send').disabled = true; $('#ai-log .ai-empty')?.remove();
    input.value = ''; input.style.height = 'auto';
    aiAdd('user', q);
    const wait = aiAdd('bot wait', 'Ayvo AI denkt nach …');
    try {
      if ($('#ai-model').value === 'image') {
        const r = await api('/api/ai/image', { prompt: q });
        wait.remove(); aiAdd('bot', 'Hier ist dein Bild.', r.image);
      } else {
        AI.msgs.push({ role: 'user', content: q });
        const r = await api('/api/ai/chat', { messages: AI.msgs, model: $('#ai-model').value });
        AI.msgs.push({ role: 'assistant', content: r.text });
        wait.remove(); aiAdd('bot', r.text);
      }
    } catch (err) { wait.remove(); if (AI.msgs.at(-1)?.role === 'user') AI.msgs.pop(); aiAdd('bot err', err.message); } finally { AI.busy = false; $('#ai-send').disabled = false; input.focus(); }
  });
}

async function loadGiveaways() {
  loading('#gw-list');
  let d;
  try { d = await api('/api/giveaways'); } catch (e) { return toast(e.message); }
  const act = async (g, action, ask) => {
    if (ask && !confirm(ask)) return;
    try { await api(`/api/giveaways/${g.id}/${action}`, {}); loadGiveaways(); } catch (e) { toast(e.message); }
  };
  const date = (ms) => new Date(ms).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' });
  $('#gw-list').replaceChildren(...(d.list.length ? d.list.map((g) => h('div', { class: 'gw-item' },
    h('div', { class: 'gw-main' },
      h('strong', {}, g.prize),
      h('span', { class: 'muted small' }, [
        g.cancelled ? `Gestoppt ${date(g.endedAt)}` : g.ended ? `Ausgelost ${date(g.endedAt ?? g.endsAt)}` : `Endet ${date(g.endsAt)}`,
        `${g.entrants} dabei`, `${g.winners} Gewinner`, ...(g.minLevel ? [`ab Level ${g.minLevel}`] : []),
      ].join(' · ')),
      g.won.length ? h('span', { class: 'small' }, `Gewonnen: ${g.won.join(', ')}`) : null),
    h('div', { class: 'gw-actions' },
      ...(!g.ended ? [
        h('button', { class: 'btn', type: 'button', onclick: () => act(g, 'end', `„${g.prize}“ jetzt auslosen?`) }, icon('check'), 'Auslosen'),
        h('button', { class: 'btn btn-danger', type: 'button', onclick: () => act(g, 'stop', `„${g.prize}“ stoppen? Es wird niemand gezogen.`) }, icon('x'), 'Stoppen'),
      ] : g.cancelled ? [] : [h('button', { class: 'btn', type: 'button', onclick: () => act(g, 'reroll', `Für „${g.prize}“ einen neuen Gewinner ziehen?`) }, icon('refresh'), 'Reroll')]),
      g.url ? h('a', { class: 'btn btn-icon', href: g.url, target: '_blank', rel: 'noopener', title: 'In Discord ansehen', 'aria-label': 'In Discord ansehen' }, icon('external')) : null)))
    : [h('p', { class: 'muted small' }, d.channel ? 'Noch keine Giveaways.' : 'Den Kanal #giveaways gibt es noch nicht. Erst /server update ausführen.')]));
}

// ---------- Beta: Bewerbungen, Plätze, Warteliste, Meldungen ----------
const BT = { data: null, tab: '', q: '', who: '', drawLead: '', chat: null }; // chat: { id, box, sig } des offenen Gesprächs
const BT_CLS = { offen: 'status-open', warteliste: 'status-claimed', ausgelost: 'status-claimed', angenommen: 'status-closed', abgelehnt: 'status-closed', new: 'status-open', confirmed: 'status-claimed', doing: 'status-claimed', fixed: 'status-closed', rejected: 'status-closed' };
function setupBeta() {
  setupDemoAccess();
  $('#bt-draw-btn').addEventListener('click', async (e) => {
    const n = Number($('#bt-draw-n').value || 0), pool = BT.data?.pool ?? 0;
    const lead = BT.data?.team.find((m) => m.id === BT.drawLead), btn = e.currentTarget;
    if (!n || !confirm(`${Math.min(n, pool || n)} Personen aus ${pool} Bewerbungen auslosen${lead ? ` und ${lead.name} zuteilen` : ''}? Sie bekommen sofort eine Direktnachricht.`)) return;
    btn.disabled = true;
    try {
      BT.data = await api('/api/beta/team', { action: 'draw', count: n, lead: lead?.id ?? null });
      const r = BT.data.result;
      toast(`${r.drawn.length} ausgelost${r.leadName ? ` und ${r.leadName} zugeteilt` : ''}: ${r.drawn.map((x) => x.name).join(', ')}${r.drawn.some((x) => !x.sent) ? '. Bei manchen kam die Direktnachricht nicht an (DMs geschlossen), erinnere sie später.' : ''}`);
      BT.tab = 'ausgelost'; BT.who = ''; renderBeta();
    } catch (err) { toast(err.message); } finally { btn.disabled = false; }
  });
  $('#bt-who').addEventListener('change', (e) => { BT.who = e.target.value; renderBeta(); });
  setInterval(() => { if (BT.chat && !document.hidden && !$('#view-beta').hidden) loadBetaChat(BT.chat.id); }, 5_000);
  $('#bt-search').addEventListener('input', (e) => { BT.q = e.target.value.trim().toLowerCase(); renderBeta(); });
  $('#bt-slots-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try { BT.data = await api('/api/beta/team', { slots: Number($('#bt-slots').value || 0) }); toast('Plätze gespeichert.'); renderBeta(); } catch (err) { toast(err.message); }
  });
}
// ---------- Demo-Zugang: wer die Ayvo-Demo freigeschaltet bekommt ----------
const DA = { data: null, t: 0 };
async function demoAct(body) {
  try { DA.data = await api('/api/demo/access', body); renderDemoAccess(); } catch (e) { toast(e.message); }
}
function renderDemoAccess() {
  const d = DA.data;
  $('#demo-access').hidden = false;
  $('#da-open').checked = d.open;
  $('#da-count').textContent = `${d.codes} von ${d.max} Codes vergeben.`;
  const day = (t) => new Date(t).toLocaleDateString('de-DE');
  const btn = (label, onclick, cls = '') => h('button', { class: `btn ${cls}`, type: 'button', onclick }, label);
  $('#da-list').replaceChildren(...(d.rows.length ? d.rows.map((r) => h('div', { class: 'da-row' }, avatar(r, 'sm'),
    h('div', { class: 'da-main' }, h('strong', {}, r.name), h('span', { class: 'muted small' }, [r.source === 'beta' ? 'Beta-Tester' : r.allowed ? 'von Hand freigeschaltet' : '', r.nda ? 'NDA bestätigt' : 'NDA offen', r.hasCode ? `Code geholt am ${day(r.codeAt)}` : 'noch kein Code', r.blocked ? 'gesperrt' : ''].filter(Boolean).join(' · '))),
    h('div', { class: 'da-actions' },
      h('button', { class: 'btn btn-icon', type: 'button', title: 'Discord-ID kopieren', 'aria-label': `Discord-ID von ${r.name} kopieren`, onclick: () => copyText(r.id, `Discord-ID von ${r.name} kopiert.`) }, icon('copy')),
      r.blocked ? btn('Entsperren', () => demoAct({ userId: r.id, action: 'unblock' })) : [
        r.hasCode ? btn('Zurücksetzen', () => confirm(`Den Code von ${r.name} löschen? Er gilt danach nicht mehr, die Person kann einen neuen holen.`) && demoAct({ userId: r.id, action: 'reset' })) : null,
        r.allowed ? btn('Freigabe entfernen', () => demoAct({ userId: r.id, action: 'unallow' })) : null,
        btn('Sperren', () => confirm(`${r.name} sperren? Der Code gilt sofort nicht mehr.`) && demoAct({ userId: r.id, action: 'block' }), 'btn-danger')]))) : [h('p', { class: 'muted small' }, 'Noch niemand. Beta-Tester erscheinen hier, sobald es welche gibt.')]));
}
function setupDemoAccess() {
  $('#da-open').addEventListener('change', (e) => demoAct({ action: 'open', on: e.target.checked }));
  $('#da-search').addEventListener('input', (e) => {
    clearTimeout(DA.t);
    const q = e.target.value.trim();
    if (q.length < 2) return $('#da-results').replaceChildren();
    DA.t = setTimeout(async () => {
      try {
        const { people } = await api('/api/demo/access', { action: 'search', q });
        $('#da-results').replaceChildren(...people.map((p) => h('div', { class: 'da-row' }, avatar(p, 'sm'), h('div', { class: 'da-main' }, h('strong', {}, p.name), h('span', { class: 'muted small' }, `@${p.tag}`)),
          h('div', { class: 'da-actions' }, h('button', { class: 'btn btn-icon', type: 'button', title: 'Discord-ID kopieren', 'aria-label': `Discord-ID von ${p.name} kopieren`, onclick: () => copyText(p.id, `Discord-ID von ${p.name} kopiert.`) }, icon('copy')), h('button', { class: 'btn btn-primary', type: 'button', onclick: async () => { $('#da-search').value = ''; $('#da-results').replaceChildren(); await demoAct({ userId: p.id, action: 'allow' }); toast(`${p.name} ist freigeschaltet.`); } }, 'Freischalten')))));
      } catch (err) { toast(err.message); }
    }, 250);
  });
}
async function loadDemoAccess() {
  try { DA.data = await api('/api/demo/access'); renderDemoAccess(); } catch { $('#demo-access').hidden = true; }
}

async function loadBeta() {
  if (!BT.data) loading('#bt-list');
  try { BT.data = await api('/api/beta/team'); } catch (e) { return toast(e.message); }
  BT.tab ||= BT.data.full ? 'offen' : 'all';
  if (BT.data.full) { loadDemoAccess(); $('#bt-slots').value = String(BT.data.slots); }
  renderBeta();
}
async function betaDecide(a, action, reason) {
  const ask = { decline: `Bewerbung von ${a.name} ablehnen? Die Person bekommt eine Direktnachricht${reason ? ' mit dem Grund' : ''}.` }[action];
  if (ask && !confirm(ask)) return;
  try {
    BT.data = await api('/api/beta/team', { userId: a.id, action, reason });
    const r = BT.data.result;
    if (r.reminded) { toast('Erinnerung geschickt.'); return renderBeta(); }
    const pos = BT.data.apps.find((x) => x.id === a.id)?.pos;
    toast(`${{ angenommen: 'Angenommen, Rolle Beta-Tester vergeben.', warteliste: action === 'accept' ? `Alle Plätze belegt, darum auf die Warteliste gesetzt (Platz ${pos}).` : `Auf die Warteliste gesetzt (Platz ${pos}).`, abgelehnt: 'Abgelehnt.' }[r.status]}${r.sent ? '' : ' Die Direktnachricht kam nicht an (DMs geschlossen).'}`);
    renderBeta();
  } catch (e) { toast(e.message); }
}
async function betaAssign(a, lead) {
  try {
    BT.data = await api('/api/beta/team', { userId: a.id, action: 'assign', lead: lead || null });
    const r = BT.data.result;
    toast(r.lead ? `${a.name} ist jetzt ${r.leadName} zugeteilt.${r.sent ? '' : ' Die Direktnachricht kam nicht an (DMs geschlossen), sag bitte kurz selbst Bescheid.'}` : 'Zuteilung aufgehoben.');
    renderBeta();
  } catch (e) { toast(e.message); }
}

// ---------- Beta-Gespräch: privater Discord-Thread mit der Person, direkt in ihrer Karte ----------
function betaChatBox(a) {
  const log = h('div', { class: 'bt-log', role: 'log', 'aria-live': 'polite', 'aria-label': `Gespräch mit ${a.name}`, tabindex: '0' }, h('p', { class: 'muted small' }, 'Lädt …'));
  const ta = h('textarea', { rows: '1', maxlength: '1800', placeholder: `Nachricht an ${a.name}`, 'aria-label': `Nachricht an ${a.name}` });
  const btn = h('button', { class: 'btn btn-primary', type: 'submit' }, icon('send'), 'Senden');
  const grow = () => { ta.style.height = 'auto'; ta.style.height = `${Math.min(ta.scrollHeight, 140)}px`; };
  const form = h('form', { class: 'composer', onsubmit: async (e) => {
    e.preventDefault();
    const text = withTags(ta.value.trim());
    if (!text || btn.disabled) return;
    btn.disabled = true;
    try {
      const c = await api('/api/beta/team', { userId: a.id, action: 'say', text });
      ta.value = ''; grow();
      showBetaChat(c, true);
      BT.data = await api('/api/beta/team'); // beim ersten Schreiben wird man zuständig, wenn es noch niemand war
      renderBeta();
    } catch (err) { toast(err.message); } finally { btn.disabled = false; ta.focus(); }
  } }, h('div', { class: 'composer-box' }, ta, btn));
  ta.addEventListener('input', grow);
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); form.requestSubmit(); } });
  const foot = h('div', { class: 'bt-chat-foot' });
  return { id: a.id, name: a.name, sig: null, log, foot, ta, box: h('section', { class: 'bt-chat', id: `bt-chat-${a.id}`, 'aria-label': `Gespräch mit ${a.name}` }, log, form, foot) };
}
function showBetaChat(c, force) {
  const chat = BT.chat;
  if (!chat || chat.id !== c.userId) return;
  const sig = `${c.open}:${c.messages.length}:${c.messages.at(-1)?.id}`;
  if (!force && chat.sig === sig) return;
  const bottom = force || chat.sig === null || chat.log.scrollHeight - chat.log.scrollTop - chat.log.clientHeight < 80;
  chat.sig = sig;
  chat.log.replaceChildren(...(c.messages.length ? c.messages.map(message) : [h('p', { class: 'muted small' }, `Noch kein Gespräch. Mit deiner ersten Nachricht entsteht ein privater Discord-Thread mit ${chat.name}.`)]));
  chat.foot.replaceChildren(...[
    c.url && h('a', { class: 'btn', href: c.url, target: '_blank', rel: 'noopener' }, icon('external'), 'In Discord öffnen'),
    c.open && h('button', { class: 'btn', type: 'button', onclick: async () => {
      if (!confirm(`Gespräch mit ${chat.name} beenden? Die Person bekommt den Verlauf als Direktnachricht.`)) return;
      try { showBetaChat(await api('/api/beta/team', { userId: chat.id, action: 'endtalk' }), true); toast('Gespräch beendet.'); } catch (e) { toast(e.message); }
    } }, icon('lock'), 'Gespräch beenden'),
    !c.open && c.messages.length > 0 && h('span', { class: 'muted small' }, 'Beendet. Eine neue Nachricht startet ein neues Gespräch.')].filter(Boolean));
  if (bottom) chat.log.scrollTop = chat.log.scrollHeight;
}
async function loadBetaChat(id) {
  try { showBetaChat(await api(`/api/beta/team?chat=${id}`)); } catch (e) { if (BT.chat?.id === id) BT.chat.log.replaceChildren(h('p', { class: 'muted small' }, e.message)); }
}
function toggleBetaChat(a) {
  BT.chat = BT.chat?.id === a.id ? null : betaChatBox(a);
  renderBeta();
  if (BT.chat) { loadBetaChat(a.id); BT.chat.ta.focus(); }
}

const NOBODY = { id: '', name: 'Niemand', icon: 'x' };
const leadPicker = (d, id, label, onPick) => {
  const m = d.team.find((x) => x.id === id);
  return personPicker({ people: d.team.map((p) => ({ ...p, tag: p.load ? `${p.tag} · betreut ${p.load}` : p.tag })), label, cls: 'btn picker-field', extra: NOBODY, onPick,
    content: m ? [avatar(m, 'xs'), h('span', {}, m.name)] : [icon('users'), h('span', { class: 'muted' }, 'Teammitglied wählen')] });
};
function renderBeta() {
  const d = BT.data;
  if (!d) return;
  for (const id of ['#bt-slots-form', '#bt-draw', '#bt-reports-card', '#bt-who']) $(id).hidden = !d.full;
  if (!d.full) $('#demo-access').hidden = true;
  $('#bt-list-hint').textContent = d.full
    ? 'Annehmen vergibt die Rolle Beta-Tester. Sind alle Plätze belegt, kommt die Person auf die Warteliste. Den Grund bekommt die Person mit der Direktnachricht. Wer zuständig ist, entscheidet über seine Bewerbungen und schreibt mit den Leuten.'
    : 'Diese Bewerbungen sind dir zugeteilt. Du entscheidest darüber und schreibst mit den Leuten. Annehmen vergibt die Rolle Beta-Tester, sind alle Plätze belegt, kommt die Person auf die Warteliste.';
  for (const k of Object.keys(d.labels)) $(`#bt-${k}`).textContent = String(d.counts[k]);
  if (d.full) renderBetaLead(d);
  renderBetaList(d);
}
function renderBetaLead(d) {
  if (!d.team.some((m) => m.id === BT.drawLead)) BT.drawLead = '';
  $('#bt-draw-lead').replaceChildren(leadPicker(d, BT.drawLead, 'Ausgeloste zuteilen an', (id) => { BT.drawLead = id; renderBetaLead(d); }));
  const busy = d.team.filter((m) => d.apps.some((a) => a.lead?.id === m.id));
  $('#bt-who').replaceChildren(...[['', 'Alle Zuständigen'], ['mine', 'Mir zugeteilt'], ['none', 'Noch nicht zugeteilt'], ...busy.map((m) => [m.id, m.name])].map(([v, l]) => h('option', { value: v }, l)));
  $('#bt-who').value = BT.who;
  if ($('#bt-who').selectedIndex < 0) $('#bt-who').value = BT.who = '';
  $('#bt-draw-text').textContent = `Im Lostopf: ${d.pool} (offene Bewerbungen und Warteliste). Schon ausgelost und noch ohne Zustimmung: ${d.reserved}.`;
  $('#bt-slots-text').textContent = d.slots
    ? `${d.testers} von ${d.slots} Plätzen belegt, ${d.free} frei.${d.free && d.counts.warteliste ? ` Auf der Warteliste: ${d.counts.warteliste}. Nimm sie in der Reihenfolge an, wie sie dort stehen.` : ''}`
    : `${d.testers} Beta-Tester, Plätze unbegrenzt. Mit einer Zahl kommen weitere Bewerbungen auf die Warteliste, sobald alles belegt ist.`;
  $('#bt-report-chips').replaceChildren(...Object.entries(d.statuses).map(([k, label]) => h('span', { class: `dev-chip ${{ doing: 'doing', confirmed: 'doing', fixed: 'done', rejected: 'done' }[k] ?? ''}` }, h('strong', {}, String(d.reports.filter((r) => r.status === k).length)), label)));
  $('#bt-reports').replaceChildren(...(d.reports.length ? d.reports.slice(0, 50).map((r) => h('div', { class: 'bt-report' },
    h('span', { class: 't-num' }, `#${r.num}`), h('span', { class: 'dev-tag' }, r.kind === 'idea' ? 'Idee' : 'Fehler'), h('strong', {}, r.title),
    h('span', { class: `status ${BT_CLS[r.status]}` }, d.statuses[r.status]), h('span', { class: 'muted small' }, [r.byName, r.version && `Version ${r.version}`, rel(r.updatedAt)].filter(Boolean).join(' · '))))
    : [h('p', { class: 'muted small' }, 'Noch keine Meldungen aus dem Beta-Portal.')]));
}
function renderBetaList(d) {
  const whoOk = (a) => !d.full || !BT.who || (BT.who === 'mine' ? a.mine : BT.who === 'none' ? !a.lead && a.status !== 'abgelehnt' : a.lead?.id === BT.who);
  const apps = d.apps.filter(whoOk);
  $('#bt-tabs').replaceChildren(...[...Object.entries(d.labels), ['all', 'Alle']].map(([k, label]) => h('button', {
    class: 'tab', type: 'button', role: 'tab', 'aria-selected': String(BT.tab === k), onclick: () => { BT.tab = k; renderBeta(); },
  }, label, h('span', { class: 'tab-count' }, String(k === 'all' ? apps.length : apps.filter((a) => a.status === k).length)))));
  const list = apps.filter((a) => (BT.tab === 'all' || a.status === BT.tab) && (!BT.q || `${a.name} ${a.setup ?? ''} ${a.why ?? ''}`.toLowerCase().includes(BT.q)));
  $('#bt-list').replaceChildren(...(list.length ? list.map((a) => {
    const open = a.status === 'offen' || a.status === 'warteliste';
    const chatOpen = BT.chat?.id === a.id;
    const reason = h('textarea', { rows: '1', maxlength: '500', placeholder: 'Grund oder Hinweis an die Person (optional)', 'aria-label': `Grund für ${a.name}` });
    return h('article', { class: 'card beta-item' },
      h('div', { class: 'beta-item-head' }, avatar(a), h('strong', {}, a.name),
        a.pos ? h('span', { class: 'dev-tag' }, `Platz ${a.pos}`) : null,
        h('button', { class: 'btn btn-icon', type: 'button', title: 'Discord-ID kopieren', 'aria-label': `Discord-ID von ${a.name} kopieren`, onclick: () => copyText(a.id, `Discord-ID von ${a.name} kopiert.`) }, icon('copy')),
        h('span', { class: `status ${BT_CLS[a.status]}` }, d.labels[a.status]),
        a.url && h('a', { class: 'btn btn-icon', href: a.url, target: '_blank', rel: 'noopener', title: 'In Discord ansehen', 'aria-label': 'In Discord ansehen' }, icon('external'))),
      h('p', { class: 'muted small' }, [`Beworben ${rel(a.at)}`,
        a.byName && `${a.status === 'warteliste' ? 'auf die Warteliste gesetzt' : d.labels[a.status].toLowerCase()} von ${a.byName} ${rel(a.decidedAt)}`].filter(Boolean).join(' · ')),
      a.reason ? h('p', { class: 'beta-note' }, `Grund: ${a.reason}`) : null,
      a.setup ? h('details', { class: 'bt-answers' }, h('summary', {}, 'Angaben ansehen'),
        h('h4', {}, 'Setup'), h('p', { class: 'beta-text' }, a.setup), h('h4', {}, 'Warum testen'), h('p', { class: 'beta-text' }, a.why), h('h4', {}, 'Zeit'), h('p', { class: 'beta-text' }, a.time))
        : h('p', { class: 'muted small' }, 'Ältere Bewerbung: Die Angaben stehen nur in #team-beta-anfragen.'),
      a.status === 'abgelehnt' && !a.chat ? null : h('div', { class: 'bt-lead' },
        d.full && a.status !== 'abgelehnt' ? h('div', { class: 'bt-lead-pick' }, h('span', { class: 'muted small' }, 'Zuständig'), leadPicker(d, a.lead?.id, `Bewerbung von ${a.name} zuteilen`, (id) => betaAssign(a, id)))
          : a.lead && d.full ? h('span', { class: 'muted small' }, `Zuständig: ${a.lead.name}`) : null,
        h('button', { class: 'btn', type: 'button', 'aria-expanded': String(chatOpen), 'aria-controls': chatOpen ? `bt-chat-${a.id}` : null, onclick: () => toggleBetaChat(a) }, icon('inbox'), chatOpen ? 'Gespräch schließen' : a.chat ? 'Gespräch ansehen' : 'Schreiben')),
      chatOpen ? BT.chat.box : null,
      a.status === 'ausgelost' ? h('div', { class: 'bt-actions' },
        h('span', { class: 'muted small' }, a.nda ? `Geheimhaltung bestätigt ${rel(a.nda)}` : 'Geheimhaltung noch nicht bestätigt'),
        a.nda ? d.ndaPdf && h('a', { class: 'btn', href: `/api/beta/nda?user=${a.id}` }, icon('download'), 'PDF') : h('button', { class: 'btn', type: 'button', onclick: () => betaDecide(a, 'remind', '') }, icon('bell'), 'Erinnern'),
        h('button', { class: 'btn btn-danger', type: 'button', onclick: () => betaDecide(a, 'decline', reason.value) }, icon('x'), 'Zurückziehen')) :
      open ? h('div', { class: 'bt-actions' }, reason,
        h('button', { class: 'btn btn-primary', type: 'button', onclick: () => betaDecide(a, 'accept', reason.value) }, icon('check'), 'Annehmen'),
        a.status === 'offen' ? h('button', { class: 'btn', type: 'button', onclick: () => betaDecide(a, 'wait', reason.value) }, icon('clock'), 'Warteliste') : null,
        h('button', { class: 'btn btn-danger', type: 'button', onclick: () => betaDecide(a, 'decline', reason.value) }, icon('x'), 'Ablehnen')) : null);
  }) : [empty('flask', 'Keine Bewerbungen', BT.q || BT.tab !== 'all' ? 'Für diesen Filter gibt es nichts.' : 'Bewerbungen aus #beta-bewerbung erscheinen hier.')]));
}

const APP_STATUS = { offen: 'Offen', angenommen: 'Angenommen', abgelehnt: 'Abgelehnt' };
async function loadApps() {
  loading('#apps-list');
  let list;
  try { list = await api('/api/applications'); } catch (e) { return toast(e.message); }
  $('#apps-list').replaceChildren(...(list.length ? list.map((a) => h('div', { class: 'card app-row' },
    h('div', { class: 'app-row-main' },
      h('strong', {}, `#${a.num} ${a.name}`),
      h('span', { class: 'muted' }, `${a.position} · ${a.age} Jahre · ${new Date(a.at).toLocaleDateString('de-DE')} · ${APP_STATUS[a.status] ?? a.status}`)),
    h('div', { class: 'app-actions' },
      h('a', { class: 'btn', href: `/bewerbung/${a.num}`, target: '_blank', rel: 'noopener' }, icon('external'), 'Online ansehen'),
      h('a', { class: 'btn', href: `/bewerbung/${a.num}?pdf` }, icon('download'), 'PDF'))))
    : [h('p', { class: 'muted' }, 'Gerade sind keine Bewerbungen online. Ältere PDFs liegen in #team-bewerbungen.')]));
}

async function loadTeam() {
  loading('#team-list');
  try { T.data = await api('/api/team'); } catch (e) { return toast(e.message); }
  const d = T.data;
  $('#team-hint').hidden = d.membersIntent;
  $('#team-hint').textContent = 'Die Liste zeigt nur Mitglieder, die der Bot gerade kennt. Für alle Mitglieder im Discord Developer Portal unter Bot den „Server Members Intent“ einschalten.';
  $('#team-role').replaceChildren(h('option', { value: '' }, 'Alle Rollen'), ...d.roles.filter((r) => d.team.some((m) => m.roles.includes(r.key))).map((r) => h('option', { value: r.key }, r.name)));
  $('#team-role').value = d.roles.some((r) => r.key === T.role) ? T.role : '';
  renderGrantPick();
  const sel = $('#grant-role');
  const keep = sel.value;
  sel.replaceChildren(...d.grantable.map((k) => h('option', { value: k }, role(k).name)));
  if (d.grantable.includes(keep)) sel.value = keep;
  $('#grant').hidden = !d.grantable.length;
  $('#server-card').hidden = !d.canServer;
  $('#away-form').hidden = !d.canAway;
  if (d.canAway) renderAwayPick();
  renderAway();
  renderVoiceTime();
  syncAnnounce();
  renderTeam();
}

// Mitglied für „Rolle vergeben“: Auswahl mit Suche und Profilbild statt Textfeld
function renderGrantPick() {
  const p = T.data.people.find((x) => x.id === T.pick);
  $('#grant-pick').replaceChildren(personPicker({ people: T.data.people, label: 'Mitglied wählen', cls: 'btn picker-field',
    content: p ? [avatar(p, 'xs'), h('span', {}, p.name), h('span', { class: 'muted small' }, `@${p.tag}`)] : [icon('search'), h('span', { class: 'muted' }, 'Mitglied suchen')],
    onPick: (id) => { T.pick = id; renderGrantPick(); } }));
}

// Verkünden nur bei Team-Rollen (Partner, Beta usw. werden still vergeben)
function syncAnnounce() {
  const team = !!role($('#grant-role').value)?.team;
  $('#grant-announce').disabled = !team;
  $('#grant-announce').checked = team;
}

function renderTeam() {
  const d = T.data;
  if (!d) return;
  const q = T.query.replace(/^@/, '');
  const roleNames = (m) => m.roles.map((k) => role(k)?.name ?? '').join(' ');
  const list = d.team.filter((m) => (!T.role || m.roles.includes(T.role)) && (!q || `${m.name} ${m.tag} ${roleNames(m)}`.toLowerCase().includes(q)))
    .sort((a, b) => a.name.localeCompare(b.name, 'de'));
  const topKey = (m) => m.roles.find((k) => role(k)?.team);
  const groups = d.roles.filter((r) => r.team).map((r) => [r, list.filter((m) => topKey(m) === r.key)]).filter(([, ms]) => ms.length);
  // Beim ersten Laden: große Gruppen zu, damit man den Aufbau des Teams auf einen Blick sieht
  if (!T.seen) { T.seen = true; for (const [r, ms] of groups) if (ms.length > 20) T.closed.add(r.key); }
  $('#team-count').textContent = T.query || T.role ? `${list.length} von ${d.team.length}` : `${d.team.length} im Team`;
  // Gruppen zum Auf- und Zuklappen; bei Suche oder Filter immer offen
  $('#team-list').replaceChildren(...(groups.length
    ? groups.map(([r, ms]) => {
      const g = h('details', { class: 'group', open: T.closed.has(r.key) && !q && !T.role ? null : '' },
        h('summary', {}, tint(h('div', { class: 'group-head' }, icon('chevron'), h('span', { class: 'role-dot', 'aria-hidden': 'true' }),
          h('span', { class: 'gname' }, r.name), h('span', { class: 'tab-count' }, String(ms.length))), r)),
        ...ms.map(memberRow));
      g.addEventListener('toggle', () => { if (!q && !T.role) T.closed[g.open ? 'delete' : 'add'](r.key); });
      return g;
    })
    : [empty('users', T.query || T.role ? 'Niemand gefunden' : 'Noch kein Team', T.query || T.role ? 'Versuche einen anderen Namen oder Filter.' : 'Vergib rechts die erste Team-Rolle.')]));
}

// ---------- Abwesend: wer sich abgemeldet hat (oder abgemeldet wurde), mit Formular für Founder, Discord Manager und Admins ----------
const dayText = (ms) => new Date(ms).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' });
const awayOf = (id) => T.data?.away?.find((a) => a.id === id);
function awayChip(a) {
  return h('span', { class: `away-chip${a.now ? '' : ' later'}`, title: [a.reason && `Grund: ${a.reason}`, a.by && `Eingetragen von ${a.by}`].filter(Boolean).join('\n') || null },
    icon('clock'), a.now ? `abwesend bis ${dayText(a.until)}` : `ab ${dayText(a.from)} abwesend`);
}
const hm = (ms) => { const m = Math.round(ms / 60000); return m < 60 ? `${m} Min.` : `${Math.floor(m / 60)} Std. ${m % 60} Min.`; };
function renderVoiceTime() {
  const list = T.data.voice ?? [];
  $('#voice-times').replaceChildren(...(list.length ? list.map((v) => {
    const m = T.data.people.find((p) => p.id === v.id) ?? { name: v.name ?? 'Ehemalig', tag: '' };
    return h('div', { class: 'away-row' }, avatar(m, 'xs'),
      h('div', { class: 'away-main' }, h('strong', {}, m.name), h('span', { class: 'muted small' }, `insgesamt ${hm(v.total)}${v.now ? ' · gerade im Sprachchat' : ''}`)),
      h('strong', { class: 'small' }, hm(v.week)));
  }) : [h('p', { class: 'muted small' }, 'Noch war niemand im Sprachchat, seit der Bot mitzählt.')]));
}
function renderAway() {
  const list = T.data.away ?? [];
  $('#away-list').replaceChildren(...(list.length ? list.map((a) => {
    const m = T.data.people.find((p) => p.id === a.id) ?? { name: a.name, tag: '' };
    return h('div', { class: 'away-row' }, avatar(m, 'xs'),
      h('div', { class: 'away-main' }, h('strong', {}, a.name),
        h('span', { class: 'muted small' }, `${a.now ? 'bis' : `${dayText(a.from)} bis`} ${dayText(a.until)}${a.reason ? ` · ${a.reason}` : ''}`)),
      T.data.canAway && h('button', { class: 'btn btn-sm', type: 'button', title: a.now ? 'Abmeldung beenden, die Person ist wieder da' : 'Geplante Abmeldung löschen', onclick: (e) => endAwayFor(a, e.currentTarget) }, a.now ? 'Wieder da' : 'Löschen'));
  }) : [h('p', { class: 'muted small' }, 'Gerade ist niemand abgemeldet.')]));
}
function renderAwayPick() {
  const people = T.data.people.filter((p) => T.data.team.some((m) => m.id === p.id)); // nur wer im Team ist
  const p = people.find((x) => x.id === T.awayPick);
  $('#away-pick').replaceChildren(personPicker({ people, label: 'Mitglied wählen', cls: 'btn picker-field',
    content: p ? [avatar(p, 'xs'), h('span', {}, p.name), h('span', { class: 'muted small' }, `@${p.tag}`)] : [icon('search'), h('span', { class: 'muted' }, 'Mitglied suchen')],
    onPick: (id) => { T.awayPick = id; renderAwayPick(); } }));
}
async function saveAway(e) {
  e.preventDefault();
  if (!T.awayPick) return toast('Bitte zuerst ein Mitglied wählen.');
  const btn = e.submitter ?? $('#away-form button[type=submit]');
  btn.disabled = true;
  try {
    const r = await api('/api/team/away', { userId: T.awayPick, from: $('#away-from').value, until: $('#away-until').value, reason: $('#away-reason').value });
    const name = T.data.people.find((p) => p.id === T.awayPick)?.name;
    T.data.away = r.away;
    T.awayPick = null;
    $('#away-form').reset();
    renderAwayPick();
    renderAway();
    renderTeam();
    toast(`${name} ist abgemeldet. Hinweis in #team-chat gesendet.`);
  } catch (err) {
    toast(err.message);
  } finally {
    btn.disabled = false;
  }
}
async function endAwayFor(a, btn) {
  btn.disabled = true;
  try {
    T.data.away = (await api('/api/team/away/end', { userId: a.id })).away;
    renderAway();
    renderTeam();
    toast(a.now ? `${a.name} ist wieder da.` : `Abmeldung von ${a.name} gelöscht.`);
  } catch (err) {
    toast(err.message);
    btn.disabled = false;
  }
}

function memberRow(m) {
  const away = awayOf(m.id);
  return h('div', { class: 'member' }, avatar(m, 'sm'),
    h('div', { class: 'member-main' }, h('strong', {}, m.name), away ? awayChip(away) : h('span', { class: 'muted small' }, `@${m.tag}`)),
    h('div', { class: 'member-roles' }, m.roles.map((k) => roleChip(k, m))));
}

function roleChip(k, member) {
  const r = role(k);
  if (!r) return null;
  const chip = tint(h('span', { class: 'role-chip' }, h('span', { class: 'role-dot', 'aria-hidden': 'true' }), r.name), r);
  if (T.data.grantable.includes(k)) chip.append(removeButton(member, r));
  return chip;
}

function removeButton(member, r) {
  let armed;
  const b = h('button', { class: 'chip-x', type: 'button', title: `${r.name} entfernen`, 'aria-label': `${r.name} von ${member.name} entfernen` }, icon('x'));
  b.addEventListener('click', async () => {
    if (!armed) { // zweiter Klick bestätigt
      b.classList.add('armed');
      toast(`Zum Entfernen von ${r.name} erneut klicken.`);
      armed = setTimeout(() => { armed = null; b.classList.remove('armed'); }, 3500);
      return;
    }
    clearTimeout(armed);
    b.disabled = true;
    try {
      const res = await api('/api/team/role', { userId: member.id, role: r.key, add: false });
      toast(`${r.name} von ${member.name} entfernt.${res.leftTeam ? ` Nicht mehr im Team${res.announced ? ', Abschied in #team-updates verkündet' : ''}.` : ''}`);
      await loadTeam();
    } catch (e) {
      toast(e.message);
      b.disabled = false;
    }
  });
  return b;
}

async function grant(e) {
  e.preventDefault();
  const p = T.data.people.find((x) => x.id === T.pick);
  if (!p) return toast('Bitte zuerst ein Mitglied wählen.');
  const key = $('#grant-role').value;
  const btn = e.submitter;
  btn.disabled = true;
  try {
    const r = await api('/api/team/role', { userId: p.id, role: key, add: true, announce: $('#grant-announce').checked });
    toast(`${p.name} hat jetzt ${role(key).name}.${r.announced ? ' In #team-updates verkündet.' : ''}`);
    T.pick = null;
    await loadTeam();
  } catch (err) {
    toast(err.message);
  } finally {
    btn.disabled = false;
  }
}

async function serverUpdate(e) {
  const b = e.currentTarget;
  const text = b.lastChild;
  b.disabled = true;
  text.textContent = 'Läuft …';
  try {
    const { notes } = await api('/api/server/update', {});
    $('#server-notes').hidden = !notes.length;
    $('#server-notes').replaceChildren(...notes.map((n) => h('li', {}, n)));
    toast(notes.length ? 'Server aktualisiert, siehe Hinweise.' : 'Server aktualisiert.');
    await loadTeam();
  } catch (err) {
    toast(err.message);
  } finally {
    b.disabled = false;
    text.textContent = 'Server aktualisieren';
  }
}

boot();

// ---------- Teamdaten (nur mit "Rollen verwalten": Founder, Discord Manager, Management) ----------
const DSTATUS = { checked: 'Geprüft', unchecked: 'Nicht bestätigt', missing: 'Fehlt' };
const DFILTERS = [['all', 'Alle'], ['checked', 'Geprüft'], ['unchecked', 'Nicht bestätigt'], ['missing', 'Fehlt']];
const LAST = '￿'; // leere Angaben beim Sortieren ans Ende
const COLS = [ // [Schlüssel, Überschrift, Sortierwert]
  ['name', 'Mitglied', (r) => r.name.toLowerCase()],
  ['real', 'Name', (r) => `${r.firstName} ${r.lastName}`.trim().toLowerCase() || LAST],
  ['role', 'Rolle', (r) => r.role?.rank ?? 99],
  ['age', 'Alter', (r) => r.age ?? 999],
  ['availability', 'Verfügbarkeit', (r) => r.availability.toLowerCase() || LAST],
  ['languages', 'Sprachen', (r) => r.languages.toLowerCase() || LAST],
  ['since', 'Im Team seit', (r) => r.since ?? Infinity],
  ['status', 'Status', (r) => ({ missing: 0, unchecked: 1, checked: 2 })[r.status]],
];
const D = { data: null, filter: 'all', role: '', query: '', sort: 'role', dir: 1, armed: null, edit: null };

function setupData() {
  $('#views [data-view="data"]').hidden = false;
  $('#data-tabs').append(...DFILTERS.map(([key, text]) => h('button', {
    class: 'tab', role: 'tab', type: 'button', 'data-filter': key, 'aria-selected': String(D.filter === key),
    onclick: () => { D.filter = key; renderData(); },
  }, text, h('span', { class: 'tab-count' }, '0'))));
  $('#data-cols').append(...COLS.map(([key, text]) => h('th', { scope: 'col', 'data-col': key, 'aria-sort': 'none' },
    h('button', { class: 'th-btn', type: 'button', onclick: () => { D.dir = D.sort === key ? -D.dir : 1; D.sort = key; renderData(); } }, text, icon('sort')))));
  $('#data-search').addEventListener('input', (e) => { D.query = e.target.value.trim().toLowerCase(); renderData(); });
  $('#data-role').addEventListener('change', (e) => { D.role = e.target.value; renderData(); });
  $('#data-request').addEventListener('click', requestData);
  $('#df-cancel').addEventListener('click', () => $('#data-dialog').close());
  $('#data-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('#df-save').disabled = true;
    try {
      const rows = await api('/api/team/data/edit', { userId: D.edit.id, firstName: $('#df-first').value, lastName: $('#df-last').value,
        age: $('#df-age').value, availability: $('#df-avail').value, languages: $('#df-lang').value, nick: $('#df-nick').value });
      D.data = { ...D.data, ...rows };
      $('#data-dialog').close();
      toast(rows.warning ?? `Teamdaten von ${D.edit.name} gespeichert.`);
      renderData();
    } catch (err) { toast(err.message); } finally { $('#df-save').disabled = false; }
  });
}
function editData(r) {
  D.edit = r;
  $('#data-form-title').textContent = `Teamdaten von ${r.name} ändern`;
  $('#df-first').value = r.firstName; $('#df-last').value = r.lastName; $('#df-age').value = r.age ?? '';
  $('#df-avail').value = r.availability; $('#df-lang').value = r.languages; $('#df-nick').value = r.nick ?? '';
  $('#df-nick').placeholder = r.firstName || 'Vorname';
  $('#data-dialog').showModal();
  $('#df-first').focus();
}

async function loadData() {
  loading('#data-rows');
  try { D.data = await api('/api/team/data'); } catch (e) { return toast(e.message); }
  const roles = [...new Map(D.data.rows.filter((r) => r.role).map((r) => [r.role.name, r.role])).values()].sort((a, b) => a.rank - b.rank);
  const sel = $('#data-role');
  sel.replaceChildren(h('option', { value: '' }, 'Alle Rollen'), ...roles.map((r) => h('option', { value: r.name }, r.name)));
  if (!roles.some((r) => r.name === D.role)) D.role = '';
  sel.value = D.role;
  $('#data-act-th')?.remove(); // Spalte für den Bearbeiten-Knopf, nur wer ändern darf
  if (D.data.canEdit) $('#data-cols').append(h('th', { id: 'data-act-th', scope: 'col', 'aria-label': 'Ändern' }));
  $('#data-hint').hidden = D.data.complete;
  $('#data-hint').textContent = 'Die Liste zeigt nur Teammitglieder, die der Bot gerade kennt. Für alle im Discord Developer Portal unter Bot den „Server Members Intent“ einschalten.';
  renderData();
}

function renderData() {
  const rows = D.data?.rows;
  if (!rows) return;
  for (const k of ['checked', 'unchecked', 'missing']) $(`#data-${k}`).textContent = rows.filter((r) => r.status === k).length;
  $('#data-total').textContent = rows.length;
  const base = rows.filter((r) => (!D.role || r.role?.name === D.role) && (!D.query ||
    [r.name, r.tag, r.firstName, r.lastName, r.role?.name, r.availability, r.languages, r.age].join(' ').toLowerCase().includes(D.query)));
  document.querySelectorAll('#data-tabs .tab').forEach((b) => {
    const k = b.dataset.filter;
    b.setAttribute('aria-selected', String(k === D.filter));
    b.querySelector('.tab-count').textContent = k === 'all' ? base.length : base.filter((r) => r.status === k).length;
  });
  const list = base.filter((r) => D.filter === 'all' || r.status === D.filter);
  const val = COLS.find(([k]) => k === D.sort)[2];
  list.sort((a, b) => { const x = val(a); const y = val(b); return (x < y ? -1 : x > y ? 1 : 0) * D.dir || a.name.localeCompare(b.name); });
  document.querySelectorAll('#data-cols th').forEach((th) => th.setAttribute('aria-sort', th.dataset.col !== D.sort ? 'none' : D.dir > 0 ? 'ascending' : 'descending'));
  const none = rows.length
    ? empty('search', 'Niemand gefunden', 'Suche oder Filter ändern.')
    : empty('users', 'Noch kein Team', 'Sobald jemand eine Team-Rolle hat, erscheint die Person hier.');
  $('#data-rows').replaceChildren(...(list.length ? list.map(dataRow) : [h('tr', {}, h('td', { colspan: String(COLS.length) }, none))]));
}

const dash = (v) => v || h('span', { class: 'dim' }, '–');
function dataRow(r) {
  return h('tr', {},
    h('td', {}, h('div', { class: 'who' }, avatar(r, 'sm'),
      h('div', { class: 'member-main' }, h('strong', {}, r.name), h('span', { class: 'muted small' }, `@${r.tag}`)))),
    h('td', {}, dash([r.firstName, r.lastName].filter(Boolean).join(' '))),
    h('td', {}, r.role ? tint(h('span', { class: 'role-chip' }, h('span', { class: 'role-dot', 'aria-hidden': 'true' }), r.role.name), r.role) : dash()),
    h('td', { class: 'num' }, dash(r.age && String(r.age))),
    h('td', { class: 'wrap' }, dash(r.availability)),
    h('td', { class: 'wrap' }, dash(r.languages)),
    h('td', {}, r.since ? h('span', { title: abs(r.since) }, new Date(r.since).toLocaleDateString('de-DE')) : dash()),
    h('td', {}, h('span', { class: `dstatus dstatus-${r.status}`, title: r.status === 'checked' ? `Geprüft am ${abs(r.at)}` : null },
      DSTATUS[r.status], r.status === 'checked' && h('span', { class: 'dim' }, ` · ${rel(r.at)}`))),
    D.data.canEdit && h('td', { class: 'data-act' }, h('button', { class: 'icon-btn data-edit', type: 'button', title: 'Teamdaten ändern', 'aria-label': `Teamdaten von ${r.name} ändern`, onclick: () => editData(r) }, icon('pencil'))));
}

// Pingt @Ayvo Team in #team-news, darum zweiter Klick zur Bestätigung
async function requestData(e) {
  const b = e.currentTarget;
  if (!D.armed) {
    b.classList.add('armed');
    toast('Die Erinnerung pingt @Ayvo Team in #team-news. Zum Senden erneut klicken.');
    D.armed = setTimeout(() => { D.armed = null; b.classList.remove('armed'); }, 4000);
    return;
  }
  clearTimeout(D.armed);
  D.armed = null;
  b.classList.remove('armed');
  b.disabled = true;
  try {
    const r = await api('/api/team/data/request', {});
    toast(`Erinnerung in #team-news gepostet. Noch offen: ${r.open} von ${r.total}.`);
  } catch (err) { toast(err.message); } finally { b.disabled = false; }
}

// ---------- Updates (Changelog in #updates) ----------
const UP = [['new', 'Neu', 'plus'], ['improved', 'Verbessert', 'trend'], ['fixed', 'Behoben', 'wrench'], ['removed', 'Entfernt', 'minus']];
const points = (id) => $(`#up-${id}`).value.split('\n').map((l) => l.replace(/^\s*[-*•]\s*/, '').trim()).filter(Boolean);
let upArmed = null;

function setupUpdates() {
  // Emoji landet im zuletzt benutzten Feld (Start: Neu)
  let last = $('#up-new');
  $('#update-form').addEventListener('focusin', (e) => { if (e.target.tagName === 'TEXTAREA') last = e.target; });
  const picker = emojiPicker(() => last);
  if (picker) $('#update-form .update-actions').prepend(picker);
  $('#update-form').addEventListener('input', () => { disarmUpdate(); previewUpdate(); });
  $('#update-form').addEventListener('submit', sendUpdate);
  $('#up-tpl-load').addEventListener('click', () => {
    const t = upTemplates.find((x) => x.id === $('#up-template').value);
    if (t && fillUpdate(t)) upTemplate = t.id;
  });
  $('#up-ai-go').addEventListener('click', async () => {
    const btn = $('#up-ai-go');
    btn.disabled = true;
    btn.lastChild.textContent = 'Ayvo AI schreibt …';
    try { if (fillUpdate(await api('/api/updates/ai', { text: $('#up-ai').value }))) toast('Ausgefüllt. Bitte prüfen.'); } catch (err) { toast(err.message); } finally {
      btn.disabled = false;
      btn.lastChild.textContent = 'Mit KI ausfüllen';
    }
  });
  previewUpdate();
}

let upTemplates = [];
let UP_EMOJIS = []; // [emoji, Stichwörter] vom Server, für die Vorschau
let upTemplate = null; // id der geladenen Vorlage, wird nach dem Veröffentlichen ausgeblendet
// Formular füllen; fragt nach, wenn schon etwas drinsteht. Leere Version bleibt wie sie ist.
function fillUpdate(f) {
  if (UP.some(([id]) => $(`#up-${id}`).value.trim()) && !confirm('Das Formular überschreiben?')) return false;
  if (f.version) $('#up-version').value = f.version;
  for (const [id] of UP) $(`#up-${id}`).value = f[id] ?? '';
  upTemplate = null;
  disarmUpdate();
  previewUpdate();
  return true;
}

async function loadTemplates() {
  try { upTemplates = (await api('/api/updates/templates')).list; } catch { upTemplates = []; }
  $('#up-tpl-box').hidden = !upTemplates.length;
  $('#up-template').replaceChildren(...upTemplates.map((t) => h('option', { value: t.id }, t.title || t.version)));
}

async function loadUpdates() {
  loadTemplates();
  loading('#up-list');
  let d;
  try { d = await api('/api/updates'); } catch (e) { return toast(e.message); }
  const on = new Set([...document.querySelectorAll('#up-targets input:checked')].map((x) => x.value));
  if (!$('#up-targets').children.length) on.add('changelog');
  $('#up-targets').replaceChildren(...(d.targets.length ? d.targets.map((t) => h('label', { class: 'check' },
    h('input', { type: 'checkbox', value: t.key, checked: on.has(t.key) }), `#${t.name}`))
    : [h('span', { class: 'muted small' }, 'Keine Kanäle gefunden. Erst /server update ausführen.')]));
  UP_EMOJIS = d.pointEmojis ?? [];
  previewUpdate();
  renderUpdates(d.list);
}

function renderUpdates(list) {
  $('#up-list').replaceChildren(...(list.length ? list.map((u) => h('li', {},
    h('a', { href: u.url, target: '_blank', rel: 'noopener' }, h('strong', {}, `Ayvo ${u.version}`), icon('external')),
    h('span', { class: 'muted small' }, u.by, ' · ', time(u.at), u.channels ? ` · ${u.channels.map((c) => `#${c}`).join(', ')}` : ''),
  )) : [h('li', { class: 'muted small' }, 'Noch nichts über das Panel oder /changelog veröffentlicht.')]));
}

// So ungefähr sieht es in Discord aus: Titel, dann je Bereich eine Überschrift mit Punkten.
function previewUpdate() {
  const version = $('#up-version').value.trim();
  const parts = UP.map(([id, label, ic]) => [label, ic, points(id), id]).filter(([, , p]) => p.length);
  // Wie im Bot (posts.js): passendes Emoji je Punkt, sonst das des Bereichs; ein Emoji vorn bleibt
  const section = { new: 'neu', improved: 'verbessert', fixed: 'behoben', removed: 'entfernt' };
  const auto = (l, id) => (/^(<a?:\w+:\d+>|:ayvo(_[a-z]+)?:)/.test(l) ? l
    : `:ayvo_${(UP_EMOJIS.find(([, p]) => new RegExp(p, 'i').test(l)) ?? [section[id]])[0]}: ${l}`);
  $('#up-preview').replaceChildren(
    h('strong', { class: 'preview-title' }, `Ayvo ${version || '…'}`),
    ...(parts.length ? parts.map(([label, ic, p, id]) => h('div', { class: 'preview-part' },
      h('span', { class: 'preview-head' }, icon(ic), label),
      h('ul', {}, p.map((l) => h('li', {}, emojify(withTags(auto(l, id)))))),
    )) : [h('p', { class: 'muted small' }, 'Trag links mindestens einen Punkt ein.')]),
  );
}

function disarmUpdate() {
  if (!upArmed) return;
  clearTimeout(upArmed);
  upArmed = null;
  $('#up-send').classList.remove('armed');
  $('#up-send').lastChild.textContent = 'In #updates veröffentlichen';
}

async function sendUpdate(e) {
  e.preventDefault();
  if (!$('#up-version').value.trim()) return toast('Bitte eine Version angeben.');
  if (!UP.some(([id]) => points(id).length)) return toast('Bitte mindestens einen Punkt eintragen.');
  if (!document.querySelector('#up-targets input:checked')) return toast('Bitte mindestens einen Kanal auswählen.');
  const btn = $('#up-send');
  // Erster Klick fragt nach: Der Post ist öffentlich und lässt sich im Panel nicht zurückholen.
  if (!upArmed) {
    btn.classList.add('armed');
    btn.lastChild.textContent = $('#up-ping').checked ? 'Wirklich mit Ping veröffentlichen?' : 'Wirklich veröffentlichen?';
    upArmed = setTimeout(disarmUpdate, 5000);
    return;
  }
  disarmUpdate();
  btn.disabled = true;
  try {
    const targets = [...document.querySelectorAll('#up-targets input:checked')].map((x) => x.value);
    const body = { version: $('#up-version').value, ping: $('#up-ping').checked, targets, template: upTemplate };
    for (const [id] of UP) body[id] = $(`#up-${id}`).value;
    const r = await api('/api/updates', body);
    $('#update-form').reset();
    upTemplate = null;
    loadTemplates();
    previewUpdate();
    renderUpdates(r.list);
    toast(`Update in ${targets.length} ${targets.length === 1 ? 'Kanal' : 'Kanälen'} veröffentlicht.`);
  } catch (err) {
    toast(err.message);
  } finally {
    btn.disabled = false;
  }
}

// ---------- Entwicklung: eigenes Dashboard mit Seitenleiste (Dashboard, Aufgaben, Meine Aufgaben, Kalender, Team) ----------
const TASK = { open: 'Offen', doing: 'In Arbeit', review: 'Review', done: 'Erledigt' };
const PRIO = { critical: 'Kritisch', high: 'Hoch', medium: 'Mittel', low: 'Niedrig' };
const DV = { data: null, mode: 'dash', tab: 'all', query: '', prio: '', who: '', month: null, day: null, edit: null, bq: '', bs: 'new', tq: '', trole: '', tsort: 'load' };
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => dayKey(new Date());
const overdue = (t) => t.due && t.status !== 'done' && t.due < today();
const dueText = (due) => (due ? new Date(`${due}T12:00`).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '–');

function setupDev() {
  for (const b of document.querySelectorAll('#dev-nav [data-mode]')) b.addEventListener('click', () => { DV.mode = b.dataset.mode; renderDev(); });
  $('#dev-search').addEventListener('input', (e) => { DV.query = e.target.value.trim().toLowerCase(); renderDev(); });
  $('#dev-f-prio').append(...Object.entries(PRIO).map(([k, l]) => h('option', { value: k }, l)));
  $('#dev-prio-in').append(...Object.entries(PRIO).map(([k, l]) => h('option', { value: k }, l)));
  $('#dev-f-prio').addEventListener('change', (e) => { DV.prio = e.target.value; renderDev(); });
  $('#dev-new').addEventListener('click', () => openTask(null));
  $('#dev-cancel').addEventListener('click', () => $('#task-dialog').close());
  $('#tv-close').addEventListener('click', () => $('#task-view').close());
  $('#dev-check-add').addEventListener('click', () => { $('#dev-checks').append(checkRow({ text: '', done: false })); $('#dev-checks').lastChild.querySelector('input[type=text]').focus(); });
  $('#dev-form').addEventListener('submit', saveTask);
  const move = (n) => { const m = DV.month; DV.month = new Date(m.getFullYear(), m.getMonth() + n, 1); renderDev(); };
  $('#cal-prev').addEventListener('click', () => move(-1));
  $('#cal-next').addEventListener('click', () => move(1));
  $('#cal-today').addEventListener('click', () => { DV.month = null; DV.day = today(); renderDev(); });
}

async function loadDev() {
  if (!DV.data) loading('#dev-list');
  try { DV.data = await api('/api/dev'); renderDev(); } catch (e) { toast(e.message); }
}
async function devAction(body) {
  try { DV.data = await api('/api/dev', body); renderDev(); return true; } catch (e) { toast(e.message); return false; }
}

// Dialog: neue Aufgabe oder bearbeiten
function checkRow(c) {
  return h('div', { class: 'dev-check' },
    h('input', { type: 'checkbox', checked: c.done, 'aria-label': 'Erledigt' }),
    h('input', { type: 'text', maxlength: '200', value: c.text, placeholder: 'Unterpunkt', 'aria-label': 'Unterpunkt' }),
    h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Unterpunkt entfernen', onclick: (e) => e.currentTarget.parentElement.remove() }, icon('x')));
}
// Aufgabe ansehen: alles lesen (Beschreibung, Unterpunkte, wer, bis wann), bevor man sie übernimmt
function viewTask(t) {
  const d = DV.data;
  const mine = t.assignees.includes(d.me);
  const isDev = d.devs.some((x) => x.id === d.me);
  const name = (id) => d.devs.find((x) => x.id === id);
  const row = (label, ...value) => h('div', { class: 'tv-row' }, h('span', { class: 'muted small' }, label), h('div', {}, ...value));
  const done = t.checks.filter((c) => c.done).length;
  $('#tv-title').replaceChildren(h('span', { class: 'muted' }, `#${t.id} `), t.title);
  $('#tv-meta').replaceChildren(...[
    h('span', { class: `dev-status st-${t.status}` }, TASK[t.status]),
    h('span', { class: `dev-prio prio-${t.priority}` }, PRIO[t.priority]),
    t.area && h('span', { class: 'dev-tag' }, t.area)].filter(Boolean)); // replaceChildren nimmt false wörtlich
  $('#tv-body').replaceChildren(...[
    t.text ? h('p', { class: 'tv-text' }, t.text) : h('p', { class: 'muted' }, 'Keine Beschreibung.'),
    t.checks.length > 0 && h('div', { class: 'tv-checks' }, h('span', { class: 'muted small' }, `Unterpunkte (${done}/${t.checks.length} erledigt)`),
      h('ul', {}, ...t.checks.map((c) => h('li', { class: c.done ? 'is-done' : '' }, icon(c.done ? 'check' : 'dot'), c.text)))),
    row('Zuständig', ...(t.assignees.length ? t.assignees.map((id) => h('span', { class: 'dev-person-chip' }, name(id) ? avatar(name(id)) : null, name(id)?.name ?? 'Ehemalig')) : [h('span', { class: 'muted' }, 'Noch niemand')])),
    row('Fällig', h('span', { class: overdue(t) ? 'late' : '' }, dueText(t.due))),
    row('Angelegt', `${new Date(t.createdAt).toLocaleDateString('de-DE')}${t.byName ? ` von ${t.byName}` : ''}`)].filter(Boolean));
  const take = isDev && !mine && t.status !== 'done';
  $('#tv-actions').replaceChildren(...[
    h('button', { class: 'btn', type: 'button', onclick: () => $('#task-view').close() }, 'Schließen'),
    (d.lead || mine) && h('button', { class: 'btn', type: 'button', onclick: () => { $('#task-view').close(); openTask(t); } }, icon('pencil'), 'Bearbeiten'),
    take && h('button', { class: 'btn btn-primary', type: 'button', onclick: async (e) => {
      e.currentTarget.disabled = true;
      if (await devAction({ action: 'update', id: t.id, take: true })) { $('#task-view').close(); toast(`Du arbeitest jetzt an #${t.id}.`); } else e.currentTarget.disabled = false;
    } }, icon('claim'), 'Übernehmen')].filter(Boolean));
  $('#task-view').showModal();
}
function openTask(t) {
  const d = DV.data;
  DV.edit = t;
  $('#dev-form').reset();
  $('#dev-form-title').textContent = t ? `Aufgabe #${t.id} bearbeiten` : d.lead ? 'Neue Aufgabe' : 'Woran arbeitest du gerade?';
  $('#dev-title').value = t?.title ?? '';
  $('#dev-text').value = t?.text ?? '';
  $('#dev-prio-in').value = t?.priority ?? 'medium';
  $('#dev-due').value = t?.due ?? '';
  // Feste Bereiche; ein älterer eigener Bereich der Aufgabe bleibt wählbar
  const areas = [...(d.areas ?? []), ...(t?.area && !(d.areas ?? []).includes(t.area) ? [t.area] : [])];
  $('#dev-area').replaceChildren(h('option', { value: '' }, 'Kein Bereich'), ...areas.map((a) => h('option', { value: a }, a)));
  $('#dev-area').value = t?.area ?? '';
  $('#dev-checks').replaceChildren(...(t?.checks ?? []).map(checkRow));
  // Zuständige wählt die Leitung beim Anlegen; später über die Tabelle
  $('#dev-assign-field').hidden = !d.lead || !!t;
  $('#dev-ping-field').hidden = !d.lead || !!t;
  $('#dev-assign').replaceChildren(...d.devs.map((p) => h('label', { class: 'check dev-assign-person' }, h('input', { type: 'checkbox', value: p.id }), avatar(p), p.name)));
  $('#task-dialog').showModal();
  $('#dev-title').focus();
}
async function saveTask(e) {
  e.preventDefault();
  const title = $('#dev-title').value.trim();
  if (!title) return toast('Bitte einen Titel angeben.');
  const fields = {
    title, text: $('#dev-text').value, priority: $('#dev-prio-in').value, due: $('#dev-due').value || null, area: $('#dev-area').value,
    checks: [...document.querySelectorAll('#dev-checks .dev-check')].map((r) => ({ text: r.querySelector('input[type=text]').value, done: r.querySelector('input[type=checkbox]').checked })),
  };
  $('#dev-send').disabled = true;
  const t = DV.edit;
  const ok = t ? await devAction({ action: 'update', id: t.id, edit: true, ...fields })
    : await devAction({ action: 'create', ...fields, assignees: [...document.querySelectorAll('#dev-assign input:checked')].map((i) => i.value), ping: $('#dev-ping').checked });
  $('#dev-send').disabled = false;
  if (!ok) return;
  $('#task-dialog').close();
  toast(t ? 'Gespeichert.' : DV.data.lead ? 'Aufgabe angelegt und in #team-news gepostet.' : 'Eingetragen: Du arbeitest jetzt daran.');
}

function renderDev() {
  const d = DV.data;
  if (!d) return;
  const isDev = d.devs.some((x) => x.id === d.me);
  for (const b of document.querySelectorAll('#dev-nav [data-mode]')) b.toggleAttribute('aria-current', b.dataset.mode === DV.mode);
  $('#dev-new').hidden = !d.lead && !isDev;
  $('#dev-dash').hidden = DV.mode !== 'dash';
  $('#dev-tasks').hidden = DV.mode !== 'tasks' && DV.mode !== 'mine';
  $('#dev-cal').hidden = DV.mode !== 'calendar';
  $('#dev-team').hidden = DV.mode !== 'team';
  $('#dev-beta').hidden = DV.mode !== 'beta';
  $('#dev-beta-count').textContent = String((d.beta?.reports ?? []).filter((r) => r.status === 'new').length || '');
  $('#page-title').textContent = { dash: 'Entwicklung', tasks: 'Aufgaben', mine: 'Meine Aufgaben', calendar: 'Kalender', team: 'Entwickler-Team', beta: 'Beta-Feedback' }[DV.mode];
  if (DV.mode === 'dash') renderDevDash(d);
  if (DV.mode === 'tasks' || DV.mode === 'mine') renderDevTasks(d, isDev);
  if (DV.mode === 'calendar') renderCalendar(d);
  if (DV.mode === 'team') renderDevTeam(d);
  if (DV.mode === 'beta') renderDevBeta(d);
}

const devLabel = (text) => h('h3', { class: 'dev-label' }, text);
function chipStat(n, label, cls = '') { return h('span', { class: `dev-chip ${cls}` }, h('strong', {}, String(n)), label); }

function renderDevDash(d) {
  const hour = new Date().getHours();
  $('#dev-greet').replaceChildren(hour < 11 ? 'Guten Morgen, ' : hour < 18 ? 'Guten Tag, ' : 'Guten Abend, ', h('span', { class: 'chrome' }, d.name));
  $('#dev-date').textContent = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const done = d.tasks.filter((t) => t.status === 'done').length;
  const late = d.tasks.filter(overdue);
  $('#dev-chips').replaceChildren(chipStat(d.tasks.length, 'Aufgaben'), chipStat(d.tasks.filter((t) => t.status === 'doing').length, 'In Arbeit', 'doing'),
    chipStat(done, 'Erledigt', 'done'), chipStat(late.length, 'Überfällig', late.length ? 'late' : ''));
  // Ring: Anteil erledigt (SVG-Attribute, keine Inline-Styles wegen CSP)
  const pct = d.tasks.length ? Math.round((done / d.tasks.length) * 100) : 0;
  const R = 52; const C = 2 * Math.PI * R;
  const svg = `<svg viewBox="0 0 128 128" class="ring" aria-hidden="true"><circle cx="64" cy="64" r="${R}" class="ring-bg"/>${pct ? `<circle cx="64" cy="64" r="${R}" class="ring-fg" stroke-dasharray="${(C * pct) / 100} ${C}" transform="rotate(-90 64 64)"/>` : ''}</svg>`; // bei 0 % kein Punkt
  $('#dev-ring').innerHTML = svg;
  $('#dev-ring').append(h('div', { class: 'ring-text' }, h('strong', {}, `${pct} %`), h('span', { class: 'muted small' }, 'erledigt')));
  const openTasks = d.tasks.filter((t) => t.status !== 'done');
  const max = Math.max(1, ...Object.keys(PRIO).map((k) => openTasks.filter((t) => t.priority === k).length));
  $('#dev-prio').replaceChildren(...Object.entries(PRIO).map(([k, l]) => {
    const n = openTasks.filter((t) => t.priority === k).length;
    return h('div', { class: 'dev-bar' }, h('span', { class: 'muted small' }, l), h('progress', { class: `prio-${k}`, max: String(max), value: String(n) }), h('strong', {}, String(n)));
  }));
  // Nur die meistbeschäftigten zeigen, sonst zieht die lange Liste alle Karten in die Höhe; alle stehen unter Team
  const load = d.devs.map((p) => ({ p, n: openTasks.filter((t) => t.assignees.includes(p.id)).length })).sort((a, b) => b.n - a.n || a.p.name.localeCompare(b.p.name));
  const LOAD_MAX = 7;
  $('#dev-load').replaceChildren(...(load.length ? [...load.slice(0, LOAD_MAX).map(({ p, n }) =>
    h('div', { class: 'dev-load-row' }, avatar(p), h('strong', {}, p.name), h('span', { class: 'muted small' }, `${n} offen`))),
    load.length > LOAD_MAX && h('button', { class: 'dev-more linkish', type: 'button', onclick: () => { DV.mode = 'team'; renderDev(); } }, `Alle ${load.length} ansehen`, icon('next'))].filter(Boolean)
    : [h('p', { class: 'muted small' }, 'Noch niemand mit Entwickler-Rolle.')]));
  $('#dev-overdue').replaceChildren(...(late.length ? late.slice(0, 6).map((t) => h('button', { class: 'dev-line linkish', type: 'button', onclick: () => viewTask(t) },
    h('strong', {}, t.title), h('span', { class: 'late small' }, dueText(t.due)))) : [h('p', { class: 'muted small' }, 'Nichts überfällig.')]));
  $('#dev-latest').replaceChildren(...(d.latest ? [h('div', { class: 'dev-version' }, h('span', { class: 'dev-pill' }, d.latest.version || 'Update'),
    h('span', { class: 'muted small' }, new Date(d.latest.at).toLocaleDateString('de-DE'))), h('p', { class: 'muted small' }, `von ${d.latest.by}${d.latest.channels?.length ? ` in #${d.latest.channels.join(', #')}` : ''}`),
    d.latest.url && h('a', { href: d.latest.url, target: '_blank', rel: 'noopener noreferrer', class: 'dev-more' }, 'In Discord ansehen', icon('external'))]
    : [h('p', { class: 'muted small' }, 'Noch kein Update veröffentlicht.')]));
  const next = d.events.filter((e) => e.start > Date.now() - 36e5).slice(0, 5);
  $('#dev-events').replaceChildren(...(next.length ? next.map((e) => h('a', { class: 'dev-line', href: e.url, target: '_blank', rel: 'noopener noreferrer' },
    h('strong', {}, e.name), h('span', { class: 'muted small' }, new Date(e.start).toLocaleString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))))
    : [h('p', { class: 'muted small' }, 'Keine Termine. Mit /besprechung plant ihr eine Teambesprechung.')]));
}

function renderDevTasks(d, isDev) {
  const name = (id) => d.devs.find((x) => x.id === id);
  const who = name(DV.who);
  $('#dev-f-who').replaceChildren(personPicker({ people: d.devs, label: 'Nach Mitglied filtern', extra: { id: '', name: 'Alle Mitglieder', icon: 'users' },
    content: [who ? avatar(who) : icon('users'), who?.name ?? 'Alle Mitglieder', icon('chevron')], onPick: (id) => { DV.who = id; renderDev(); } }));
  $('#dev-f-who').hidden = DV.mode === 'mine';
  const base = d.tasks.filter((t) => (DV.mode !== 'mine' || t.assignees.includes(d.me)) && (!DV.prio || t.priority === DV.prio)
    && (DV.mode === 'mine' || !DV.who || t.assignees.includes(DV.who))
    && (!DV.query || `${t.title} ${t.text} ${t.area} #${t.id}`.toLowerCase().includes(DV.query)));
  const tabs = [['all', 'Alle'], ...Object.entries(TASK)];
  $('#dev-tabs').replaceChildren(...tabs.map(([k, l]) => h('button', { class: 'dev-tab', type: 'button', role: 'tab', 'aria-selected': String(DV.tab === k), onclick: () => { DV.tab = k; renderDev(); } },
    l, h('span', { class: 'tab-count' }, String(k === 'all' ? base.length : base.filter((t) => t.status === k).length)))));
  const order = { critical: 0, high: 1, medium: 2, low: 3 };
  const list = base.filter((t) => DV.tab === 'all' || t.status === DV.tab)
    .sort((a, b) => (a.status === 'done') - (b.status === 'done') || order[a.priority] - order[b.priority] || (a.due ?? '9').localeCompare(b.due ?? '9'));
  $('#dev-list').replaceChildren(...(list.length ? list.map((t) => {
    const mine = t.assignees.includes(d.me);
    const canEdit = d.lead || mine;
    const others = d.devs.filter((p) => !t.assignees.includes(p.id));
    const done = t.checks.filter((c) => c.done).length;
    return h('div', { class: `dev-row${overdue(t) ? ' is-late' : ''}`, role: 'row' },
      h('div', { class: 'dev-task', role: 'cell' },
        h('button', { class: 'linkish dev-title', type: 'button', title: 'Ansehen', onclick: () => viewTask(t) }, h('span', { class: 'muted' }, `#${t.id} `), t.title),
        h('div', { class: 'dev-tags' }, t.area && h('span', { class: 'dev-tag' }, t.area),
          t.checks.length > 0 && h('span', { class: `dev-tag${done === t.checks.length ? ' ok' : ''}` }, `${done}/${t.checks.length}`),
          t.text && h('span', { class: 'muted small dev-desc' }, t.text))),
      h('div', { role: 'cell' }, canEdit ? h('select', { class: `dev-status st-${t.status}`, 'aria-label': 'Status', onchange: (e) => devAction({ action: 'update', id: t.id, status: e.target.value }) },
        Object.entries(TASK).map(([k, l]) => h('option', { value: k, selected: k === t.status }, l))) : h('span', { class: `dev-status st-${t.status}` }, TASK[t.status])),
      h('span', { class: `dev-prio prio-${t.priority}`, role: 'cell' }, PRIO[t.priority]),
      h('div', { class: 'dev-who', role: 'cell' },
        ...(t.assignees.length ? t.assignees.map((id) => h('span', { class: 'dev-person-chip', title: name(id)?.name ?? 'Ehemalig' }, name(id) ? avatar(name(id)) : null, name(id)?.name ?? 'Ehemalig',
          d.lead && h('button', { class: 'chip-x', type: 'button', 'aria-label': `${name(id)?.name ?? 'Person'} entfernen`, onclick: () => devAction({ action: 'update', id: t.id, assignees: t.assignees.filter((x) => x !== id) }) }, icon('x'))))
          : [h('span', { class: 'muted small' }, '–')]),
        d.lead && others.length > 0 && personPicker({ people: others, cls: 'icon-btn dev-add', label: 'Jemanden zuweisen', content: icon('add'),
          onPick: (id) => devAction({ action: 'update', id: t.id, assignees: [...t.assignees, id] }) })),
      h('span', { class: `small ${overdue(t) ? 'late' : 'muted'}`, role: 'cell' }, dueText(t.due)),
      h('div', { class: 'dev-actions', role: 'cell' },
        isDev && !mine && t.status !== 'done' && h('button', { class: 'icon-btn', type: 'button', title: 'Ansehen und übernehmen', 'aria-label': 'Übernehmen', onclick: () => viewTask(t) }, icon('claim')),
        mine && h('button', { class: 'icon-btn', type: 'button', title: 'Abgeben', 'aria-label': 'Abgeben', onclick: () => devAction({ action: 'update', id: t.id, take: false }) }, icon('logout')),
        canEdit && h('button', { class: 'icon-btn', type: 'button', title: 'Bearbeiten', 'aria-label': 'Bearbeiten', onclick: () => openTask(t) }, icon('pencil')),
        d.lead && h('button', { class: 'icon-btn', type: 'button', title: 'Löschen', 'aria-label': 'Löschen', onclick: () => confirm(`Aufgabe #${t.id} „${t.title}“ löschen?`) && devAction({ action: 'delete', id: t.id }) }, icon('trash'))));
  }) : [empty('inbox', DV.mode === 'mine' ? 'Dir ist nichts zugewiesen' : 'Keine Aufgaben', DV.query || DV.prio || DV.who ? 'Für diesen Filter gibt es nichts.' : 'Neue Aufgaben legst du links an.')]));
}

function renderCalendar(d) {
  const now = new Date();
  DV.month ??= new Date(now.getFullYear(), now.getMonth(), 1);
  const m = DV.month;
  $('#cal-title').textContent = m.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
  const first = (m.getDay() + 6) % 7; // Montag zuerst
  const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  const items = (key) => [
    ...d.tasks.filter((t) => t.due === key).map((t) => ({ label: t.title, cls: overdue(t) ? 'late' : t.status === 'done' ? 'done' : '', task: t })),
    ...d.events.filter((e) => dayKey(new Date(e.start)) === key).map((e) => ({ label: e.name, cls: 'event', event: e })),
  ];
  const cells = [...Array(first)].map(() => h('div', { class: 'cal-cell empty' }));
  const weekOf = (n) => Math.floor((first + n - 1) / 7);
  const thisWeek = m.getFullYear() === now.getFullYear() && m.getMonth() === now.getMonth() ? weekOf(now.getDate()) : -1;
  for (let n = 1; n <= days; n++) {
    const key = dayKey(new Date(m.getFullYear(), m.getMonth(), n));
    const list = items(key);
    const week = weekOf(n) === thisWeek ? ` week${n === 1 || (first + n) % 7 === 1 ? ' w-first' : ''}${n === days || (first + n) % 7 === 0 ? ' w-last' : ''}` : ''; // laufende Woche als aktive Zeile
    cells.push(h('button', { class: `cal-cell${week}${key === today() ? ' today' : ''}${key === DV.day ? ' sel' : ''}`, type: 'button', onclick: () => { DV.day = key; renderDev(); } },
      h('span', { class: 'cal-n' }, String(n)),
      ...list.slice(0, 3).map((x) => h('span', { class: `cal-item ${x.cls}` }, x.label)),
      list.length > 3 && h('span', { class: 'muted small' }, `+${list.length - 3}`)));
  }
  $('#cal-grid').replaceChildren(...cells);
  if (!DV.day) return;
  const list = items(DV.day);
  $('#cal-day').replaceChildren(devLabel(new Date(`${DV.day}T12:00`).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })),
    ...(list.length ? list.map((x) => (x.event ? h('a', { class: 'dev-line', href: x.event.url, target: '_blank', rel: 'noopener noreferrer' }, h('strong', {}, x.label),
      h('span', { class: 'muted small' }, new Date(x.event.start).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })))
      : h('button', { class: 'dev-line linkish', type: 'button', onclick: () => viewTask(x.task) }, h('strong', {}, `#${x.task.id} ${x.label}`), h('span', { class: `small ${x.cls === 'late' ? 'late' : 'muted'}` }, TASK[x.task.status]))))
      : [h('p', { class: 'muted small' }, 'Nichts an diesem Tag.')]));
}

// Beta-Feedback: Meldungen aus dem Beta-Portal prüfen, beantworten, als Aufgabe übernehmen
function renderDevBeta(d) {
  const { reports, statuses } = d.beta ?? { reports: [], statuses: {} };
  if (!$('#dev-beta-search').dataset.ready) {
    $('#dev-beta-search').dataset.ready = '1';
    $('#dev-beta-search').addEventListener('input', (e) => { DV.bq = e.target.value.trim().toLowerCase().replace(/^#/, ''); renderDevBeta(DV.data); });
  }
  $('#dev-beta-tabs').replaceChildren(...[['all', 'Alle'], ...Object.entries(statuses)].map(([k, label]) => h('button', {
    class: 'tab', type: 'button', role: 'tab', 'aria-selected': String(DV.bs === k), onclick: () => { DV.bs = k; renderDevBeta(DV.data); },
  }, label, h('span', { class: 'tab-count' }, String(k === 'all' ? reports.length : reports.filter((r) => r.status === k).length)))));
  const list = reports.filter((r) => (DV.bs === 'all' || r.status === DV.bs)
    && (!DV.bq || String(r.num) === DV.bq || `${r.title} ${r.text} ${r.byName} ${r.version} ${r.device}`.toLowerCase().includes(DV.bq)));
  const save = (r, body) => devAction({ action: 'beta', num: r.num, ...body });
  $('#dev-beta-list').replaceChildren(...(list.length ? list.map((r) => {
    const note = h('textarea', { rows: '2', maxlength: '500', placeholder: 'Antwort an den Tester (sieht er im Beta-Portal)', 'aria-label': 'Antwort an den Tester' }, r.note ?? '');
    const status = h('select', { class: 'beta-status', 'aria-label': 'Status' }, Object.entries(statuses).map(([k, label]) => h('option', { value: k }, label)));
    status.value = r.status;
    status.addEventListener('change', () => save(r, { status: status.value }));
    return h('article', { class: 'card beta-item' },
      h('div', { class: 'beta-item-head' }, h('span', { class: 't-num' }, `#${r.num}`), h('span', { class: 'dev-tag' }, r.kind === 'idea' ? 'Idee' : 'Fehler'),
        h('strong', {}, r.title), h('label', { class: 'field' }, status)),
      h('p', { class: 'beta-text' }, r.text),
      h('p', { class: 'muted small' }, [r.byName, r.version && `Version ${r.version}`, r.device, rel(r.at)].filter(Boolean).join(' · ')),
      h('div', { class: 'beta-reply' }, h('label', { class: 'field' }, note),
        h('button', { class: 'btn', type: 'button', onclick: async () => { if (await save(r, { note: note.value })) toast('Antwort gespeichert.'); } }, icon('send'), 'Antwort speichern'),
        r.task ? h('span', { class: 'muted small' }, `Aufgabe #${r.task}`)
          : h('button', { class: 'btn', type: 'button', onclick: async () => { if (await save(r, { task: true })) toast('Als Aufgabe angelegt.'); } }, icon('plus'), 'Als Aufgabe')));
  }) : [empty('bug', 'Kein Beta-Feedback', DV.bq || DV.bs !== 'all' ? 'Für diesen Filter gibt es nichts.' : 'Meldungen aus dem Beta-Portal erscheinen hier.')]));
}

// Entwickler-Team als Tabelle: auch mit vielen Personen übersichtlich, Suche, Rollenfilter, Sortierung. Klick zeigt die Aufgaben der Person.
function renderDevTeam(d) {
  if (!$('#dev-team-search').dataset.ready) {
    $('#dev-team-search').dataset.ready = '1';
    $('#dev-team-search').addEventListener('input', (e) => { DV.tq = e.target.value.trim().toLowerCase().replace(/^@/, ''); renderDevTeam(DV.data); });
    $('#dev-team-role').addEventListener('change', (e) => { DV.trole = e.target.value; renderDevTeam(DV.data); });
    $('#dev-team-sort').addEventListener('change', (e) => { DV.tsort = e.target.value; renderDevTeam(DV.data); });
  }
  const ROLE = { devLead: 'Lead Developer', developer: 'Developer', devTrial: 'Dev-Trainee' };
  const stats = (p) => {
    const mine = d.tasks.filter((t) => t.assignees.includes(p.id));
    const by = (s) => mine.filter((t) => t.status === s).length;
    return { open: by('open'), doing: by('doing'), review: by('review'), done: by('done'), late: mine.filter(overdue).length, now: mine.find((t) => t.status === 'doing') };
  };
  const rows = d.devs.map((p) => ({ p, s: stats(p) }))
    .filter(({ p }) => (!DV.trole || p.role === DV.trole) && (!DV.tq || `${p.name} ${p.tag} ${ROLE[p.role] ?? ''}`.toLowerCase().includes(DV.tq)))
    .sort((a, b) => (DV.tsort === 'name' ? a.p.name.localeCompare(b.p.name, 'de')
      : DV.tsort === 'free' ? (a.s.open + a.s.doing) - (b.s.open + b.s.doing) || a.p.name.localeCompare(b.p.name, 'de')
        : (b.s.open + b.s.doing + b.s.review) - (a.s.open + a.s.doing + a.s.review) || a.p.name.localeCompare(b.p.name, 'de')));
  $('#dev-team-count').textContent = DV.tq || DV.trole ? `${rows.length} von ${d.devs.length}` : `${d.devs.length} im Entwickler-Team`;
  const num = (n, cls = '') => h('span', { class: `dev-num ${n ? cls : 'zero'}`, role: 'cell' }, String(n));
  $('#dev-people').replaceChildren(...(rows.length ? [
    h('div', { class: 'dev-trow dev-thead', role: 'row' }, ...['Person', 'Rolle', 'Offen', 'In Arbeit', 'Review', 'Erledigt', 'Überfällig', 'Gerade dran'].map((x) => h('span', { role: 'columnheader' }, x))),
    ...rows.map(({ p, s }) => h('button', { class: 'dev-trow', type: 'button', role: 'row', title: `Aufgaben von ${p.name} zeigen`,
      onclick: () => { DV.who = p.id; DV.mode = 'tasks'; renderDev(); } },
    h('span', { class: 'dev-tperson', role: 'cell' }, avatar(p, 'sm'), h('span', {}, h('strong', {}, p.name), h('span', { class: 'muted small' }, `@${p.tag}`))),
    h('span', { class: 'small muted', role: 'cell' }, ROLE[p.role] ?? ''),
    num(s.open), num(s.doing, 'doing'), num(s.review, 'review'), num(s.done), num(s.late, 'late'),
    h('span', { class: 'small dev-tnow', role: 'cell' }, s.now ? `#${s.now.id} ${s.now.title}` : h('span', { class: 'muted' }, 'nichts')))),
  ] : [empty('users', d.devs.length ? 'Niemand gefunden' : 'Noch kein Entwickler-Team', d.devs.length ? 'Versuche einen anderen Namen oder Filter.' : 'Noch niemand mit einer Entwickler-Rolle.')]));
}


// ---------- Beobachtung (nur Discord Manager) ----------
const OB = { people: [], sel: null, detail: null, roleReady: true, filter: 'alle', suche: '', zeigen: 150 };
// Art des Eintrags -> [Symbol, Farbe]
const OB_ART = { Nachricht: ['send', 'violet'], Knopf: ['check', 'blue'], Auswahl: ['sort', 'blue'], Formular: ['pencil', 'blue'], Befehl: ['code', 'orange'], Interaktion: ['dot', 'blue'], Sprachkanal: ['mic', 'green'], Seite: ['eye', 'grau'], Aktion: ['wrench', 'yellow'], Download: ['download', 'yellow'], Rolle: ['users', 'pink'], Status: ['shield', 'pink'] };
const OB_FILTER = [['alle', 'Alle', null], ['text', 'Nachrichten', ['Nachricht']], ['knopf', 'Knöpfe und Menüs', ['Knopf', 'Auswahl', 'Formular', 'Interaktion']], ['befehl', 'Befehle', ['Befehl']], ['panel', 'Panel', ['Seite', 'Aktion', 'Download']], ['sprache', 'Sprache', ['Sprachkanal']], ['status', 'Rollen und Status', ['Rolle', 'Status']]];
const obTag = (ms) => { const d = new Date(ms), t = (x) => x.toDateString(), g = new Date(); if (t(d) === t(g)) return 'Heute'; g.setDate(g.getDate() - 1); return t(d) === t(g) ? 'Gestern' : d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); };
const obUhr = (ms) => new Date(ms).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
const obWhen = (ms) => new Date(ms).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const obRel = (ms) => { const s = (Date.now() - ms) / 1000; if (s < 90) return 'gerade eben'; if (s < 5400) return `vor ${Math.round(s / 60)} min`; if (s < 86400) return `vor ${Math.round(s / 3600)} h`; return `vor ${Math.round(s / 86400)} Tagen`; };
async function loadObserve() {
  $('#view-observe').replaceChildren(h('p', { class: 'muted' }, 'Lade …'));
  try { const r = await api('/api/observe'); OB.people = r.people; OB.roleReady = r.roleReady; }
  catch (e) { $('#view-observe').replaceChildren(h('p', { class: 'muted' }, e.message)); return; }
  if (OB.sel && !OB.people.some((p) => p.id === OB.sel)) { OB.sel = null; OB.detail = null; }
  renderObserve();
}
function renderObserve() {
  const list = OB.people.length
    ? h('ul', { class: 'ob-list' }, ...OB.people.map((p) => h('li', {},
      h('button', { class: `ob-person${OB.sel === p.id ? ' active' : ''}`, type: 'button', onclick: () => selectObserve(p.id) },
        h('span', { class: `ob-dot${p.active ? ' on' : ''}`, 'aria-hidden': 'true' }),
        h('span', { class: 'ob-person-main' }, h('strong', {}, p.name ?? p.id), h('span', { class: 'muted small' }, `${p.count === 1 ? '1 Ereignis' : `${p.count.toLocaleString('de-DE')} Ereignisse`} · zuletzt ${obRel(p.lastAt)}`))))))
    : h('p', { class: 'muted' }, OB.roleReady ? 'Niemand wird gerade beobachtet. Gib jemandem im Discord die Rolle „Beobachtung“, oder trage unten eine ID ein.' : 'Die Rolle „Beobachtung“ gibt es noch nicht. Bitte /setup im Discord ausführen.');
  const add = h('form', { class: 'ob-add', onsubmit: addObserve },
    h('input', { name: 'id', inputmode: 'numeric', autocomplete: 'off', placeholder: 'Discord-ID beobachten', 'aria-label': 'Discord-ID beobachten' }),
    h('button', { class: 'btn btn-sm', type: 'submit' }, 'Rolle geben'));
  const left = h('div', { class: 'ob-side card' },
    h('p', { class: 'muted small' }, 'Sichtbar nur für dich. Die Rolle ist offen, die Person weiß also, dass sie beobachtet wird.'),
    list, OB.roleReady ? add : null,
    OB.people.length ? h('a', { class: 'btn ob-csv', href: '/api/observe/export.csv', download: '' }, icon('download'), 'Alles als CSV exportieren') : null);
  const right = h('div', { class: 'ob-main card' }, OB.detail ? obDetail() : h('p', { class: 'muted' }, 'Wähle links eine Person.'));
  $('#view-observe').replaceChildren(h('div', { class: 'ob-grid' }, left, right));
}
async function selectObserve(id) {
  OB.sel = id; OB.detail = null; OB.filter = 'alle'; OB.suche = ''; OB.zeigen = 150; renderObserve();
  try { OB.detail = await api(`/api/observe/${id}`); } catch (e) { toast(e.message); return; }
  renderObserve();
}
function obDetail() {
  const d = OB.detail;
  return h('div', { class: 'ob-detail' },
    h('div', { class: 'ob-head' },
      h('div', {}, h('strong', {}, d.name ?? d.id), h('p', { class: 'muted small' }, `ID ${d.id} · seit ${obWhen(d.since)} · ${d.active ? 'wird beobachtet' : 'beendet'}`)),
      h('div', { class: 'ob-head-act' },
        h('a', { class: 'btn', href: `/api/observe/${d.id}/export.csv`, download: '' }, icon('download'), 'Als CSV'),
        h('button', { class: 'btn', type: 'button', onclick: () => toggleObserve(d.active ? 'remove' : 'add') }, d.active ? 'Beobachtung beenden' : 'Wieder beobachten'),
        h('button', { class: 'btn btn-danger', type: 'button', onclick: clearObserveUi }, 'Protokoll löschen'))),
    d.events.length
      ? [h('label', { class: 'search ob-search' }, icon('search'), h('input', { type: 'search', placeholder: 'Knopf, Befehl, Kanal oder Text suchen', 'aria-label': 'Protokoll durchsuchen', autocomplete: 'off', value: OB.suche, oninput: (e) => { OB.suche = e.target.value; OB.zeigen = 150; obNeu(); } })),
        h('div', { class: 'ob-filter', role: 'group', 'aria-label': 'Nach Art filtern' }, OB_FILTER.map(([k, name, arten]) => {
          const n = arten ? d.events.filter((e) => arten.includes(e.art)).length : d.events.length;
          return n ? h('button', { class: 'btn', type: 'button', 'data-f': k, 'aria-pressed': String(OB.filter === k), onclick: () => { OB.filter = k; OB.zeigen = 150; obNeu(); } }, name, h('span', { class: 'ob-n' }, n.toLocaleString('de-DE'))) : null;
        })),
        h('div', { class: 'ob-log' }, obListe())]
      : h('p', { class: 'muted' }, 'Noch keine Aktivität aufgezeichnet.'));
}
/** Nur die Liste neu zeichnen, damit das Suchfeld den Fokus behält */
function obNeu() {
  $('#view-observe .ob-log').replaceChildren(...obListe());
  for (const b of document.querySelectorAll('#view-observe .ob-filter .btn')) b.setAttribute('aria-pressed', String(b.dataset.f === OB.filter));
}
function obListe() {
  const arten = OB_FILTER.find(([k]) => k === OB.filter)?.[2], q = OB.suche.trim().toLowerCase();
  const alle = OB.detail.events.filter((e) => (!arten || arten.includes(e.art)) && (!q || [e.art, e.text, e.ort, e.detail].some((x) => x?.toLowerCase().includes(q))));
  if (!alle.length) return [h('p', { class: 'muted' }, 'Dazu gibt es keinen Eintrag. Ändere die Suche oder den Filter.')];
  const tage = new Map();
  for (const e of alle.slice(0, OB.zeigen)) { const t = obTag(e.at); if (!tage.has(t)) tage.set(t, []); tage.get(t).push(e); }
  const rest = alle.length - OB.zeigen;
  return [...[...tage].map(([t, liste]) => h('section', {}, h('h3', { class: 'ob-tag' }, t), h('ul', { class: 'ob-events' }, liste.map(obZeile)))),
    rest > 0 ? h('button', { class: 'btn ob-mehr', type: 'button', onclick: () => { OB.zeigen += 300; obNeu(); } }, `Ältere anzeigen (noch ${rest.toLocaleString('de-DE')})`) : null].filter(Boolean);
}
function obZeile(e) {
  const [bild, farbe] = OB_ART[e.art] ?? ['dot', 'grau'];
  const neben = [e.ort, e.detail, e.mal > 1 && `${e.mal} Aufrufe bis ${obUhr(e.bis)}`].filter(Boolean);
  return h('li', { class: 'ob-ev' },
    h('span', { class: `ob-bild ob-${farbe}`, title: e.art }, icon(bild)),
    h('div', { class: 'ob-ev-main' }, h('p', { class: 'ob-ev-text' }, h('span', { class: 'sr-only' }, `${e.art}: `), e.text), neben.length ? h('p', { class: 'ob-ev-neben' }, neben.join(' · ')) : null),
    h('div', { class: 'ob-ev-rand' }, h('time', { datetime: new Date(e.at).toISOString() }, obUhr(e.at)),
      e.link ? h('a', { class: 'ob-link', href: e.link, target: '_blank', rel: 'noopener', title: 'In Discord öffnen', 'aria-label': 'In Discord öffnen' }, icon('external')) : null));
}
async function addObserve(ev) {
  ev.preventDefault();
  const id = String(new FormData(ev.target).get('id') ?? '').trim();
  if (!/^\d{17,20}$/.test(id)) return toast('Bitte eine gültige Discord-ID eingeben.');
  try { await api(`/api/observe/${id}/add`, {}); toast('Rolle vergeben.'); OB.sel = id; loadObserve(); } catch (e) { toast(e.message); }
}
async function toggleObserve(act) {
  try { await api(`/api/observe/${OB.sel}/${act}`, {}); toast(act === 'add' ? 'Beobachtung läuft.' : 'Beobachtung beendet.'); loadObserve(); } catch (e) { toast(e.message); }
}
async function clearObserveUi() {
  if (!confirm('Protokoll dieser Person löschen? Das lässt sich nicht rückgängig machen.')) return;
  try { await api(`/api/observe/${OB.sel}/clear`, {}); toast('Gelöscht.'); OB.sel = null; OB.detail = null; loadObserve(); } catch (e) { toast(e.message); }
}

// ---------- E-Mail-Zugang für andere einrichten (nur Founder/Discord Manager, in der Rechte-Ansicht) ----------
const ZG = { step: 'pick', uid: null, name: null, email: '', pw: '' };
const genPw = () => { const a = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const r = crypto.getRandomValues(new Uint32Array(18)); return [...r].map((x) => a[x % a.length]).join(''); };
const zgReset = () => { ZG.step = 'pick'; ZG.uid = null; ZG.name = null; ZG.email = ''; ZG.pw = ''; renderZugang(); };
const zgBack = () => { ZG.step = 'pick'; ZG.pw = ''; renderZugang(); };
function renderZugang() {
  const body = $('#zg-body'); if (!body) return;
  if (ZG.step === 'code') {
    body.replaceChildren(
      h('p', { class: 'hint' }, 'Ein Code ging an ', h('code', {}, ZG.email), `. Lass ihn dir von ${ZG.name ?? 'der Person'} geben und trag ihn hier ein.`),
      h('div', { class: 'field' }, h('span', {}, 'Code aus der E-Mail'), h('input', { id: 'zg-code', inputmode: 'numeric', autocomplete: 'off', maxlength: '6', placeholder: '6-stellig' })),
      h('div', { class: 'update-actions' }, h('button', { class: 'btn', type: 'button', onclick: zgBack }, 'Abbrechen'), h('button', { class: 'btn btn-primary', type: 'submit' }, 'Bestätigen')));
    return;
  }
  if (ZG.step === 'pw') {
    body.replaceChildren(
      h('p', { class: 'hint' }, `Adresse bestätigt. Vergib ein Einmalpasswort für ${ZG.name ?? 'die Person'}.`),
      h('div', { class: 'field' }, h('span', {}, 'Einmalpasswort'),
        h('div', { class: 'zg-pw' }, h('input', { id: 'zg-pw', type: 'text', autocomplete: 'off', spellcheck: 'false', placeholder: 'mindestens 12 Zeichen' }),
          h('button', { class: 'btn', type: 'button', onclick: () => { $('#zg-pw').value = genPw(); } }, 'Vorschlagen'))),
      h('div', { class: 'update-actions' }, h('button', { class: 'btn', type: 'button', onclick: zgBack }, 'Abbrechen'), h('button', { class: 'btn btn-primary', type: 'submit' }, 'Zugang einrichten')));
    return;
  }
  if (ZG.step === 'done') {
    body.replaceChildren(
      h('p', {}, h('strong', {}, `Zugang für ${ZG.name ?? 'die Person'} eingerichtet.`)),
      h('p', { class: 'hint' }, 'Gib der Person diese Daten weiter, am besten über einen sicheren Weg:'),
      h('div', { class: 'zg-creds' },
        h('div', {}, h('span', { class: 'muted small' }, 'E-Mail'), h('code', {}, ZG.email)),
        h('div', {}, h('span', { class: 'muted small' }, 'Einmalpasswort'), h('code', {}, ZG.pw))),
      h('p', { class: 'hint' }, 'Beim ersten Anmelden muss sie das Passwort ändern.'),
      h('div', { class: 'update-actions' }, h('button', { class: 'btn btn-primary', type: 'button', onclick: zgReset }, 'Weiteren einrichten')));
    return;
  }
  const people = A.data?.people ?? [];
  const picker = personPicker({ people, label: 'Person wählen', cls: 'btn picker-field', onPick: (id) => { ZG.uid = id; ZG.name = people.find((x) => x.id === id)?.name ?? ''; renderZugang(); },
    content: ZG.uid ? [avatar(people.find((x) => x.id === ZG.uid) ?? { name: ZG.name }, 'xs'), h('span', {}, ZG.name)] : [icon('search'), h('span', { class: 'muted' }, 'Person suchen')] });
  body.replaceChildren(
    h('div', { class: 'field' }, h('span', {}, 'Person'), picker),
    h('div', { class: 'field' }, h('span', {}, 'E-Mail-Adresse der Person'), h('input', { id: 'zg-email', type: 'email', autocomplete: 'off', value: ZG.email, placeholder: 'name@example.com' })),
    h('div', { class: 'update-actions' }, h('button', { class: 'btn btn-primary', type: 'submit' }, icon('mail'), 'Code senden')));
}
async function zgSubmit(e) {
  e.preventDefault();
  const btn = e.submitter ?? $('#zg-form [type=submit]');
  if (btn) btn.disabled = true;
  try {
    if (ZG.step === 'pick') {
      ZG.email = ($('#zg-email')?.value ?? '').trim();
      if (!ZG.uid) { toast('Bitte zuerst eine Person wählen.'); return; }
      const r = await api('/api/zugang/start', { userId: ZG.uid, email: ZG.email });
      if (r.name) ZG.name = r.name; ZG.step = 'code'; renderZugang();
    } else if (ZG.step === 'code') {
      await api('/api/zugang/code', { code: ($('#zg-code')?.value ?? '').trim() });
      ZG.step = 'pw'; renderZugang();
    } else if (ZG.step === 'pw') {
      const pw = $('#zg-pw')?.value ?? '';
      const r = await api('/api/zugang/setzen', { password: pw });
      ZG.pw = pw; if (r.email) ZG.email = r.email; if (r.name) ZG.name = r.name; ZG.step = 'done'; renderZugang();
    }
  } catch (err) { toast(err.message); } finally { if (btn) btn.disabled = false; }
}
// Beim ersten Anmelden mit Einmalpasswort: Pflicht, ein eigenes zu setzen
function forcePassword() {
  const dlg = $('#pw-force'); if (!dlg || dlg.open) return;
  const block = (e) => e.preventDefault(); // nicht mit Escape wegklicken
  dlg.addEventListener('cancel', block);
  dlg.showModal();
  $('#pw-force-input').focus();
  $('#pw-force-form').onsubmit = async (e) => {
    e.preventDefault();
    const ok = $('#pw-force-ok'); if (ok) ok.disabled = true;
    try { await api('/api/konto/pflicht', { password: $('#pw-force-input').value }); dlg.removeEventListener('cancel', block); dlg.close(); location.reload(); }
    catch (err) { toast(err.message); if (ok) ok.disabled = false; }
  };
}
