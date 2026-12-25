'use strict';
// Ayvo Teamdaten: Teammitglieder prüfen ihre Angaben. Inhalte werden nur als Text gesetzt, nie als HTML.

// Linien-Icons (basieren auf Lucide, ISC-Lizenz). Feste Werte, keine Nutzerdaten.
const ICONS = {
  login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5M15 12H3"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
};
const $ = (s) => document.querySelector(s);
function icon(name) {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  return t.content.firstChild;
}
const fmt = (ts) => new Date(ts).toLocaleDateString('de-DE', { dateStyle: 'long' });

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
  history.replaceState(null, '', '/teamdaten');
  const res = await fetch('/api/teamdata');
  if (!res.ok) {
    const msg = {
      login: 'Die Anmeldung hat nicht geklappt. Bitte versuche es erneut.',
      server: 'Du bist nicht auf dem Ayvo-Discord-Server.',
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
  if (!me.team) return show('lock', 'Nur für das Ayvo Team', 'Dieses Formular ist für Teammitglieder. Möchtest du ins Team? Dann bewirb dich unter /bewerben.');

  const d = me.data ?? {};
  $('#form').hidden = false;
  $('#f-discord').value = `@${me.tag}`;
  $('#f-role').value = me.role ?? '';
  $('#f-first').value = d.firstName ?? '';
  $('#f-last').value = d.lastName ?? '';
  $('#f-age').value = d.age ?? '';
  $('#f-languages').value = d.languages ?? '';
  $('#f-availability').value = d.availability ?? '';
  $('#intro').textContent = d.checked
    ? `Zuletzt geprüft am ${fmt(d.at)}. Passt noch alles? Dann einfach erneut speichern.`
    : me.data ? 'Wir haben deine Angaben aus der Bewerbung übernommen. Bitte prüfe sie und speichere.'
      : 'Prüfe deine Angaben und speichere sie. So bleibt unsere Teamliste aktuell.';
  $('#form').addEventListener('submit', submit);
}

async function submit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  const error = $('#form-error');
  error.hidden = true;
  const bad = [...form.querySelectorAll('input:not([readonly])')].find((el) => !el.checkValidity() || (el.required && !el.value.trim()));
  if (bad) {
    error.textContent = bad.id === 'f-consent' ? 'Bitte bestätige die Einwilligung.' : 'Bitte fülle alle Pflichtfelder aus.';
    error.hidden = false;
    bad.focus();
    return;
  }
  const body = {
    firstName: $('#f-first').value, lastName: $('#f-last').value, age: Number($('#f-age').value),
    languages: $('#f-languages').value, availability: $('#f-availability').value, consent: $('#f-consent').checked,
  };
  const btn = $('#submit');
  btn.disabled = true;
  try {
    const res = await fetch('/api/teamdata', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Das hat nicht geklappt. Bitte versuche es erneut.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    show('check', `Danke, ${body.firstName.trim()}!`, 'Deine Teamdaten sind gespeichert. Ändert sich etwas, kannst du sie hier jederzeit anpassen.');
  } catch (err) {
    error.textContent = err.message;
    error.hidden = false;
    btn.disabled = false;
  }
}

boot();
