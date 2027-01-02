'use strict';
// Eigene Stimme aufnehmen: zustimmen, Text vorlesen, anhören, übernehmen. Inhalte werden nur als Text gesetzt, nie als HTML.

// Linien-Icons (basieren auf Lucide, ISC-Lizenz). Feste Werte, keine Nutzerdaten.
const ICONS = {
  login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5M15 12H3"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
};
const MIN = 20, MAX = 90; // Sekunden
const $ = (s) => document.querySelector(s);
function icon(name) {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  return t.content.firstChild;
}
const label = (b, t) => { b.querySelector('[data-text]').textContent = t; };
const fehler = (t = '') => { $('#fehler').textContent = t; $('#fehler').hidden = !t; };
const stand = (t) => { $('#stand').textContent = t; };
let me = null, aufnahme = null, rec = null, neuAufnehmen = false;

function hinweis(name, title, text) {
  $('#bereich').hidden = true; $('#state').hidden = false;
  $('#state-icon').replaceChildren(icon(name)); $('#state-title').textContent = title; $('#state-text').textContent = text;
}
function zeige() {
  const v = me.stimme;
  if (!me.team && !v) return hinweis('lock', 'Nur fürs Team', 'Eine eigene Stimme können Mitglieder des Ayvo Teams aufnehmen.');
  if (!v && !me.klonen) return hinweis('clock', 'Noch nicht eingeschaltet', me.grund ? me.grund : me.laeuft ? 'Aufnahmen aus dem Team sind auf dem Server noch nicht freigeschaltet. Das Management kann das ändern.' : 'Der Sprachdienst auf dem Server läuft gerade nicht. Bitte schau später noch einmal vorbei.');
  $('#state').hidden = true; $('#bereich').hidden = false;
  const nimm = !v || neuAufnehmen;
  $('#nimm').hidden = !nimm; $('#habe').hidden = nimm; $('#zurueck').hidden = !v;
  $('#neu').hidden = !me.team || !me.klonen;
  $('#probe').hidden = !me.team; $('#probe-text').closest('label').hidden = !me.team;
  $('#titel').textContent = nimm ? (v ? 'Stimme neu aufnehmen' : 'Gib Ayvo deine Stimme') : 'Deine Stimme ist bereit';
  $('#intro').textContent = nimm ? 'Du liest einen kurzen Text vor, das dauert etwa eine Minute. Gespeichert wird nur ein Modell deiner Stimme, die Aufnahme selbst nicht.'
    : `Aufgenommen am ${new Date(v.at).toLocaleDateString('de-DE', { dateStyle: 'long' })}. ${v.spricht.length ? `Ayvo benutzt sie gerade als ${v.spricht.join(' und ')}.` : 'Ayvo benutzt sie gerade noch nicht, das entscheidet das Management.'}`;
  const tipp = !v ? '' : !v.englisch ? 'Deine Stimme spricht bisher nur Deutsch. Nimm sie neu auf, dann kann sie auch Englisch und klingt besser.' : v.sekunden < 24 ? `Gelernt aus nur ${v.sekunden} Sekunden. Mit dem ganzen Text klingt sie mehr nach dir, nimm sie dafür neu auf.` : v.laut ? 'Im Hintergrund war es recht laut, das hört man mit. In einem ruhigen Raum klingt sie besser.' : `Gelernt aus ${v.sekunden} Sekunden. Sie spricht Deutsch und Englisch.`;
  $('#tipp').textContent = tipp;
}

// ---------- Ton abspielen. Über Web Audio, weil die Sicherheitsregeln der Seite keine Ton-Dateien aus dem Speicher erlauben ----------
let ctx = null, ton = null;
const audio = () => { ctx ??= new AudioContext(); ctx.resume(); return ctx; }; // direkt beim Tippen aufrufen, sonst bleibt Safari stumm
const still = () => { ton?.stop(); ton = null; };
async function spiele(daten, ende) {
  const c = audio(), src = c.createBufferSource();
  src.buffer = await c.decodeAudioData(daten);
  still(); ton = src; src.connect(c.destination);
  src.onended = () => { if (ton === src) ton = null; ende(); }; src.start();
}

// ---------- Pegel: ein Balken je Zehntelsekunde, wächst von links nach rechts ----------
let balken = [];
function malePegel() {
  const c = $('#pegel'), dpr = devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
  if (!w) return;
  c.width = w * dpr; c.height = h * dpr;
  const g = c.getContext('2d'), css = getComputedStyle(document.documentElement); g.scale(dpr, dpr);
  const platz = Math.floor(w / 6), zeig = balken.slice(-platz);
  for (let i = 0; i < platz; i++) {
    const v = zeig[i], x = i * 6, hoch = v === undefined ? 3 : Math.max(3, Math.min(1, v * 5) * h);
    g.fillStyle = v === undefined ? css.getPropertyValue('--raise-2') : css.getPropertyValue(rec ? '--green' : '--blue');
    g.beginPath(); g.roundRect(x, (h - hoch) / 2, 3, hoch, 1.5); g.fill();
  }
}
addEventListener('resize', malePegel);

