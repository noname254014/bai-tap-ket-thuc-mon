(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero entrance: trigger after first paint.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      $('.hero')?.classList.add('fx-hero');
      $('.hero')?.classList.add('fx-hero-live');
    });
  });

  // Extended scroll reveal.
  const targets = $$('.manifesto-grid > *, .display-title, .hypothesis-grid article, .process-item, .tool-card, .layer-card, .sequence-band, .scamper-mini, .score-panel, .handoff-flow, .prototype-head > *, .iframe-shell, .prototype-foot, .impact-grid > *, .calc-result, .feedback-grid > *, .screen-list > *, .resource-grid a, .resource-band .section-head, .footer-top, .footer h2');
  if ('IntersectionObserver' in window && !reduce) {
    targets.forEach((el, i) => {
      el.classList.add('fx-reveal');
      // Alternate directions for rhythm.
      const tag = el.tagName;
      if (tag === 'ARTICLE' || el.classList.contains('layer-card')) el.classList.add(i % 2 ? 'fx-right' : 'fx-left');
      if (el.classList.contains('iframe-shell') || el.classList.contains('score-panel')) el.classList.add('fx-scale');
    });
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('shown'); io.unobserve(entry.target); }
    }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(el => io.observe(el));
  }

  // Marquee ticker injected between hero and first section.
  if (!reduce) {
    const hero = $('.hero');
    const next = hero?.nextElementSibling;
    if (hero && next) {
      const ticker = document.createElement('div');
      ticker.className = 'fx-ticker';
      ticker.setAttribute('aria-hidden', 'true');
      const items = ['DESIGN THINKING', 'EMPATHIZE', 'DEFINE', 'IDEATE', 'PROTOTYPE', 'TEST', 'LƯỢT GIẶT', 'FIFO QUEUE', 'HANDOFF', 'SKD1111'];
      const half = items.map(t => `<span>${t}</span>`).join('');
      ticker.innerHTML = `<div class="fx-ticker-track">${half}${half}</div>`;
      hero.insertAdjacentElement('afterend', ticker);
    }
  }

  // Subtle parallax on hero art + grid while hero is on screen.
  const art = $('.hero-art');
  const grid = $('.hero-grid');
  let ticking = false;
  function parallax() {
    ticking = false;
    const y = scrollY;
    if (y < innerHeight * 1.2 && art) {
      // `translate` property composes with the float animation's `transform`.
      art.style.translate = `0 ${y * 0.06}px`;
      if (grid) grid.style.transform = `translateY(${y * 0.03}px)`;
    }
  }
  if (art && !reduce) {
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
    parallax();
  }

  // Back-to-top button.
  const top = document.createElement('button');
  top.className = 'fx-top';
  top.type = 'button';
  top.setAttribute('aria-label', 'Về đầu trang');
  top.textContent = '↑';
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  document.body.appendChild(top);
  const onScrollTop = () => top.classList.toggle('show', scrollY > innerHeight * 0.9);
  addEventListener('scroll', onScrollTop, { passive: true });
  onScrollTop();

  // Magnetic-lite hover on primary buttons (pointer devices only).
  if (!reduce && matchMedia('(pointer: fine)').matches) {
    $$('.hero-actions .btn, .proto-cta .btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) / r.width;
        const dy = (e.clientY - r.top - r.height / 2) / r.height;
        btn.style.translate = `${dx * 5}px ${dy * 4}px`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.translate = ''; });
    });
  }
})();
