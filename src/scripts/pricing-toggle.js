(function () {
  if (document.documentElement.hasAttribute('data-pricing-toggle-loaded')) return;
  document.documentElement.setAttribute('data-pricing-toggle-loaded', '');

  const toggle = document.getElementById('priceToggle');
  if (!toggle) return;

  const options = toggle.querySelectorAll('.price-toggle-option');
  const values = document.querySelectorAll('.price-value');
  const periods = document.querySelectorAll('.price-period');

  options.forEach((opt) => {
    opt.addEventListener('click', () => {
      options.forEach((o) => o.classList.remove('active'));
      opt.classList.add('active');
      const isYearly = opt.dataset.period === 'yearly';

      values.forEach((v) => {
        v.textContent = isYearly ? v.dataset.yearly : v.dataset.monthly;
      });
      periods.forEach((p) => {
        p.textContent = isYearly ? '/yearly' : '/monthly';
      });
    });
  });
})();
