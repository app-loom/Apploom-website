(function () {
  if (document.documentElement.hasAttribute('data-scroll-reveal-loaded')) return;
  document.documentElement.setAttribute('data-scroll-reveal-loaded', '');

  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger, .reveal-stagger-left, .reveal-stagger-right, .reveal-stagger-scale');
  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
})();
