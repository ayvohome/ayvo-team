'use strict';
// Ayvo Gesetzbuch, Anträge und Archiv. Inhalte von Nutzern werden nur als Text gesetzt, nie als HTML.

// Linien-Icons (basieren auf Lucide, ISC-Lizenz). Feste Werte, keine Nutzerdaten.
const ICONS = {
  login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5M15 12H3"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  buch: '<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  stift: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h6M12 12v6M9 15h6"/>',
  archiv: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
  sonne: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  lupe: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  pfeil: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  weiter: '<path d="m9 18 6-6-6-6"/>',
  zu: '<path d="M18 6 6 18M6 6l12 12"/>',
  pdf: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
};
const $ = (s) => document.querySelector(s);
function icon(name) {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  return t.content.firstChild;
}
function h(name, attrs = {}, ...kids) {
  const e = document.createElement(name);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style') for (const [p, x] of Object.entries(v)) e.style.setProperty(p, x);
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat().filter((x) => x !== null && x !== undefined && x !== false));
  return e;
}
const ROEM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
const ordne = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const tag = (t) => new Date(t).toLocaleDateString('de-DE', { dateStyle: 'medium' });
const langerTag = (t) => new Date(t).toLocaleDateString('de-DE', { dateStyle: 'long' });
const bild = (x) => h('img', { class: 'avatar', src: x.avatar, alt: '', loading: 'lazy' });
let gibts = new Set(), me = null, daten = null, person = null, zeigeAb = 0;

async function api(path, body) {
  const r = await fetch(`/api/${path}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : undefined).catch(() => { throw new Error('Keine Verbindung zum Server. Bitte versuch es noch einmal.'); });
  const out = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(out.error || 'Das hat nicht geklappt. Bitte versuch es noch einmal.'), { status: r.status });
  return out;
}
let uhr = 0;
function melde(t) { const m = $('#meldung'); ($('#blatt').open ? $('#blatt') : document.body).append(m); m.textContent = t; m.hidden = false; clearTimeout(uhr); uhr = setTimeout(() => { m.hidden = true; }, 3500); }
const fehler = (t = '') => { $('#fehler').textContent = t; $('#fehler').hidden = !t; };

// ---------- Gesetz ----------
/** Text mit Verweisen („§ 12“), Befehlen (`/abwesend`) und markierten Treffern. */
function satz(text, wort) {
  const teile = [];
  for (const [i, stueck] of text.split('`').entries()) {
    if (i % 2) { teile.push(h('code', {}, stueck)); continue; }
    for (const t of stueck.split(/(§ \d+)/)) {
      const nr = t.match(/^§ (\d+)$/)?.[1];
      teile.push(...(nr && gibts.has(Number(nr)) ? [h('a', { href: `/gesetzbuch#p-${nr}` }, t)] : treffer(t, wort)));
    }
  }
  return teile;
}
function treffer(text, wort) {
  if (!wort) return [text];
  const out = [], klein = text.toLowerCase(), w = wort.toLowerCase();
  if (klein.length !== text.length) return [text];
  let i = 0;
  for (let j; (j = klein.indexOf(w, i)) >= 0; i = j + w.length) out.push(text.slice(i, j), h('mark', {}, text.slice(j, j + w.length)));
  return [...out, text.slice(i)];
}
function strafe([von, bis]) {
  const namen = me.gesetz.stufen.map(([n]) => n);
  return h('p', { class: 'gb-strafe' },
    h('span', { class: 'gb-skala', 'aria-hidden': 'true' }, namen.map((_, i) => h('i', { class: i + 1 >= von && i + 1 <= bis ? 'an' : null, style: { '--s': `var(--skala-${i + 1})`, '--n': i } }))),
    h('span', {}, 'Strafrahmen: ', h('b', {}, von === bis ? namen[von - 1] : `${namen[von - 1]} bis ${namen[bis - 1]}`), ` (Stufe ${ROEM[von]}${bis > von ? ` bis ${ROEM[bis]}` : ''})`));
}
const absatz = (a, i, allein, wort) => h('div', { class: `gb-absatz${allein ? ' allein' : ''}` }, allein ? null : h('span', {}, `(${i + 1})`),
  h('div', {}, h('p', {}, satz(a.text, wort)), a.nummern.length ? h('ol', {}, a.nummern.map((n) => h('li', {}, satz(n, wort)))) : null));