// ---------- Aufnahme ----------
async function starte() {
  fehler(); still(); aufnahme = null; balken = [];
  const c = audio();
  let strom;
  $('#rec').disabled = true;
  try { strom = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: true, autoGainControl: false } }); }
  catch (e) { return fehler(e.name === 'NotFoundError' ? 'Es ist kein Mikrofon angeschlossen.' : 'Der Browser darf das Mikrofon nicht benutzen. Erlaube es in den Einstellungen der Seite und versuch es noch einmal.'); }
  finally { $('#rec').disabled = false; }
  if (!$('#ja').checked || $('#nimm').hidden) return strom.getTracks().forEach((t) => t.stop()); // inzwischen abgebrochen
  const typ = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find((t) => MediaRecorder.isTypeSupported(t));
  const r = new MediaRecorder(strom, { ...(typ ? { mimeType: typ } : {}), audioBitsPerSecond: 128_000 }), teile = [], quelle = c.createMediaStreamSource(strom), messer = c.createAnalyser(), werte = new Float32Array(1024), start = performance.now();
  messer.fftSize = 1024; quelle.connect(messer);
  const sek = () => (performance.now() - start) / 1000;
  const uhr = setInterval(() => {
    messer.getFloatTimeDomainData(werte);
    balken.push(Math.sqrt(werte.reduce((a, x) => a + x * x, 0) / werte.length)); malePegel();
    if (sek() >= MAX) r.stop();
  }, 100);
  let gesagt = ''; const sage = (t) => { if (t !== gesagt) stand(gesagt = t); }; // nur bei Änderung, sonst liest der Screenreader ununterbrochen vor
  const zeit = setInterval(() => { const s = sek(); label($('#rec'), s < MIN ? 'Aufnahme läuft' : 'Fertig'); $('#rec').disabled = s < MIN; sage(s < MIN ? 'Aufnahme läuft, lies den ganzen Text vor.' : 'Wenn du fertig bist, tippe auf Fertig.'); }, 250);
  r.ondataavailable = (e) => { if (e.data.size) teile.push(e.data); };
  r.onstop = () => {
    clearInterval(uhr); clearInterval(zeit); quelle.disconnect(); strom.getTracks().forEach((t) => t.stop()); rec = null; $('#pult').classList.remove('laeuft');
    if (r.verworfen) return leeren();
    $('#rec').disabled = false; $('#rec').classList.remove('btn-primary'); label($('#rec'), 'Noch einmal');
    aufnahme = new Blob(teile, { type: r.mimeType }); malePegel();
    const leise = [...balken].sort((a, b) => b - a)[Math.floor(balken.length / 5)] < 0.004; // gleichmäßig laut macht es der Server
    stand(leise ? 'Das war sehr leise. Geh näher ans Mikrofon und nimm noch einmal auf.' : `${Math.round(sek())} Sekunden aufgenommen. Hör kurz rein, ob alles gut klingt.`);
    $('#hoer').hidden = $('#nimmsie').hidden = false;
  };
  rec = r; r.start(); $('#pult').classList.add('laeuft'); $('#vorlesen').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); $('#hoer').hidden = $('#nimmsie').hidden = true; $('#rec').classList.add('btn-primary');
}
const verwirf = () => { if (rec) { rec.verworfen = true; rec.stop(); } else leeren(); };
function leeren() { // zurück auf Anfang
  aufnahme = null; balken = []; still(); $('#hoer').hidden = $('#nimmsie').hidden = true; $('#rec').classList.add('btn-primary'); label($('#rec'), 'Aufnahme starten');
  $('#rec').disabled = false; $('#ja').checked = false; $('#pult').inert = true; malePegel(); stand('Such dir einen ruhigen Raum und lies den Text ganz normal vor.');
}
const sperre = (an) => { for (const b of document.querySelectorAll('#bereich button, #ja')) b.disabled = an; };
async function frage(pfad, o) {
  const r = await fetch(`/api/stimme${pfad}`, o).catch(() => { throw new Error('Keine Verbindung zum Server. Bitte versuch es noch einmal.'); });
  if (!r.ok) throw new Error((await r.json().catch(() => null))?.error || 'Das hat nicht geklappt. Bitte versuch es noch einmal.');
  return r;
}

/** Fragt nach, bis der Server die Aufnahme verarbeitet hat. Eine kurze Unterbrechung der Verbindung zählt nicht als Fehler. */
async function warteAufStimme() {
  const ende = Date.now() + 360_000;
  while (me.arbeitet) {
    if (Date.now() > ende) throw new Error('Das hat zu lange gedauert. Bitte versuch es später noch einmal.');
    await new Promise((r) => { setTimeout(r, 3000); });
    me = await frage('').then((r) => r.json()).catch(() => me);
  }
  if (me.fehler) throw new Error(me.fehler);
  if (!me.stimme) throw new Error('Der Server wurde währenddessen neu gestartet. Bitte versuch es noch einmal.');
}

