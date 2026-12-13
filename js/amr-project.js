(() => {
  const savedTheme = (() => {
    try { return localStorage.getItem('portfolio-theme') || 'light'; } catch (_) { return 'light'; }
  })();
  document.documentElement.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light';

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (!navToggle || !navLinks) return;

  function setNav(open) {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }
  navToggle.addEventListener('click', () => setNav(navToggle.getAttribute('aria-expanded') !== 'true'));
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setNav(false);
  });
  window.matchMedia('(min-width: 881px)').addEventListener('change', () => setNav(false));
})();
