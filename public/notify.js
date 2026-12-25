'use strict';
// Glocke oben rechts auf allen Team-Seiten (Panel, developers., drive., Webmail): Tickets, Bewerbungen, Aufgaben, Beta-Meldungen
// und neue Mails aus /api/feed. Gelesen merkt sich der Browser (localStorage). Inhalte nur als Text gesetzt, nie als HTML.
(() => {
  if (navigator.userAgent.includes('AyvoDesktop/')) return; // die Desktop-App hat ihre eigene Glocke
  const me = document.querySelector('.topbar .me');
  if (!me) return;
  const PATHS = { // Linien-Icons (Lucide, ISC-Lizenz)
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    team: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
    dev: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
  };
  const icon = (n) => {
    const t = document.createElement('template');
    t.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[n] ?? PATHS.bell}</svg>`;
    return t.content.firstChild;
  };
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
  const ago = (ts) => {
    const m = Math.round((Date.now() - ts) / 60000);
    if (m < 1) return 'gerade eben';
    if (m < 60) return `vor ${m} Min.`;
    if (m < 1440) return `vor ${Math.round(m / 60)} Std.`;
    return new Date(ts).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' });
  };

  const btn = el('button', 'icon-btn notify-btn', icon('bell'));
  btn.type = 'button';
  btn.setAttribute('aria-haspopup', 'true');
  btn.setAttribute('aria-expanded', 'false');
  const badge = el('span', 'notify-badge');
  badge.hidden = true;
  btn.append(badge);
  const list = el('ul', 'notify-list');
  const readAll = el('button', 'btn notify-read', icon('check'), 'Alle gelesen');
  readAll.type = 'button';
  const panel = el('div', 'card notify-panel', el('div', 'notify-head', el('strong', '', 'Benachrichtigungen'), readAll), list);
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Benachrichtigungen');
  me.prepend(btn);
  document.body.append(panel);

  let items = [];
  let seen = Number(localStorage.getItem('ayvo-notify-seen')) || 0;
  let shownSeen = seen; // was beim Öffnen neu war, bleibt markiert, solange die Liste offen ist
  function render() {
    const fresh = items.filter((i) => i.at > seen).length;
    badge.hidden = !fresh;
    badge.textContent = fresh > 9 ? '9+' : String(fresh);
    btn.setAttribute('aria-label', fresh ? `Benachrichtigungen, ${fresh} neu` : 'Benachrichtigungen');
    btn.title = btn.getAttribute('aria-label');
    list.replaceChildren(...(items.length ? items.map((i) => {
      const a = el('a', `notify-item${i.at > shownSeen ? ' unread' : ''}`, el('span', 'notify-icon', icon(i.area)),
        el('span', 'notify-text', el('strong', '', i.title), el('span', '', i.body), el('small', '', ago(i.at))));
      a.href = i.url;
      return el('li', '', a);
    }) : [el('li', 'notify-empty', 'Keine neuen Benachrichtigungen in den letzten 7 Tagen.')]));
  }
  function markRead() {
    seen = Math.max(seen, ...items.map((i) => i.at), Date.now());
    localStorage.setItem('ayvo-notify-seen', String(seen));
    render();
  }
  function toggle(open) {
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    if (open) { shownSeen = seen; markRead(); }
  }
  btn.addEventListener('click', () => toggle(panel.hidden));
  readAll.addEventListener('click', () => { shownSeen = Date.now(); markRead(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { toggle(false); btn.focus(); } });
  document.addEventListener('click', (e) => { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) toggle(false); });

  async function load() {
    const res = await fetch('/api/feed').catch(() => null);
    if (res?.status === 401) return false; // nicht angemeldet: keine Glocke
    if (res?.ok) { items = (await res.json()).items; render(); }
    return true;
  }
  load().then((ok) => { if (ok) setInterval(load, 30_000); else btn.hidden = true; });
})();
