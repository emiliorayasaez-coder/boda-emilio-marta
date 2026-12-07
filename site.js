const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  nav.classList.toggle('is-open', open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Abrir menú');
  nav.classList.remove('is-open');
}));
const data = window.WEDDING_CONTENT || {};
document.querySelectorAll('[data-link]').forEach(link => {
  const value = data[link.dataset.link];
  if (value) {
    link.href = value;
    if (link.dataset.link === 'rsvpForm') {
      link.removeAttribute('aria-disabled');
      link.textContent = 'Confirmar asistencia';
      link.target = '_blank';
      link.rel = 'noreferrer';
      document.querySelector('.form-note')?.remove();
    }
  }
});

// La ceremonia comienza a las 13:00, hora peninsular española (UTC+2 en mayo).
const countdownTarget = new Date('2027-05-22T13:00:00+02:00').getTime();
function updateCountdown() {
  const remaining = Math.max(0, countdownTarget - Date.now());
  const units = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000)
  };
  Object.entries(units).forEach(([unit, value]) => {
    const output = document.querySelector(`[data-count="${unit}"]`);
    if (output) output.textContent = String(value).padStart(2, '0');
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);


document.querySelector('.copy-iban')?.addEventListener('click', async event => {
  const button = event.currentTarget;
  const status = document.querySelector('.copy-status');
  const iban = button.dataset.copyIban;
  try {
    await navigator.clipboard.writeText(iban);
    status.textContent = 'IBAN copiado';
  } catch {
    status.textContent = 'Selecciona y copia el IBAN';
    document.querySelector('#wedding-iban')?.focus?.();
  }
});
