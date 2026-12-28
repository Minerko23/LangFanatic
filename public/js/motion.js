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

/* ---------- druhá várka: animace, které pomáhají učení ---------- */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const once = (el, cls) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); el.addEventListener('animationend', () => el.classList.remove(cls), { once: true }); };
  const ART = { der: 'm', die: 'f', das: 'n' };

  /* 1) reakce na odpověď: chyba zatřese, správně pulzne; člen der/die/das problikne svou barvou */
  document.addEventListener('lf:answer', e => {
    if (reduce.matches) return;
    const { ok, wrap, correct } = e.detail || {};
    const body = wrap && wrap.querySelector('.quiz-body'); if (!body) return;
    const target = body.querySelector('.answer-input') || body.querySelector(ok ? '.opt.ok' : '.opt.bad') || body.querySelector('.order-area, .chips, .match') || body;
    once(target, ok ? 'lf-pop' : 'lf-shake');
    const fb = wrap.querySelector('.feedback'); if (fb) once(fb, 'lf-fb-in');
    const art = ok && typeof correct === 'string' && (correct.trim().toLowerCase().match(/^(der|die|das)(\s|$)/) || [])[1];
    if (art) once(target, 'lf-art-' + ART[art]);
  });

  /* 2) oslava: od 70 % konfety a procenta se nasčítají */
  function countUp(el, to) {
    if (!el || !/^\d+\s*%$/.test(el.textContent.trim())) return;
    const t0 = performance.now(), dur = 900;
    const step = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = v + ' %'; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function confetti() {
    const c = document.createElement('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1);
    c.className = 'lf-confetti'; c.setAttribute('aria-hidden', 'true');
    const W = innerWidth, H = innerHeight; c.width = W * dpr; c.height = H * dpr;
    document.body.appendChild(c);
    const g = c.getContext('2d'); g.scale(dpr, dpr);
    const COLORS = ['#E5383B', '#15171C', '#2563EB', '#DB2777', '#059669', '#F5B700'];
    const P = Array.from({ length: 140 }, (_, i) => {
      const left = i % 2 === 0, a = (left ? -60 : -120) * Math.PI / 180 + (Math.random() - .5) * .8, v = 9 + Math.random() * 8;
      return { x: left ? 0 : W, y: H * .75, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 6 + Math.random() * 6, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: COLORS[i % COLORS.length] };
    });
    const t0 = performance.now();
    const frame = t => {
      const el = t - t0; g.clearRect(0, 0, W, H);
      P.forEach(p => { p.vy += .28; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.globalAlpha = Math.max(0, 1 - el / 2400); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); });
      if (el < 2400) requestAnimationFrame(frame); else c.remove();
    };
    requestAnimationFrame(frame);
  }
  document.addEventListener('lf:party', () => { if (!reduce.matches) confetti(); });
  document.addEventListener('lf:finish', e => {
    const { pct, wrap } = e.detail || {};
    const big = wrap && wrap.querySelector('.result .big');
    if (reduce.matches) return;
    if (big) { countUp(big, pct); once(big, 'lf-pop'); }
    if (pct >= 70) setTimeout(confetti, 150);
  });

  /* 3) ukazatele pokroku se plynule doplní, až jsou vidět */
  const app = document.getElementById('app');
  const fio = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => {
    if (!x.isIntersecting) return; fio.unobserve(x.target); x.target.classList.add('fill-go');
  }), { threshold: 0.4 }) : null;
  const done = new WeakSet();
  function scanFill() {
    if (!fio || !app || reduce.matches) return;
    app.querySelectorAll('.tile-bar, .plan-ring').forEach(el => { if (done.has(el)) return; done.add(el); el.classList.add('fill-wait'); fio.observe(el); });
  }
  if (app) { new MutationObserver(scanFill).observe(app, { childList: true, subtree: true }); scanFill(); }

  /* 4) kartičky se slovíčky: na mobilu tahem doprava = Umím, doleva = Ještě neumím */
  let drag = null;
  document.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    const card = e.target.closest && e.target.closest('.flash'); if (!card) return;
    const wrap = card.closest('.flash-wrap'); if (!wrap || !wrap.querySelector('#know')) return;
    drag = { card, wrap, x: e.clientX, y: e.clientY, dx: 0, on: false, id: e.pointerId };
  }, { passive: true });
  document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.on) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return; drag.on = true; drag.card.classList.add('swiping'); }
    drag.dx = dx;
    drag.card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
    drag.card.dataset.swipe = dx > 40 ? 'know' : dx < -40 ? 'again' : '';
  }, { passive: true });
  const endDrag = e => {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const { card, wrap, dx, on } = drag; drag = null;
    if (!on) return;
    card.classList.remove('swiping');
    // klik po tažení kartu neotočí
    const eat = ev => { ev.stopImmediatePropagation(); ev.preventDefault(); };
    card.addEventListener('click', eat, { capture: true, once: true });
    setTimeout(() => card.removeEventListener('click', eat, { capture: true }), 400);
    if (Math.abs(dx) > 90) {
      const dir = dx > 0 ? 1 : -1;
      card.style.transition = 'transform .22s ease-in, opacity .22s';
      card.style.transform = `translateX(${dir * innerWidth}px) rotate(${dir * 20}deg)`; card.style.opacity = '0';
      setTimeout(() => { const b = wrap.querySelector(dir > 0 ? '#know' : '#again'); if (b) b.click(); }, 200);
    } else {
      card.style.transition = 'transform .25s cubic-bezier(.3,1.4,.5,1)'; card.style.transform = ''; delete card.dataset.swipe;
      setTimeout(() => { card.style.transition = ''; }, 260);
    }
  };
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);

  /* 5) postavička poskočí, když klikneš na další tip */
  document.addEventListener('click', e => {
    if (!e.target.closest || !e.target.closest('.tip-next') || reduce.matches) return;
    once(document.querySelector('.tip-mascot'), 'lf-hop');
  });
})();