function kopiere(nr) {
  history.replaceState(null, '', `/gesetzbuch#p-${nr}`); ziel();
  navigator.clipboard?.writeText(location.href).then(() => melde(`Link zu § ${nr} kopiert`), () => {});
}
function maleGesetz(wort = '') {
  const w = ordne(wort.trim()), nr = w.match(/^(?:§\s*)?(\d{1,3})$/)?.[1];
  let n = 0;
  const passt = (p) => !w || (nr ? p.nr === Number(nr) : ordne([p.titel, ...p.absaetze.flatMap((a) => [a.text, ...a.nummern])].join(' ')).includes(w));
  const mark = nr ? '' : wort.trim();
  const buecher = me.gesetz.buecher.map((b) => {
    const teile = b.abschnitte.map((s) => {
      const list = s.paragrafen.filter(passt); n += list.length;
      return list.length ? h('section', { class: 'gb-abschnitt' }, h('h3', {}, `${s.ord}: `, h('b', {}, s.titel)), list.map((p) => h('article', { class: 'gb-p', id: `p-${p.nr}` },
        h('button', { class: 'gb-nr', type: 'button', title: 'Link kopieren', 'aria-label': `Link zu Paragraph ${p.nr} kopieren`, onclick: () => kopiere(p.nr) }, `§ ${p.nr}`),
        h('div', {}, h('h4', {}, treffer(p.titel, mark)), p.absaetze.map((a, i) => absatz(a, i, p.absaetze.length === 1, mark)), p.strafe ? strafe(p.strafe) : null)))) : null;
    }).filter(Boolean);
    return teile.length ? h('section', { class: 'gb-buch' }, h('header', {}, h('p', {}, b.ord), h('h2', {}, b.titel)), teile) : null;
  });
  const anlage = w || !me.team ? [] : [h('section', { class: 'gb-buch gb-anlage' }, h('header', {}, h('p', {}, 'Anlage'), h('h2', {}, 'Maßnahmenkatalog')),
    h('div', {}, h('dl', {}, me.gesetz.stufen.map(([name, text], i) => h('div', {}, h('dt', { class: 'gb-stufe', style: { '--s': `var(--skala-${i + 1})` }, 'aria-label': `Stufe ${ROEM[i + 1]}` }, ROEM[i + 1]), h('dd', {}, h('b', {}, name), text)))))),
  h('p', { class: 'gb-hinweis' }, `Das ${me.gesetz.name} ist eine interne Ordnung von Ayvo und kein staatliches Gesetz.`)];
  $('#gesetz').replaceChildren(...buecher.filter(Boolean), ...anlage);
  $('#g-treffer').textContent = !w ? '' : n ? `${n} ${n === 1 ? 'Paragraph' : 'Paragraphen'} gefunden` : 'Nichts gefunden. Versuch ein kürzeres Wort.';
}
function maleInhalt() {
  for (const nav of document.querySelectorAll('.gb-inhalt nav, .gb-inhalt-klein nav')) {
    nav.className = 'gb-verz';
    nav.replaceChildren(...me.gesetz.buecher.flatMap((b) => [h('p', {}, b.titel), ...b.abschnitte.flatMap((s) => s.paragrafen.map((p) => h('a', { href: `/gesetzbuch#p-${p.nr}`, 'data-nr': p.nr }, h('span', {}, `§ ${p.nr}`), h('span', {}, p.titel))))]));
  }
}
/** Zum Paragraphen aus der Adresse springen */
function ziel() {
  const id = location.hash.slice(1);
  for (const p of document.querySelectorAll('.gb-p.ziel')) p.classList.remove('ziel');
  if (!/^p-\d+$/.test(id)) return;
  if (!document.getElementById(id)) { $('#g-suche').value = ''; maleGesetz(); }
  const p = document.getElementById(id);
  if (!p) return;
  p.classList.add('ziel'); $('#inhalt-klein').open = false; p.scrollIntoView();
}
function folge() { // Eintrag in der Übersicht mitführen
  if ($('#v-gesetz').hidden) return;
  const list = [...document.querySelectorAll('.gb-p')], jetzt = list.findLast((p) => p.getBoundingClientRect().top < 160) ?? list[0];
  const alt = $('.gb-inhalt a[aria-current]'), neu = jetzt && $(`.gb-inhalt a[data-nr="${jetzt.id.slice(2)}"]`);
  if (alt === neu) return;
  alt?.removeAttribute('aria-current'); if (!neu) return;
  neu.setAttribute('aria-current', 'true');
  const box = $('.gb-inhalt'); box.scrollTop = neu.offsetTop - box.clientHeight / 3;
}

