'use strict';

// El contenido siempre se ve; solo animamos un título al entrar por primera vez.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!reduce.matches) entry.target.classList.add('architecture-reveal');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.3 });
  document.querySelectorAll('[data-architecture-reveal]').forEach((title) => observer.observe(title));
})();
