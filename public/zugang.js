'use strict';
// Demo-Zugang: Anmeldung mit Discord, dann einmalig den persönlichen Code holen (src/demoapp.js).
const $ = (s) => document.querySelector(s);
const show = (id) => { for (const s of ['#zg-login', '#zg-get', '#zg-code', '#zg-locked']) $(s).hidden = s !== id; };
const ERR = { login: 'Die Anmeldung hat nicht geklappt. Bitte versuche es erneut.', server: 'Du bist nicht auf dem Ayvo-Discord-Server. Tritt zuerst bei und versuche es dann noch einmal.' };

function showCode(d) {
  $('#zg-out').textContent = d.code;
  if (d.demoUrl) { const a = $('#zg-open'); a.href = d.demoUrl; a.hidden = false; }
  show('#zg-code');
}

async function boot() {
  const err = new URLSearchParams(location.search).get('fehler');
  if (err) history.replaceState(null, '', location.pathname);
  let r, d;
  try { r = await fetch('/api/demo/code'); d = await r.json(); } catch { r = null; }
  if (!r || r.status === 401) {
    show('#zg-login');
    const msg = ERR[err]; $('#zg-err').textContent = msg ?? ''; $('#zg-err').hidden = !msg;
    return;
  }
  if (d?.locked) { $('#zg-locked-text').textContent = d.error; $('#zg-nda').hidden = !d.nda; return show('#zg-locked'); }
  if (!r.ok) { show('#zg-login'); $('#zg-err').textContent = d?.error ?? 'Das hat nicht geklappt.'; $('#zg-err').hidden = false; return; }
  $('#zg-name').textContent = d.name;
  if (d.has) return showCode(d);
  show('#zg-get');
  $('#zg-btn').addEventListener('click', async (e) => {
    const b = e.currentTarget; b.disabled = true; $('#zg-msg').textContent = 'Einen Moment …';
    try {
      const res = await fetch('/api/demo/code', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) { $('#zg-msg').textContent = out.error ?? 'Das hat nicht geklappt.'; b.disabled = false; return; }
      showCode(out);
    } catch { $('#zg-msg').textContent = 'Keine Verbindung. Bitte versuche es noch einmal.'; b.disabled = false; }
  });
}
$('#zg-copy').addEventListener('click', async (e) => {
  try { await navigator.clipboard.writeText($('#zg-out').textContent); e.currentTarget.textContent = 'Kopiert'; } catch { const r = document.createRange(); r.selectNodeContents($('#zg-out')); getSelection().removeAllRanges(); getSelection().addRange(r); e.currentTarget.textContent = 'Markiert: Strg+C'; }
});
boot();
