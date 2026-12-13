/* LangFanatic – jemné animace
   1) karty a dlaždice se při scrollování objeví zdola (jen jednou)
   2) tlačítko „Nahoru“ u dlouhých stránek
   3) horní lišta se při scrollování zmenší
   4) karty se na počítači lehce naklání podle myši
   Kdo má v systému zapnuté omezení pohybu, uvidí jen tlačítko „Nahoru“ a zmenšenou lištu bez animace. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const app = document.getElementById('app');

  /* ---------- 1) objevování při scrollu ---------- */
  const REVEAL = '.tile, .card, .flash-wrap, .home-sec, .wod-card';
  const seen = new WeakSet();
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    let i = 0;
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      el.style.animationDelay = Math.min(i++, 6) * 50 + 'ms';
      el.classList.add('rv-in');
      el.addEventListener('animationend', () => { el.classList.remove('rv', 'rv-in'); el.style.animationDelay = ''; }, { once: true });
    });
  }, { rootMargin: '0px 0px -40px 0px', threshold: 0 }) : null;

  function scanReveal() {
    if (!io || !app || reduce.matches) return;
    const fold = window.innerHeight;
    app.querySelectorAll(REVEAL).forEach(el => {
      if (seen.has(el)) return;
      seen.add(el);
      // vnořené prvky nechá animovat s rodičem
      if (el.parentElement && el.parentElement.closest(REVEAL)) return;
      // co je vidět hned po načtení, zůstane na místě (žádné problikávání)
      if (el.getBoundingClientRect().top < fold) return;
      el.classList.add('rv');
      io.observe(el);
    });
  }
  if (app) {
    new MutationObserver(() => scanReveal()).observe(app, { childList: true });
    scanReveal();
  }

  /* ---------- 2) tlačítko Nahoru + 3) menší lišta ---------- */
  const top = document.createElement('button');
  top.type = 'button';
  top.className = 'to-top';
  top.setAttribute('aria-label', 'Nahoru na začátek stránky');
  top.title = 'Nahoru';
  top.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  top.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
    if (app) app.focus({ preventScroll: true });
  });
  document.body.appendChild(top);

  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = window.scrollY;
    document.body.classList.toggle('scrolled', y > 40);
    top.classList.toggle('show', y > window.innerHeight * 1.2);
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- 4) naklánění karet podle myši ---------- */
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const TILT = '.tile, .flash';
  const MAX = 4; // stupně
  let cur = null;
  function reset(el) { el.style.transform = ''; el.classList.remove('tilting'); }
  document.addEventListener('pointermove', e => {
    if (!fine.matches || reduce.matches || e.pointerType !== 'mouse') return;
    const el = e.target.closest && e.target.closest(TILT);
    if (cur && cur !== el) { reset(cur); cur = null; }
    if (!el) return;
    cur = el;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.classList.add('tilting');
    el.style.transform = `perspective(900px) rotateX(${(-py * MAX).toFixed(2)}deg) rotateY(${(px * MAX).toFixed(2)}deg)`;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { if (cur) { reset(cur); cur = null; } });
  document.addEventListener('mouseout', e => { if (cur && !e.relatedTarget) { reset(cur); cur = null; } });
})();
