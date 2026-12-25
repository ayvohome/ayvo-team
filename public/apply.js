'use strict';
// Ayvo Bewerbungsformular. Inhalte von Nutzern werden nur als Text gesetzt, nie als HTML.

// Linien-Icons (basieren auf Lucide, ISC-Lizenz). Feste Werte, keine Nutzerdaten.
const ICONS = {
  login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5M15 12H3"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  send: '<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
};
const $ = (s) => document.querySelector(s);
function icon(name) {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  return t.content.firstChild;
}
const fmt = (ts) => new Date(ts).toLocaleString('de-DE', { dateStyle: 'long', timeStyle: 'short' });

function show(iconName, title, text) {
  $('#form').hidden = true;
  $('#state').hidden = false;
  $('#state-icon').replaceChildren(icon(iconName));
  $('#state-title').textContent = title;
  $('#state-text').textContent = text;
}

async function boot() {
  document.querySelectorAll('[data-icon]').forEach((el) => el.replaceWith(icon(el.dataset.icon)));
  const err = new URLSearchParams(location.search).get('fehler');
  history.replaceState(null, '', '/bewerben');
  const res = await fetch('/api/apply/me');
  if (!res.ok) {
    const msg = {
      login: 'Die Anmeldung hat nicht geklappt. Bitte versuche es erneut.',
      server: 'Du bist nicht auf dem Ayvo-Discord-Server. Tritt zuerst dem Server bei und melde dich dann erneut an.',
    }[err];
    $('#login-error').textContent = msg ?? '';
    $('#login-error').hidden = !msg;
    $('#login').hidden = false;
    return;
  }
  const me = await res.json();
  $('#app').hidden = false;
  $('#me-avatar').src = me.avatar;
  $('#me-name').textContent = me.name;
  $('#me-tag').textContent = `@${me.tag}`;
  $('#logout').addEventListener('click', async () => {
    await fetch('/auth/logout', { method: 'POST', headers: { 'Content-Type': 'application/json' } });
    location.reload();
  });

  if (!me.open) return show('lock', 'Bewerbungen sind gerade geschlossen', 'Schau später wieder vorbei oder frag im Discord nach.');
  if (me.nextAt) return show('clock', 'Deine Bewerbung liegt uns vor', `Wir melden uns über Discord. Eine neue Bewerbung ist ab dem ${fmt(me.nextAt)} möglich.`);

  $('#form').hidden = false;
  $('#f-name').value = me.name.slice(0, 60);
  const radios = (name, list, first) => list.map((p, i) => {
    const input = Object.assign(document.createElement('input'), { type: 'radio', name, value: p, required: true, checked: first && i === 0 });
    const label = document.createElement('label');
    label.className = 'choice-item';
    label.append(input, document.createTextNode(p));
    return label;
  });
  $('#positions').append(...radios('position', me.positions, true));
  $('#vibe').append(...radios('vibe', me.vibe ?? [], false));
  // GitHub und Vibe Coding nur bei Developer (und nur dann Pflicht)
  const devFields = () => {
    const dev = $('#form').position.value === 'Developer';
    $('#dev-fields').hidden = !dev;
    $('#dev-fields').querySelectorAll('input').forEach((el) => { el.required = dev; });
  };
  $('#positions').addEventListener('change', devFields);
  devFields();
  document.querySelectorAll('.count').forEach((c) => {
    const ta = document.getElementById(c.dataset.for);
    const upd = () => { c.textContent = `${ta.value.trim().length} / ${ta.maxLength}`; };
    ta.addEventListener('input', upd);
    upd();
  });
  $('#form').addEventListener('submit', submit);
}

async function submit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  const error = $('#form-error');
  error.hidden = true;
  const bad = [...form.querySelectorAll('input, textarea')].find((el) => !el.checkValidity() || (el.minLength > 0 && el.value.trim().length < el.minLength));
  if (bad) {
    error.textContent = bad.id === 'f-consent' ? 'Bitte bestätige die Einwilligung.'
      : bad.minLength > 0 ? `Bitte schreib bei „${bad.closest('.field').querySelector('span').firstChild.textContent.trim()}“ mindestens ${bad.minLength} Zeichen.`
        : 'Bitte fülle alle Pflichtfelder aus.';
    error.hidden = false;
    bad.focus();
    return;
  }
  const body = {
    name: $('#f-name').value, age: Number($('#f-age').value), position: form.position.value, hours: $('#f-hours').value,
    github: $('#f-github').value, vibe: form.vibe?.value ?? '',
    about: $('#f-about').value, experience: $('#f-experience').value, motivation: $('#f-motivation').value, consent: $('#f-consent').checked,
  };
  const btn = $('#submit');
  btn.disabled = true;
  try {
    const res = await fetch('/api/apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Das hat nicht geklappt. Bitte versuche es erneut.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    show('check', `Danke, ${body.name.trim()}!`, 'Deine Bewerbung ist eingegangen. Unser Team prüft sie und meldet sich über Discord bei dir.');
  } catch (err) {
    error.textContent = err.message;
    error.hidden = false;
    btn.disabled = false;
  }
}

boot();