$('#ja').addEventListener('change', () => { if ($('#ja').checked) { $('#pult').inert = false; $('#pult').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } else verwirf(); malePegel(); });
$('#rec').addEventListener('click', () => { if (rec) rec.stop(); else starte(); });
$('#hoer').addEventListener('click', async () => {
  const b = $('#hoer'); if (ton) return still();
  audio(); label(b, 'Stopp');
  try { await spiele(await aufnahme.arrayBuffer(), () => label(b, 'Anhören')); } catch { label(b, 'Anhören'); fehler('Die Aufnahme lässt sich nicht abspielen. Bitte nimm sie noch einmal auf.'); }
});
$('#nimmsie').addEventListener('click', async () => {
  fehler(); still(); sperre(true); label($('#nimmsie'), 'Wird übernommen …'); stand('Deine Stimme wird übernommen. Das kann ein paar Minuten dauern, lass die Seite offen.');
  try {
    me = await (await frage('', { method: 'POST', headers: { 'X-Zustimmung': String(me.fassung), 'Content-Type': 'application/octet-stream' }, body: aufnahme })).json();
    await warteAufStimme();
    neuAufnehmen = false; leeren(); zeige(); $('#titel').focus();
  } catch (e) { fehler(e.message); stand('Deine Aufnahme ist noch da.'); }
  sperre(false); label($('#nimmsie'), 'Stimme übernehmen');
});
$('#probe').addEventListener('click', async () => {
  const b = $('#probe'), zurueck = () => { sperre(false); label(b, 'Sprechen lassen'); }, text = $('#probe-text').value.trim();
  fehler(); if (!text) return fehler('Bitte schreib zuerst einen Satz.');
  audio(); sperre(true); label(b, 'Einen Moment …');
  try { const r = await frage('/probe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) }); await spiele(await r.arrayBuffer(), zurueck); label(b, 'Spricht …'); } catch (e) { zurueck(); fehler(e.message); }
});
$('#neu').addEventListener('click', () => { neuAufnehmen = true; fehler(); still(); leeren(); zeige(); malePegel(); $('#titel').focus(); });
$('#zurueck').addEventListener('click', () => { verwirf(); neuAufnehmen = false; fehler(); zeige(); $('#titel').focus(); });
$('#weg').addEventListener('click', async () => {
  if (!confirm('Deine Stimme endgültig löschen? Ayvo kann dann nicht mehr mit ihr sprechen.')) return;
  fehler(); sperre(true);
  try { me = await (await frage('', { method: 'DELETE' })).json(); neuAufnehmen = false; leeren(); zeige(); malePegel(); } catch (e) { fehler(e.message); }
  sperre(false);
});

(async () => {
  document.querySelectorAll('[data-icon]').forEach((el) => el.replaceWith(icon(el.dataset.icon)));
  const err = new URLSearchParams(location.search).get('fehler');
  history.replaceState(null, '', '/stimme');
  const res = await fetch('/api/stimme').catch(() => null);
  if (!res?.ok) {
    const msg = { login: 'Die Anmeldung hat nicht geklappt. Bitte versuche es erneut.', server: 'Du bist nicht auf dem Ayvo-Discord-Server.' }[err];
    $('#login-error').textContent = msg ?? ''; $('#login-error').hidden = !msg; $('#login').hidden = false;
    return;
  }
  me = await res.json();
  $('#app').hidden = false;
  $('#me-avatar').src = me.avatar; $('#me-name').textContent = me.name; $('#me-tag').textContent = `@${me.tag}`;
  $('#logout').addEventListener('click', async () => { await fetch('/auth/logout', { method: 'POST', headers: { 'Content-Type': 'application/json' } }); location.href = '/stimme'; });
  $('#vorlesen').textContent = me.vorlesen;
  $('#punkte').append(...me.zustimmung.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
  zeige(); malePegel();
  if (me.fehler) fehler(me.fehler);
  if (me.arbeitet) { // Seite während der Verarbeitung neu geladen
    sperre(true); stand('Deine letzte Aufnahme wird noch verarbeitet. Das kann ein paar Minuten dauern.');
    await warteAufStimme().then(() => { leeren(); zeige(); }, (e) => { leeren(); fehler(e.message); }); sperre(false);
  }
  if (!navigator.mediaDevices || !window.MediaRecorder) { $('#rec').disabled = true; fehler('Dieser Browser kann nicht aufnehmen. Nimm Chrome, Edge, Firefox oder Safari in einer aktuellen Fassung.'); }
})();
