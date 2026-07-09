(function () {
  if (document.documentElement.hasAttribute('data-faq-dropdown-loaded')) return;
  document.documentElement.setAttribute('data-faq-dropdown-loaded', '');

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-btn');
    if (!btn) return;

    const item = btn.closest('.border.rounded-lg');
    if (!item) return;

    const container = item.closest('#faqContainer');
    if (!container) return;

    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    container.querySelectorAll('.border.rounded-lg').forEach((el) => {
      el.querySelector('.faq-btn').setAttribute('aria-expanded', 'false');
      const answer = el.querySelector('.faq-answer');
      if (answer) answer.classList.remove('open');
      const icon = el.querySelector('.faq-icon');
      if (icon) icon.textContent = '+';
    });

    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      const answer = item.querySelector('.faq-answer');
      if (answer) answer.classList.add('open');
      const icon = btn.querySelector('.faq-icon');
      if (icon) icon.textContent = '\u2212';
    }
  });
})();