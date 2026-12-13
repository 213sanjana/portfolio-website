(() => {
  const themeToggle = document.getElementById('themeToggle');
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (themeToggle) {
      themeToggle.textContent = theme === 'dark' ? 'Light' : 'Dark blue';
      themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark blue theme');
    }
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
  }
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('portfolio-theme') || 'light'; } catch (_) {}
  setTheme(savedTheme === 'dark' ? 'dark' : 'light');
  if (themeToggle) themeToggle.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
  const navToggle = document.getElementById('navToggle'), navLinks = document.getElementById('navLinks');
  function setNav(open) { navLinks.classList.toggle('open', open); navToggle.setAttribute('aria-expanded', String(open)); }
  navToggle.addEventListener('click', () => setNav(navToggle.getAttribute('aria-expanded') !== 'true'));
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setNav(false); });
  window.matchMedia('(min-width: 881px)').addEventListener('change', () => setNav(false));
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  function selectTab(index, focus = false) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(i));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault(); selectTab(next, true);
    });
  });
})();
