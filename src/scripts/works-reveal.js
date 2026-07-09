(function () {
  if (document.documentElement.hasAttribute('data-works-reveal-loaded')) return;
  document.documentElement.setAttribute('data-works-reveal-loaded', '');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const parent = entry.target;
          const image = parent.querySelector('[data-reveal="image"]');
          const content = parent.querySelector('[data-reveal="content"]');
          if (image) {
            image.classList.add('visible');
          }
          if (content) {
            content.classList.add('visible');
          }
          observer.unobserve(parent);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('[data-reveal-parent]').forEach((el) => {
    observer.observe(el);
  });
})();
