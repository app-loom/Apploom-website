(function () {
  if (document.documentElement.hasAttribute('data-hero-slider-loaded')) return;
  document.documentElement.setAttribute('data-hero-slider-loaded', '');

  let current = 0;
  const textSlides = document.querySelectorAll('#heroTextContainer .hero-slide');
  const bgImages = document.querySelectorAll('#heroImageContainer .hero-bg-image');
  let interval;
  let animating = false;
  const EXIT_DURATION = 1500;

  if (!textSlides.length) return;

  function goToSlide(index) {
    if (animating || index === current) return;
    animating = true;

    const currentTextSlide = textSlides[current];
    const currentImage = bgImages[current];

    // Exit phase: add exit animation classes
    currentTextSlide.classList.add('hero-text-exit');
    currentImage.classList.add('hero-image-exit');

    // Wait for exit animation to complete before switching
    setTimeout(function () {
      // Reset current slide
      currentTextSlide.classList.remove('hero-text-exit', 'slide-enter');
      var h1 = currentTextSlide.querySelector('h1');
      var p = currentTextSlide.querySelector('p');
      var btns = currentTextSlide.querySelector('.hero-actions');
      if (h1) h1.classList.remove('hero-stagger-h1');
      if (p) p.classList.remove('hero-stagger-p');
      if (btns) btns.classList.remove('hero-stagger-buttons');
      currentTextSlide.style.display = 'none';

      // Reset current image
      currentImage.classList.remove('hero-image-exit', 'hero-image-enter');
      currentImage.style.opacity = '0';
      currentImage.style.transform = '';

      // Show next slide
      var nextSlide = textSlides[index];
      var nextImg = bgImages[index];

      nextSlide.style.display = 'block';
      nextImg.style.opacity = '1';

      // Enter phase: trigger entrance animations via rAF
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          nextSlide.classList.add('slide-enter');
          nextImg.classList.add('hero-image-enter');

          var nextH1 = nextSlide.querySelector('h1');
          var nextP = nextSlide.querySelector('p');
          var nextBtns = nextSlide.querySelector('.hero-actions');
          if (nextH1) nextH1.classList.add('hero-stagger-h1');
          if (nextP) nextP.classList.add('hero-stagger-p');
          if (nextBtns) nextBtns.classList.add('hero-stagger-buttons');

          current = index;
          animating = false;
        });
      });
    }, EXIT_DURATION);
  }

  function nextSlide() {
    var next = (current + 1) % textSlides.length;
    if (next === current) return;
    goToSlide(next);
  }

  function startAutoplay() {
    stopAutoplay();
    interval = setInterval(nextSlide, 8000);
  }

  function stopAutoplay() {
    if (interval) {
      clearInterval(interval);
      interval = null;
    }
  }

  startAutoplay();
})();