// ---------- Anträge ----------
const chip = (a) => h('span', { class: 'gb-chip', 'data-s': a.status }, me.status[a.status]);
const zeile = (a) => h('li', {}, h('button', { class: 'gb-zeile', type: 'button', onclick: () => oeffne(a.nr) }, bild(a),
  h('span', {}, h('strong', {}, a.titel), h('small', {}, `${a.name}, Az. ${a.az}, ${tag(a.at)}${a.vertraulich ? ', vertraulich' : ''}`)), chip(a)));
function maleAntraege() {
  for (const [id, list] of [['zustaendig', daten.antraege.filter((a) => a.entscheiden)], ['meine', daten.antraege.filter((a) => a.user === me.id)]]) {
    $(`#${id}`).hidden = !list.length; $(`#${id} ul`).replaceChildren(...list.map(zeile));
  }
  maleKatalog();
}
function maleKatalog() {
  const w = ordne($('#k-suche').value.trim()).split(/\s+/).filter(Boolean);
  const gruppen = me.katalog.map((g) => ({ ...g, antraege: g.antraege.filter((a) => w.every((x) => ordne(`${a.nr} ${a.titel} ${a.hilfe} ${g.name}`).includes(x))) })).filter((g) => g.antraege.length);
  $('#katalog').replaceChildren(...gruppen.map((g, i) => h('details', { class: 'gb-gruppe', open: w.length || i === 0 }, h('summary', {}, g.name, g.vertraulich ? h('em', {}, 'vertraulich') : null, h('span', {}, String(g.antraege.length))),
    g.antraege.map((a) => h('button', { class: 'gb-art', type: 'button', onclick: () => ausfuellen(a, g) }, h('span', {}, String(a.nr)), h('span', {}, h('strong', {}, a.titel), h('small', {}, a.hilfe)), icon('weiter'))))));
  if (!gruppen.length) $('#katalog').append(h('p', { class: 'gb-leer' }, 'Dafür gibt es keinen eigenen Antrag. Leer die Suche und nimm Nummer 100, den formlosen Antrag.'));
}

// ---------- Archiv ----------
function maleArchiv() {
  const roh = $('#a-suche').value.trim(), w = ordne(roh).replace(/^@/, ''), status = $('#a-status').value;
  const leute = new Map([...daten.antraege.map((a) => [a.user, { id: a.user, name: a.name, tag: a.tag, avatar: a.avatar }]), ...daten.team.map((x) => [x.id, x])]);
  const p = person && leute.get(person);
  const passend = w && !p ? [...leute.values()].filter((x) => ordne(x.name).includes(w) || ordne(x.tag).includes(w) || x.id === roh).slice(0, 8) : [];
  $('#personen').replaceChildren(...passend.map((x) => h('li', {}, h('button', { type: 'button', onclick: () => { person = x.id; $('#a-suche').value = ''; maleArchiv(); } }, bild(x), x.name))));
  let list = daten.antraege.filter((a) => (!status || a.status === status) && (p ? a.user === p.id : true) && (!w || ordne(`${a.az} ${a.titel} ${a.name} ${a.tag} ${a.user}`).includes(w)));
  $('#person').hidden = !p;
  if (p) {
    const alle = daten.antraege.filter((a) => a.user === p.id), z = (s) => alle.filter((a) => a.status === s).length;
    $('#person').replaceChildren(bild(p), h('div', {}, h('strong', {}, p.name), h('p', {}, alle.length ? `@${p.tag} hat ${alle.length} ${alle.length === 1 ? 'Antrag' : 'Anträge'} gestellt: ${z('genehmigt')} genehmigt, ${z('offen')} offen, ${z('abgelehnt')} abgelehnt.` : `@${p.tag} hat keinen Antrag gestellt, den du sehen kannst.`)),
      h('button', { class: 'btn', type: 'button', onclick: () => { person = null; maleArchiv(); $('#a-suche').focus(); } }, 'Alle anzeigen'));
  }
  const mehr = list.length - (zeigeAb + 60);
  list = list.slice(0, zeigeAb + 60);
  $('#archiv').replaceChildren(...list.map(zeile));
  $('#archiv-rest')?.remove();
  if (!list.length && !(p && !status)) $('#archiv').after(h('p', { class: 'gb-leer', id: 'archiv-rest' }, daten.antraege.length ? 'Dazu gibt es keinen Antrag.' : 'Noch hat niemand einen Antrag gestellt.'));
  else if (mehr > 0) $('#archiv').after(h('p', { class: 'gb-leer', id: 'archiv-rest' }, h('button', { class: 'btn', type: 'button', onclick: () => { zeigeAb += 60; maleArchiv(); } }, `Weitere ${Math.min(mehr, 60)} anzeigen`)));
}

