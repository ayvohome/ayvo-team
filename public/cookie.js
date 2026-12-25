'use strict';
// Cookie-Hinweis: Ayvo setzt nur technisch notwendige Cookies (Anmeldung, Sitzung) und kein Tracking.
// Deshalb ist es ein Hinweis zum Wegklicken, keine Einwilligungsabfrage. Merkt sich die Bestätigung im Browser (Local Storage).
(() => {
  const css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = '/cookie.css';
  document.head.append(css);

  // Hilfe-Ecke unten links: führt zum Online-Support (nicht auf der Support-Seite selbst)
  if (!location.pathname.startsWith('/support')) {
    const KEY_H = 'ayvo-hilfe-zu';
    let closed = false; try { closed = !!sessionStorage.getItem(KEY_H); } catch { /* ohne Speicher: immer zeigen */ }
    if (!closed) {
      const h = document.createElement('div');
      h.className = 'hh';
      h.innerHTML = '<a class="hh-link" href="/support"><span class="hh-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24"/></svg></span><span class="hh-text"><strong>Du brauchst Hilfe?</strong><small>Wir helfen dir gerne</small></span></a><button type="button" class="hh-x" aria-label="Hinweis ausblenden"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>';
      h.querySelector('.hh-x').addEventListener('click', () => { try { sessionStorage.setItem(KEY_H, '1'); } catch { /* egal */ } h.remove(); });
      document.body.append(h);
    }
  }

  const KEY = 'ayvo-cookie-hinweis-v1';
  try { if (localStorage.getItem(KEY)) return; } catch { /* ohne Local Storage: Hinweis bleibt, kein Absturz */ }
  document.body.classList.add('has-ck');
  const box = document.createElement('div');
  box.className = 'ck'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Hinweis zu Cookies');
  box.innerHTML = '<p class="ck-text"><strong>Nur notwendige Cookies.</strong> Wir nutzen Cookies für die Anmeldung und den Betrieb der Seite. Kein Tracking, keine Werbung. <a href="/datenschutz#cookies">Mehr dazu</a></p><button type="button" class="ck-btn">Verstanden</button>';
  box.querySelector('button').addEventListener('click', () => {
    try { localStorage.setItem(KEY, '1'); } catch { /* nicht speicherbar: Hinweis kommt beim nächsten Besuch wieder */ }
    box.classList.add('out');
    document.body.classList.remove('has-ck');
    setTimeout(() => box.remove(), 300);
  });
  document.body.append(box);
})();
