'use strict';
// Ayvo Startseite: Icons einsetzen, Einladungslink und Mitgliederzahl laden, Uhr im Display.

// Alte Links aus #team-ticket-log zeigten auf /#ticket=<id>: ins Team-Panel weiterleiten.
if (/^#ticket=\d{17,20}$/.test(location.hash)) location.replace(`/panel${location.hash}`);

// Linien-Icons (basieren auf Lucide, ISC-Lizenz). Feste Werte, keine Nutzerdaten.
const ICONS = {
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5M15 12H3"/>',
  message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
  'arrow-left': '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
  thermo: '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  buoy: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24"/>',
  bell: '<path d="M10.27 21a2 2 0 0 0 3.46 0"/><path d="M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33"/>',
  flask: '<path d="M10 2v7.53a2 2 0 0 1-.21.9L4.72 20.55A1 1 0 0 0 5.62 22h12.76a1 1 0 0 0 .9-1.45l-5.07-10.12a2 2 0 0 1-.21-.9V2M8.5 2h7M7 16h10"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  home: '<path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
};
function icon(name) {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  return t.content.firstChild;
}
// Auch auf /befehle und /bewerbungen geladen, dort fehlen Uhr, Jahr usw.: dann still nichts tun
const byId = (id) => document.getElementById(id) ?? document.createElement('span');
document.querySelectorAll('[data-icon]').forEach((el) => el.replaceWith(icon(el.dataset.icon)));
byId('year').textContent = new Date().getFullYear();

function tick() {
  const now = new Date();
  byId('clock').textContent = now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  byId('date').textContent = now.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
}
tick();
setInterval(tick, 10_000);

// Display zum Ausprobieren: Szenen setzen das Licht, ein Klick auf einen Raum schaltet ihn an oder aus.
const ROOMS = { wohnzimmer: '21,5 °', kueche: '19,8 °', schlafzimmer: '18,4 °', flur: '20,1 °' };
const SCENES = {
  abend: { wohnzimmer: 72, kueche: 0, schlafzimmer: 20, flur: 40 },
  morgen: { wohnzimmer: 0, kueche: 100, schlafzimmer: 50, flur: 80 },
  kino: { wohnzimmer: 15, kueche: 0, schlafzimmer: 0, flur: 0 },
  aus: { wohnzimmer: 0, kueche: 0, schlafzimmer: 0, flur: 0 },
};
const light = { ...SCENES.abend };
const lastOn = {};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const home = document.body.classList.contains('home');

// Intro mit den Augen: einmal pro Sitzung, nicht bei Sprunglinks (#team); Klick oder Taste überspringt
let introLeft = 0;
if (home) {
  let seen = false;
  try { seen = sessionStorage.getItem('ayvo-intro') === '1'; sessionStorage.setItem('ayvo-intro', '1'); } catch { /* privater Modus */ }
  const skip = () => document.body.classList.add('seen');
  if (seen || location.hash || calm) skip();
  else introLeft = 2400;
  document.querySelector('.intro')?.addEventListener('click', skip);
  addEventListener('keydown', skip, { once: true });
}

// ---------- Ayvo-Augen: blinzeln von selbst, schauen zur Maus, lachen bei Freude ----------
const eyes = [...document.querySelectorAll('.eyes:not(.intro-eyes)')];
const blink = (el) => { el.classList.add('blink'); setTimeout(() => el.classList.remove('blink'), 130); };
const laugh = (el, ms = 1300) => {
  if (!el) return;
  el.classList.add('happy');
  clearTimeout(el.happyTimer);
  el.happyTimer = setTimeout(() => el.classList.remove('happy'), ms);
};
const look = (el, x, y) => { el.style.setProperty('--lx', `${x.toFixed(1)}px`); el.style.setProperty('--ly', `${y.toFixed(1)}px`); };
if (!calm) {
  const blinkLoop = (el) => setTimeout(() => {
    if (!el.classList.contains('happy') && !document.hidden) {
      blink(el);
      if (Math.random() < 0.25) setTimeout(() => blink(el), 260); // manchmal doppelt
    }
    blinkLoop(el);
  }, 2200 + Math.random() * 4200);
  eyes.forEach(blinkLoop);
  let px = null;
  let queued = false;
  let lastMove = 0;
  const aim = () => {
    queued = false;
    for (const el of eyes) {
      const r = el.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
      const max = r.height * 0.24;
      const dx = px.x - (r.left + r.width / 2);
      const dy = px.y - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 260) * max;
      look(el, (dx / d) * k * 1.3, (dy / d) * k * 0.7);
    }
  };
  addEventListener('pointermove', (e) => {
    px = { x: e.clientX, y: e.clientY };
    lastMove = Date.now();
    if (!queued) { queued = true; requestAnimationFrame(aim); }
  }, { passive: true });
  // Ohne Maus (Handy) oder wenn sie still steht: ab und zu ein Blick zur Seite
  setInterval(() => {
    if (Date.now() - lastMove < 4000 || document.hidden) return;
    for (const el of eyes) {
      const m = el.getBoundingClientRect().height * 0.24;
      if (Math.random() < 0.5) look(el, (Math.random() * 2 - 1) * m * 1.3, (Math.random() * 2 - 1) * m * 0.5);
    }
  }, 2600);
}
document.querySelector('.join')?.addEventListener('pointerenter', () => laugh(document.querySelector('.peek')));
function renderDevice() {
  const levels = Object.values(light);
  // Schein hinter dem Gerät: je mehr Licht an ist, desto wärmer leuchtet es
  document.querySelector('.device-wrap')?.style.setProperty('--glow', (0.12 + 0.88 * levels.reduce((s, v) => s + v, 0) / (levels.length * 100) * 1.6).toFixed(2));
  document.querySelectorAll('[data-room]').forEach((b) => {
    const v = light[b.dataset.room];
    b.style.setProperty('--lvl', (v / 100).toFixed(2));
    b.classList.toggle('on', v > 0);
    b.setAttribute('aria-pressed', String(v > 0));
    b.querySelector('small').textContent = `${ROOMS[b.dataset.room]} · ${v ? `Licht ${v} %` : 'Licht aus'}`;
  });
  document.querySelectorAll('[data-scene]').forEach((b) => {
    const on = Object.entries(SCENES[b.dataset.scene]).every(([room, v]) => light[room] === v);
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
}
const SAY = {
  abend: 'Abendlicht an. Das Wohnzimmer ist gemütlich gedimmt.',
  morgen: 'Guten Morgen. Küche hell, Flur an.',
  kino: 'Kino-Modus. Ich dimme alles für dich, viel Spaß.',
  aus: 'Alles aus. Gute Nacht.',
};
const screenEyes = document.querySelector('.screen-eyes');
function say(text) {
  const p = document.getElementById('assist');
  if (!p || p.textContent === text) return;
  p.classList.add('swap');
  setTimeout(() => { p.textContent = text; p.classList.remove('swap'); }, calm ? 0 : 220);
}
const setScene = (name) => { Object.assign(light, SCENES[name]); renderDevice(); say(SAY[name]); laugh(screenEyes, 1100); };
document.querySelectorAll('[data-scene]').forEach((b) => b.addEventListener('click', () => setScene(b.dataset.scene)));
renderDevice();
document.querySelectorAll('[data-room]').forEach((b) => b.addEventListener('click', () => {
  const room = b.dataset.room;
  if (light[room]) lastOn[room] = light[room];
  light[room] = light[room] ? 0 : lastOn[room] ?? 80;
  renderDevice();
  say(`${b.querySelector('b').textContent}: Licht ${light[room] ? `an, ${light[room]} %` : 'aus'}.`);
  if (light[room]) laugh(screenEyes, 800); else blink(screenEyes);
}));

let invite = null;
fetch('/api/public').then((r) => (r.ok ? r.json() : null)).then((p) => {
  if (!p) return;
  if (p.invite) {
    invite = p.invite;
    document.querySelectorAll('[data-invite]').forEach((a) => {
      a.href = p.invite;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }
  if (p.members) {
    const show = (n) => { byId('members-text').textContent = `${Math.round(n).toLocaleString('de-DE')} Mitglieder auf Discord`; };
    byId('members').hidden = false;
    if (calm || !home) return show(p.members);
    const t0 = performance.now() + introLeft;
    const step = (t) => { const k = Math.max(0, Math.min(1, (t - t0) / 1400)); show(p.members * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
}).catch(() => {});

// ---------- Warteliste ----------
const waitForm = document.querySelector('#wait-form');
if (waitForm) {
  const msg = document.querySelector('#wait-msg'), btn = waitForm.querySelector('button');
  const say = (text, bad) => { msg.textContent = text; msg.dataset.bad = bad ? '1' : ''; };
  const back = { ok: 'Danke, du bist bestätigt und stehst auf der Warteliste.', weg: 'Du wurdest von der Warteliste abgemeldet.', fehler: 'Dieser Link ist nicht mehr gültig.' }[new URLSearchParams(location.search).get('warteliste')];
  if (back) say(back, new URLSearchParams(location.search).get('warteliste') === 'fehler');
  fetch('/api/warteliste').then((r) => r.json()).then((w) => {
    if (w.count >= 100) { const c = document.querySelector('#wait-count'); c.textContent = `${w.count.toLocaleString('de-DE')} Menschen warten schon.`; c.hidden = false; }
  }).catch(() => {});
  waitForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = waitForm.email.value.trim();
    if (!email) return say('Bitte gib deine E-Mail-Adresse ein.', true);
    if (!waitForm.querySelector('#wait-consent').checked) return say('Bitte stimme der Information per E-Mail zu.', true);
    btn.disabled = true; say('Einen Moment …');
    try {
      const r = await fetch('/api/warteliste', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, name: waitForm.name.value.trim(), consent: true, website: waitForm.website.value }) });
      const out = await r.json().catch(() => ({}));
      if (!r.ok) return say(out.error || 'Das hat nicht geklappt. Bitte versuche es noch einmal.', true);
      say({ pending: 'Fast geschafft: Wir haben dir eine Mail geschickt. Mit dem Link darin bestätigst du deinen Eintrag.', already: 'Du stehst schon auf der Warteliste.', ok: 'Danke, du stehst auf der Warteliste.' }[out.status] ?? 'Danke!');
      if (out.status !== 'pending') waitForm.email.value = '';
    } catch { say('Keine Verbindung. Bitte versuche es noch einmal.', true); } finally { btn.disabled = false; }
  });
}

// ---------- Bewegung auf der Startseite (nicht bei „Bewegung reduzieren“) ----------
if (home && !calm) {
  document.documentElement.classList.add('motion');

  // Beim Scrollen hereingleiten, Geschwister gestaffelt
  const reveal = [...document.querySelectorAll('#ayvo > h2, #warteliste > *, .features > *, #community > div > *, .perks > li, .join-text > *, .steps > li, .join > .btn')];
  reveal.forEach((el) => {
    el.dataset.reveal = '';
    el.style.setProperty('--d', `${Math.min(6, [...el.parentElement.children].indexOf(el)) * 90}ms`);
  });
  const io = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  [...reveal, ...document.querySelectorAll('.steps')].forEach((el) => io.observe(el));

  // Das Display führt sich selbst vor, bis jemand es anfasst (und nur, solange man es sieht)
  const device = document.querySelector('.device');
  let seen = false;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(device);
  const order = ['kino', 'morgen', 'aus', 'abend'];
  let n = 0;
  const demo = setInterval(() => { if (seen && !document.hidden) setScene(order[n++ % order.length]); }, 4200);
  ['pointerdown', 'keydown'].forEach((ev) => device.addEventListener(ev, () => clearInterval(demo), { once: true }));
}

// ---------- Ayvo Assistent: feste Antworten aus den Infos dieser Seite, nichts geht an einen Server ----------
const QA = [
  ['Was ist Ayvo?', 'Ayvo ist eine ruhige Oberfläche für Home Assistant: Licht, Klima, Energie und Automationen an einem Ort. Zu Hause direkt im eigenen Netz, unterwegs über die Cloud.'],
  ['Wie komme ich auf den Discord?', 'Über „Discord beitreten“ hier auf der Seite. Dort gibt es Support, Updates als Erstes, das Beta-Programm und viele Setups zum Anschauen.', ['Discord beitreten', 'invite']],
  ['Ich brauche Hilfe', 'Auf unserem Discord öffnest du ein Ticket, dann meldet sich das Team bei dir. Du kannst auch in den Sprach-Support gehen und direkt mit jemandem reden.', ['Zum Discord', 'invite']],
  ['Kann ich mitmachen?', 'Sehr gern. Wir suchen Leute für Support, Moderation, Developer, Robotik und Cyber Security. Mit Discord anmelden, kurzes Formular ausfüllen, die Antwort kommt in einem privaten Ticket.', ['Jetzt bewerben', '/bewerben']],
  ['Gibt es eine Beta?', 'Ja. Im Beta-Programm testest du neue Funktionen vorab und gestaltest sie mit deinem Feedback mit. Wie du reinkommst, erfährst du auf dem Discord.', ['Zum Discord', 'invite']],
];
const panel = document.getElementById('assistant-panel');
if (panel) {
  const btn = document.querySelector('.assistant-btn');
  const log = document.getElementById('assistant-log');
  const chips = document.getElementById('assistant-chips');
  const headEyes = panel.querySelector('.eyes');
  const asked = new Set();
  const bubble = (who, text, link) => {
    const m = document.createElement('div');
    m.className = `chat-msg ${who}`;
    m.textContent = text;
    if (link) {
      const a = document.createElement('a');
      a.textContent = link[0];
      a.href = link[1] === 'invite' ? invite ?? '#community' : link[1];
      if (link[1] === 'invite' && invite) { a.target = '_blank'; a.rel = 'noopener'; }
      m.append(document.createElement('br'), a);
    }
    log.append(m);
    log.scrollTop = log.scrollHeight;
    return m;
  };
  const renderChips = () => {
    const left = QA.filter(([q]) => !asked.has(q));
    chips.replaceChildren(...left.map(([q, a, link]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = q;
      b.addEventListener('click', () => ask(q, a, link));
      return b;
    }));
    if (!left.length) bubble('bot', 'Mehr erzählen wir dir gern auf dem Discord.', ['Discord beitreten', 'invite']);
  };
  const ask = (q, a, link) => {
    asked.add(q);
    chips.replaceChildren();
    bubble('me', q);
    const typing = bubble('bot typing', '');
    typing.append(...[0, 1, 2].map(() => document.createElement('span')));
    blink(headEyes);
    setTimeout(() => {
      typing.remove();
      bubble('bot', a, link);
      laugh(headEyes, 1000);
      renderChips();
      chips.querySelector('button')?.focus({ preventScroll: true });
    }, calm ? 0 : 700);
  };
  const open = (on) => {
    panel.hidden = !on;
    btn.setAttribute('aria-expanded', String(on));
    btn.setAttribute('aria-label', on ? 'Ayvo Assistent schließen' : 'Ayvo Assistent öffnen');
    if (on && !log.childElementCount) {
      bubble('bot', 'Hi, ich bin der Ayvo Assistent. Was möchtest du wissen?');
      renderChips();
      laugh(headEyes);
    }
    if (on) chips.querySelector('button')?.focus({ preventScroll: true });
    else btn.focus({ preventScroll: true });
  };
  btn.addEventListener('click', () => open(panel.hidden));
  btn.addEventListener('pointerenter', () => laugh(btn.querySelector('.eyes'), 900));
  panel.querySelector('.assistant-close').addEventListener('click', () => open(false));
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
}
