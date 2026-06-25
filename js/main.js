// BonaCar Multimarcas — interações da landing page

document.addEventListener('DOMContentLoaded', () => {
  // Ano dinâmico no rodapé
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();


  // Cookie banner
  const cookie = document.getElementById('cookie');
  if (cookie) {
    const KEY = 'bonacar_cookie_consent';
    let stored = null;
    try { stored = localStorage.getItem(KEY); } catch (_) {}

    if (!stored) {
      setTimeout(() => cookie.classList.add('is-shown'), 1200);
    }
    const decide = (value) => {
      try { localStorage.setItem(KEY, value); } catch (_) {}
      cookie.classList.remove('is-shown');
    };
    document.getElementById('cookieAccept')?.addEventListener('click', () => decide('accepted'));
    document.getElementById('cookieReject')?.addEventListener('click', () => decide('rejected'));
    document.getElementById('cookieClose')?.addEventListener('click', () => decide('dismissed'));
  }

  // Reveal no scroll
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    items.forEach((el) => io.observe(el));
  }
});
