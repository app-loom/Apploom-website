(function () {
  if (document.documentElement.hasAttribute('data-footer-loaded')) return;
  document.documentElement.setAttribute('data-footer-loaded', '');

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
