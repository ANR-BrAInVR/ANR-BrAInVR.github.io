/* Shared BrAInVR interface: project logos and reusable image carousels. */
(() => {
  const projects = ['marmovr', 'nemovr', 'marmoroomrecord', 'nemoreefrecord'];
  let disposeCarousels = [];

  function updateProjectLogo() {
    const path = window.location.pathname.toLowerCase();
    projects.forEach(project => {
      document.body.classList.toggle(`project-${project}`, path.includes(`/${project}/`));
    });
  }

  function initializeCarousel(carousel) {
    const track = carousel.querySelector('.doc-carousel-track');
    const slides = Array.from(track.querySelectorAll('.doc-slide'));
    const controls = carousel.querySelector('.doc-carousel-controls');
    const toggle = carousel.querySelector('[data-doc-toggle]');
    const status = carousel.querySelector('.doc-carousel-status');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const controller = new AbortController();
    const signal = controller.signal;
    let playing = !reduced.matches;
    let hovered = false;
    let timer;
    let scrollTimer;
    let manualScroll = false;
    controls.hidden = false;

    const step = () => slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
    const index = () => Math.round(track.scrollLeft / Math.max(1, step()));
    const last = () => Math.max(0, Math.ceil((track.scrollWidth - track.clientWidth) / Math.max(1, step())));

    function update(announce = false) {
      toggle.textContent = playing ? 'Pause' : 'Play';
      toggle.setAttribute('aria-label', playing ? 'Pause automatic rotation' : 'Start automatic rotation');
      status.setAttribute('aria-live', announce ? 'polite' : 'off');
      status.textContent = `View ${Math.min(index() + 1, last() + 1)} of ${last() + 1}`;
    }

    function move(delta, announce) {
      let next = index() + delta;
      if (next > last()) next = 0;
      if (next < 0) next = last();
      manualScroll = announce;
      track.scrollTo({
        left: Math.min(next * step(), track.scrollWidth - track.clientWidth),
        behavior: reduced.matches ? 'instant' : 'smooth'
      });
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => update(announce), 500);
    }

    function schedule() {
      clearInterval(timer);
      if (playing && !hovered && !document.hidden && document.contains(carousel) && last() > 0) {
        timer = setInterval(() => move(1, false), 4500);
      }
    }

    function pause() { playing = false; update(); schedule(); }
    carousel.querySelector('[data-doc-prev]').addEventListener('click', () => { pause(); move(-1, true); }, {signal});
    carousel.querySelector('[data-doc-next]').addEventListener('click', () => { pause(); move(1, true); }, {signal});
    toggle.addEventListener('click', () => { playing = !playing; update(); schedule(); }, {signal});
    carousel.addEventListener('mouseenter', () => { hovered = true; schedule(); }, {signal});
    carousel.addEventListener('mouseleave', () => { hovered = false; schedule(); }, {signal});
    carousel.addEventListener('focusin', pause, {signal});
    track.addEventListener('pointerdown', pause, {signal});
    track.addEventListener('wheel', pause, {signal, passive: true});
    track.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault(); pause(); move(event.key === 'ArrowRight' ? 1 : -1, true);
      }
    }, {signal});
    track.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => update(manualScroll), 200);
    }, {signal, passive: true});
    window.addEventListener('resize', () => { update(); schedule(); }, {signal});
    document.addEventListener('visibilitychange', schedule, {signal});
    reduced.addEventListener('change', () => { if (reduced.matches) pause(); }, {signal});
    update(); schedule();
    return () => { clearInterval(timer); clearTimeout(scrollTimer); controller.abort(); };
  }

  function initializePage() {
    disposeCarousels.forEach(dispose => dispose());
    updateProjectLogo();
    disposeCarousels = Array.from(document.querySelectorAll('.doc-carousel'), initializeCarousel);
  }

  if (typeof document$ !== 'undefined') document$.subscribe(initializePage);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializePage, {once: true});
  else initializePage();
})();
