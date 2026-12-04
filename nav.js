/* ═══════════════════════════════════════════
   nav.js — Script partagé (Nathan Poret)
   • Lien actif automatique
   • Animations reveal au scroll
   • Barres de compétences animées
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Lien actif selon la page courante ── */
  let page = window.location.pathname.split('/').pop() || 'index.html';
  // Les fiches compétence dépendent de la page d'origine (Réalisations ou Stage)
  if (page === 'competence.html') {
    const from = new URLSearchParams(window.location.search).get('from');
    page = from === 'stage' ? 'stage.html' : 'rectorat.html';
  }
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === page ||
        (page === '' && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── 2. Animations au scroll (IntersectionObserver) ── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(
    '.cv-section, .project-card, .theme-card, .outil-card, .news-card, .comp-card, .recto-card, .pro-section, .rg-card, .vl-intro, .vl-scope-col, .vl-tool'
  ).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = Math.min(i * 0.06, 0.4) + 's';
    revealObserver.observe(el);
  });

  /* ── 3. Animation des barres de compétences ── */
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const target = fill.style.width;
        fill.style.width = '0';
        requestAnimationFrame(() => {
          setTimeout(() => { fill.style.width = target; }, 80);
        });
        barObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.bar-fill').forEach(el => barObserver.observe(el));

});
