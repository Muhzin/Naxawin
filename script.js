const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#primary-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('is-open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#enquiry-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = `Website enquiry from ${data.get('company')}`;
  const body = [
    `Name: ${data.get('name')}`,
    `Company: ${data.get('company')}`,
    `Work email: ${data.get('email')}`,
    `Focus area: ${data.get('interest')}`,
    '',
    'Challenge:',
    data.get('message')
  ].join('\n');

  window.location.href = `mailto:info@naxawin.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
