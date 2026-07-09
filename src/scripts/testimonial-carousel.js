(function () {
  if (document.documentElement.hasAttribute('data-testimonial-loaded')) return;
  document.documentElement.setAttribute('data-testimonial-loaded', '');

  const slides = document.getElementById('testimonialSlides');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const container = document.getElementById('testimonialCarousel');

  if (!slides || !prevBtn || !nextBtn || !container) return;

  let current = 0;
  let interval;
  let totalReal = 0;
  let prefix = 0;

  function getPerPage() {
    return window.innerWidth < 768 ? 1 : 2;
  }

  function getCardW() {
    return container.clientWidth / getPerPage();
  }

  function rebuild() {
    slides.querySelectorAll('.clone').forEach(function (el) { el.remove(); });

    var items = slides.querySelectorAll('.testimonial-item');
    totalReal = items.length;
    if (totalReal === 0) return;

    var n = getPerPage();

    for (var i = totalReal - n; i < totalReal; i++) {
      var c = items[i].cloneNode(true);
      c.classList.add('clone');
      slides.insertBefore(c, slides.firstChild);
    }

    for (var i = 0; i < n; i++) {
      var c = items[i].cloneNode(true);
      c.classList.add('clone');
      slides.appendChild(c);
    }

    prefix = n;
    current = prefix;
    snap(current);
  }

  function snap(pos) {
    slides.style.transition = 'none';
    slides.style.transform = 'translateX(-' + (pos * getCardW()) + 'px)';
    slides.offsetHeight;
    slides.style.transition = 'transform 0.5s ease';
    current = pos;
  }

  function goTo(pos) {
    var max = prefix + totalReal - 1;
    var min = prefix;
    var w = getCardW();

    if (pos > max) {
      slides.style.transition = 'transform 0.5s ease';
      slides.style.transform = 'translateX(-' + (pos * w) + 'px)';
      current = pos;
      var h = function () {
        slides.removeEventListener('transitionend', h);
        snap(min);
      };
      slides.addEventListener('transitionend', h);
      return;
    }

    if (pos < min) {
      slides.style.transition = 'transform 0.5s ease';
      slides.style.transform = 'translateX(-' + (pos * w) + 'px)';
      current = pos;
      var h = function () {
        slides.removeEventListener('transitionend', h);
        snap(max);
      };
      slides.addEventListener('transitionend', h);
      return;
    }

    current = pos;
    slides.style.transition = 'transform 0.5s ease';
    slides.style.transform = 'translateX(-' + (current * w) + 'px)';
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function start() {
    stop();
    interval = setInterval(next, 5000);
  }

  function stop() {
    if (interval) { clearInterval(interval); interval = null; }
  }

  rebuild();

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(rebuild, 200);
  });

  nextBtn.addEventListener('click', function () { stop(); next(); start(); });
  prevBtn.addEventListener('click', function () { stop(); prev(); start(); });
  container.addEventListener('mouseenter', stop);
  container.addEventListener('mouseleave', start);

  start();
})();