// ---------- Blatt ----------
function blatt(titel, unter, ...inhalt) {
  $('#blatt-inhalt').replaceChildren(h('div', { class: 'kopf' }, h('div', {}, h('h2', { id: 'blatt-titel', tabindex: '-1' }, titel), h('p', {}, unter)), h('button', { class: 'zu', type: 'button', 'aria-label': 'Schließen', onclick: () => $('#blatt').close() }, icon('zu'))), ...inhalt.filter(Boolean));
  if (!$('#blatt').open) $('#blatt').showModal();
  $('#blatt').scrollTop = 0; $('#blatt-titel').focus();
}
const morgen = () => { const d = new Date(Date.now() + 86_400_000); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
async function sende(form, path, body, danach) {
  const alarm = form.querySelector('.alert'), knoepfe = form.querySelectorAll('button');
  alarm.hidden = true; for (const b of knoepfe) b.disabled = true;
  try { const r = await api(path, body); await lade(); danach(r); } catch (e) { alarm.textContent = e.message; alarm.hidden = false; alarm.scrollIntoView({ block: 'nearest' }); }
  for (const b of knoepfe) b.disabled = false;
}
function ausfuellen(art, gruppe) {
  const f = h('form', { style: { display: 'grid', gap: '20px' }, onsubmit: (e) => {
    e.preventDefault(); const d = new FormData(f);
    sende(f, 'antraege', { art: art.nr, gegenstand: d.get('gegenstand'), grund: d.get('grund'), bis: d.get('bis'), wahr: d.get('wahr') === 'on' }, (a) => { melde(`Antrag eingereicht, Az. ${a.az}`); zeigeAntrag(a); });
  } },
  h('label', { class: 'field' }, h('span', {}, 'Gegenstand'), h('small', {}, art.hilfe), h('input', { name: 'gegenstand', required: true, minlength: 3, maxlength: 300, autocomplete: 'off' })),
  h('label', { class: 'field' }, h('span', {}, 'Begründung'), h('small', {}, 'Wofür brauchst du das und was passiert ohne die Genehmigung? Mindestens 20 Zeichen.'), h('textarea', { name: 'grund', required: true, minlength: 20, maxlength: 2000 })),
  h('label', { class: 'field' }, h('span', {}, 'Gültig bis'), h('small', {}, 'Freiwillig. Ohne Datum gilt der Antrag unbefristet.'), h('input', { name: 'bis', type: 'date', min: morgen() })),
  h('label', { class: 'check consent' }, h('input', { type: 'checkbox', name: 'wahr', required: true }), h('span', {}, 'Meine Angaben sind vollständig und wahr.')),
  h('p', { class: 'alert', role: 'alert', hidden: true }),
  h('div', { class: 'gb-knoepfe' }, h('button', { class: 'btn btn-primary', type: 'submit' }, 'Antrag einreichen')));
  blatt(`Antrag auf ${art.titel}`, `Nummer ${art.nr}, nach § ${art.paragraf} ${me.gesetz.kurz}. ${gruppe.vertraulich ? 'Vertraulich: Den Antrag sehen nur du und die Leitung.' : 'Das ganze Team kann den Antrag im Archiv und in #team-anträge lesen.'}`, f);
}
async function oeffne(nr) {
  try { zeigeAntrag(await api(`antraege/${Number(nr)}`)); } catch (e) { fehler(e.message); }
}
function zeigeAntrag(a) {
  const reihe = (k, v) => (v ? h('div', {}, h('dt', {}, k), h('dd', {}, v)) : null);
  const danach = (text) => (r) => { melde(text); zeigeAntrag(r); };
  const entscheid = (titel, knoepfe, mitDatum) => {
    const f = h('form', { class: 'gb-entscheid', onsubmit: (e) => {
      e.preventDefault(); const d = new FormData(f), was = e.submitter?.value;
      if (!was) return;
      sende(f, `antraege/${a.nr}/entscheidung`, { was, grund: d.get('grund'), ...(mitDatum ? { bis: d.get('bis') } : {}) }, danach({ genehmigt: 'Antrag genehmigt', abgelehnt: 'Antrag abgelehnt', widerrufen: 'Genehmigung widerrufen' }[was]));
    } }, h('h3', {}, titel), a.recht && a.darf.entscheiden ? h('p', { class: 'muted' }, `Bei Genehmigung bekommt die Person im Team-Panel sofort das Recht „${a.recht}“.`) : null,
    h('label', { class: 'field' }, h('span', {}, mitDatum ? 'Begründung oder Auflagen' : 'Begründung'), mitDatum ? h('small', {}, 'Bei einer Ablehnung Pflicht, bei einer Genehmigung freiwillig.') : null, h('textarea', { name: 'grund', maxlength: 1500 })),
    mitDatum ? h('label', { class: 'field' }, h('span', {}, 'Gültig bis'), h('small', {}, 'Ohne Datum unbefristet.'), h('input', { name: 'bis', type: 'date', min: morgen(), value: a.wunschBis ? new Date(a.wunschBis).toISOString().slice(0, 10) : null })) : null,
    h('p', { class: 'alert', role: 'alert', hidden: true }), h('div', { class: 'gb-knoepfe' }, knoepfe));
    return f;
  };
  const zurueck = a.darf.zurueck ? h('form', { onsubmit: (e) => { e.preventDefault(); if (confirm('Diesen Antrag zurücknehmen?')) sende(e.currentTarget, `antraege/${a.nr}/zurueck`, {}, danach('Antrag zurückgenommen')); } }, h('p', { class: 'alert', role: 'alert', hidden: true }), h('div', { class: 'gb-knoepfe' }, h('button', { class: 'btn btn-danger', type: 'submit' }, 'Antrag zurücknehmen'))) : null;
  blatt(`Antrag auf ${a.titel}`, `Az. ${a.az}, nach § ${a.paragraf} ${me.gesetz.kurz}${a.vertraulich ? ', vertraulich' : ''}`,
    h('div', { class: 'gb-knoepfe' }, chip(a)),
    h('dl', { class: 'gb-daten' }, reihe('Antrag von', `${a.name} (@${a.tag})`), reihe('Rolle', a.rolle), reihe('Eingereicht', langerTag(a.at)), reihe('Gegenstand', a.gegenstand), reihe('Begründung', a.grund), reihe('Gewünscht bis', a.wunschBis ? langerTag(a.wunschBis) : 'unbefristet'),
      reihe('Entschieden', a.vonName ? `${a.vonName}, ${langerTag(a.vonAt)}` : null), reihe('Gültig bis', ['genehmigt', 'abgelaufen'].includes(a.status) ? (a.bis ? langerTag(a.bis) : 'unbefristet') : null), reihe('Bescheid', a.bescheid)),
    h('div', { class: 'gb-knoepfe' }, h('a', { class: 'btn', href: `/api/antraege/${a.nr}/pdf`, download: true }, icon('pdf'), 'PDF herunterladen')),
    a.darf.entscheiden ? entscheid('Entscheidung', [h('button', { class: 'btn btn-primary', type: 'submit', value: 'genehmigt' }, 'Genehmigen'), h('button', { class: 'btn btn-danger', type: 'submit', value: 'abgelehnt' }, 'Ablehnen')], true) : null,
    a.darf.widerrufen ? entscheid('Genehmigung widerrufen', [h('button', { class: 'btn btn-danger', type: 'submit', value: 'widerrufen' }, 'Widerrufen')], false) : null, zurueck);
}

// ---------- Ansichten ----------
const VIEWS = { gesetz: ['/gesetzbuch', 'Gesetzbuch', 'buch'], antraege: ['/antraege', 'Anträge', 'stift'], archiv: ['/antragsarchiv', 'Archiv', 'archiv'] };
const jetzt = () => !me.team ? 'gesetz' : Object.keys(VIEWS).find((k) => VIEWS[k][0] === location.pathname) ?? 'gesetz';
async function lade() { daten = await api('antraege'); maleAntraege(); maleArchiv(); }
async function zeige(neu) {
  const view = jetzt();
  fehler();
  for (const k of Object.keys(VIEWS)) $(`#v-${k}`).hidden = k !== view;
  for (const a of document.querySelectorAll('.side-nav [data-view], #unten [data-view]')) a.dataset.view === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  document.title = `${VIEWS[view][1]} · Ayvo`; const kopf = $('.bar-area'); if (kopf) kopf.textContent = VIEWS[view][1];
  if (neu) { scrollTo(0, 0); $('#inhalt').focus({ preventScroll: true }); }
  if (view === 'gesetz') { ziel(); folge(); return; }
  try { await lade(); } catch (e) { fehler(e.message); }
  const nr = new URLSearchParams(location.search).get('nr');
  if (view === 'archiv' && /^\d+$/.test(nr ?? '')) { history.replaceState(null, '', location.pathname); oeffne(nr); }
}
function gehe(url) { const weg = new URL(url, location.href).pathname !== location.pathname; history.pushState(null, '', url); if ($('#blatt').open) $('#blatt').close(); zeige(weg); }

(async () => {
  document.querySelectorAll('[data-icon]').forEach((el) => el.replaceWith(icon(el.dataset.icon)));
  const q = new URLSearchParams(location.search), err = q.get('fehler');
  try { me = await api('gesetzbuch'); } catch (e) {
    if (e.status === 401) try { if (!err) sessionStorage.setItem('ayvo.gesetz', location.pathname + location.search + location.hash); } catch { /* landet dann auf dem Gesetzbuch */ }
    const t = { login: 'Die Anmeldung hat nicht geklappt. Bitte versuche es erneut.', server: 'Du bist nicht auf dem Ayvo-Discord-Server.' }[err] ?? (e.status === 401 ? '' : e.message);
    $('#login-error').textContent = t; $('#login-error').hidden = !t; $('#login').hidden = false;
    return;
  }
  try { const weiter = sessionStorage.getItem('ayvo.gesetz'); sessionStorage.removeItem('ayvo.gesetz'); if (weiter && Object.values(VIEWS).some(([p]) => new URL(weiter, location.href).pathname === p)) history.replaceState(null, '', new URL(weiter, location.href)); } catch { /* ohne Speicher */ }
  $('#app').hidden = false;
  $('#me-avatar').src = me.avatar; $('#me-name').textContent = me.name; $('#me-tag').textContent = `@${me.tag}`;
  $('#logout').addEventListener('click', async () => { await fetch('/auth/logout', { method: 'POST' }); location.href = '/gesetzbuch'; });
  $('#ansicht').addEventListener('click', () => $('.bar-foot .theme-btn').click());
  $('#t-gesetz').textContent = me.gesetz.name;
  gibts = new Set(me.gesetz.buecher.flatMap((b) => b.abschnitte.flatMap((s) => s.paragrafen.map((p) => p.nr))));
  $('#fassung').textContent = !me.team ? `${me.gesetz.kurz}, Fassung vom ${me.gesetz.fassung}. Diese ${me.gesetz.anzahl} Paragraphen gelten für alle auf dem Server, auch fürs Team.` : `${me.gesetz.kurz}, Fassung vom ${me.gesetz.fassung}. ${me.gesetz.anzahl} Paragraphen in ${me.gesetz.buecher.length} Büchern, gültig für alle im Team.`;
  $('#a-status').append(h('option', { value: '' }, 'Jeder Status'), ...Object.entries(me.status).map(([k, v]) => h('option', { value: k }, v)));
  if (!me.team) { document.querySelectorAll('.side-nav .nav-group:has([data-view="antraege"]), .side-nav .nav-help').forEach((x) => x.remove()); $('#unten').remove(); }
  else $('#unten').append(...Object.entries(VIEWS).map(([k, [url, name, i]]) => h('button', { type: 'button', 'data-view': k, onclick: () => gehe(url) }, icon(i), h('span', {}, name))));
  maleGesetz(); maleInhalt();
  let warte = 0;
  $('#g-suche').addEventListener('input', (e) => { clearTimeout(warte); warte = setTimeout(() => maleGesetz(e.target.value), 120); });
  $('#k-suche').addEventListener('input', maleKatalog);
  $('#a-suche').addEventListener('input', () => { person = null; zeigeAb = 0; maleArchiv(); });
  $('#a-status').addEventListener('change', () => { zeigeAb = 0; maleArchiv(); });
  $('#blatt').addEventListener('click', (e) => { if (e.target === e.currentTarget && !e.currentTarget.querySelector('textarea')) e.currentTarget.close(); }); // mit Formular nicht aus Versehen schließen
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="/"]');
    if (!a || a.hasAttribute('download') || e.ctrlKey || e.metaKey || e.shiftKey || !Object.values(VIEWS).some(([p]) => new URL(a.href).pathname === p)) return;
    e.preventDefault(); gehe(a.getAttribute('href'));
  });
  addEventListener('popstate', () => zeige(false));
  let bildlauf = false;
  addEventListener('scroll', () => { if (!bildlauf) { bildlauf = true; requestAnimationFrame(() => { bildlauf = false; folge(); }); } }, { passive: true });
  zeige(false);
})();
