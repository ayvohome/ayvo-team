'use strict';
// Geheimhaltungsvereinbarung der Beta: Anmeldung mit Discord, Text lesen, elektronisch zustimmen (src/nda.js).
const $ = (s) => document.querySelector(s);
const show = (id) => { for (const s of ['#nd-login', '#nd-locked', '#nd-form', '#nd-done']) $(s).hidden = s !== id; };
const ERR = { login: 'Die Anmeldung hat nicht geklappt. Bitte versuche es erneut.', server: 'Du bist nicht auf dem Ayvo-Discord-Server.' };
const day = (t) => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });

function render(d) {
  $('#nd-name').textContent = d.name;
  $('#nd-text').replaceChildren(...d.nda.sections.flatMap((s) => {
    const h = document.createElement('h3'); h.textContent = s.title;
    return [h, ...s.paragraphs.map((p) => { const e = document.createElement('p'); e.textContent = p; return e; })];
  }));
  const v = document.createElement('p'); v.className = 'nda-ver'; v.textContent = `Fassung ${d.nda.version}`; $('#nd-text').append(v);
}

async function boot() {
  const err = new URLSearchParams(location.search).get('fehler');
  if (err) history.replaceState(null, '', location.pathname);
  let r, d;
  try { r = await fetch('/api/nda'); d = await r.json(); } catch { r = null; }
  if (!r || r.status === 401) { show('#nd-login'); const m = ERR[err]; $('#nd-err').textContent = m ?? ''; $('#nd-err').hidden = !m; return; }
  if (d?.locked) { $('#nd-locked-text').textContent = d.error; return show('#nd-locked'); }
  if (!r.ok) { show('#nd-login'); $('#nd-err').textContent = d?.error ?? 'Das hat nicht geklappt.'; $('#nd-err').hidden = false; return; }
  if (d.signed) { $('#nd-done-text').textContent = `Du hast die Vereinbarung am ${day(d.signed.at)} bestätigt (${d.signed.name}).`; $('#nd-zugang').href = d.zugangUrl; return show('#nd-done'); }
  render(d); show('#nd-form');
  $('#nd-btn').addEventListener('click', async (e) => {
    const b = e.currentTarget, say = (t) => { $('#nd-msg').textContent = t; };
    b.disabled = true; say('Einen Moment …');
    try {
      const res = await fetch('/api/nda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fullName: $('#nd-full').value, over18: $('#nd-18').checked, agree: $('#nd-agree').checked }) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) { say(out.error ?? 'Das hat nicht geklappt.'); b.disabled = false; return; }
      $('#nd-done-text').textContent = 'Wir haben deine Zustimmung gespeichert und dich freigeschaltet. Eine Bestätigung kommt in einer Direktnachricht.';
      if (out.zugangUrl) $('#nd-zugang').href = out.zugangUrl;
      show('#nd-done'); window.scrollTo({ top: 0 });
    } catch { say('Keine Verbindung. Bitte versuche es noch einmal.'); b.disabled = false; }
  });
}
boot();
