// YazanTouch — Interactivity
(function() {
  const d = document;
  const navToggle = d.querySelector('.nav-toggle');
  const nav = d.getElementById('primary-nav');
  const themeToggle = d.getElementById('theme-toggle');
  const genreSearch = d.getElementById('genreSearch');
  const toTop = d.getElementById('toTop');
  const yearEl = d.getElementById('year');

  // Persisted theme
  const THEME_KEY = 'yt_theme';
  const setTheme = (mode) => {
    if (mode === 'light') {
      d.documentElement.classList.add('light');
    } else {
      d.documentElement.classList.remove('light');
    }
    localStorage.setItem(THEME_KEY, mode);
    themeToggle.textContent = mode === 'light' ? '🌞' : '🌙';
    themeToggle.setAttribute('aria-label', `Switch to ${mode === 'light' ? 'dark' : 'light'} mode`);
  };

  const initial = localStorage.getItem(THEME_KEY) || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  setTheme(initial);

  // Mobile nav
  navToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  // Theme toggle
  themeToggle?.addEventListener('click', () => {
    const isLight = d.documentElement.classList.contains('light');
    setTheme(isLight ? 'dark' : 'light');
  });

  // Genre search filter
  const cards = Array.from(d.querySelectorAll('.genre-card'));
  const filter = (q) => {
    const needle = q.trim().toLowerCase();
    cards.forEach(card => {
      const tags = (card.getAttribute('data-tags') || '').toLowerCase();
      const text = card.textContent.toLowerCase();
      const show = !needle || tags.includes(needle) || text.includes(needle);
      card.style.display = show ? '' : 'none';
    });
  };
  genreSearch?.addEventListener('input', (e) => filter(e.target.value));

  // Back to top visibility
  const onScroll = () => {
    if (window.scrollY > 400) toTop.classList.add('show');
    else toTop.classList.remove('show');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Current year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Smooth anchor scrolling for internal links
  d.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = d.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile nav after navigation
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
          navToggle?.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });
})();
