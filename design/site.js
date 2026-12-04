(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // nav: solid on scroll (pages with a light top start solid)
  const nav = $('#nav');
  if (nav) {
    const always = nav.classList.contains('solid-always');
    const onScroll = () => nav.classList.toggle('solid', always || scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // mark the current page in the menu
  const here = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a, .mmenu a').forEach(a => { if (a.getAttribute('href') === here) a.classList.add('current'); });

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.rv').forEach(el => io.observe(el));

  // counters
  const fmt = n => n.toLocaleString('en-US');
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count; cio.unobserve(el);
    if (reduce) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), d = 1800;
    const step = t => { const p = Math.min(1, (t - t0) / d), v = 1 - Math.pow(1 - p, 4); el.textContent = fmt(Math.round(to * v)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  // statement: words light up as you scroll
  $$('[data-words]').forEach(st => {
    st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
    const words = $$('.w', st);
    if (reduce) { words.forEach(w => w.classList.add('on')); return; }
    const tick = () => {
      const r = st.getBoundingClientRect(), vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (vh * .55)));
      const n = Math.round(p * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n));
    };
    addEventListener('scroll', tick, { passive: true }); tick();
  });

  // gentle parallax
  const px = $$('[data-parallax]');
  if (px.length && !reduce) {
    const tick = () => px.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.transform = `translateY(${(-p * 60) - 30}px)`;
    });
    addEventListener('scroll', tick, { passive: true }); tick();
  }

  // draggable photo tracks
  $$('.track').forEach(tr => {
    const ctrl = tr.previousElementSibling && $('.track-ctrl', tr.previousElementSibling);
    if (ctrl) $$('button', ctrl).forEach(b => b.onclick = () => tr.scrollBy({ left: +b.dataset.dir * 360, behavior: 'smooth' }));
    let down = false, sx = 0, sl = 0;
    tr.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = tr.scrollLeft; tr.classList.add('drag'); });
    addEventListener('pointerup', () => { down = false; tr.classList.remove('drag'); });
    tr.addEventListener('pointermove', e => { if (down) tr.scrollLeft = sl - (e.clientX - sx); });
  });

  // mobile menu
  const bg = $('#burger'), mm = $('#mmenu');
  if (bg && mm) {
    const set = o => { mm.classList.toggle('open', o); bg.textContent = o ? '✕' : '☰'; bg.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
    bg.onclick = () => set(!mm.classList.contains('open'));
    $$('a', mm).forEach(a => a.onclick = () => set(false));
  }

  // marquees loop seamlessly
  $$('.marquee-in').forEach(m => { m.innerHTML += m.innerHTML; });

  // video: click to play
  $$('[data-yt]').forEach(v => v.addEventListener('click', () => {
    v.innerHTML = `<iframe src="https://www.youtube.com/embed/${v.dataset.yt}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen title="${v.dataset.title || 'Video'}"></iframe>`;
  }, { once: true }));

  // photo lightbox
  const lbItems = $$('[data-lightbox] img');
  if (lbItems.length) {
    const lb = document.createElement('div'); lb.className = 'lightbox';
    lb.innerHTML = '<button class="lb-x" aria-label="Close">✕</button><button class="lb-p" aria-label="Previous">←</button><img alt=""><button class="lb-n" aria-label="Next">→</button>';
    document.body.appendChild(lb);
    const img = $('img', lb); let i = 0;
    const show = k => { i = (k + lbItems.length) % lbItems.length; img.src = lbItems[i].src; img.alt = lbItems[i].alt; };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    lbItems.forEach((el, k) => el.addEventListener('click', () => { show(k); lb.classList.add('open'); document.body.style.overflow = 'hidden'; }));
    $('.lb-x', lb).onclick = close; $('.lb-p', lb).onclick = () => show(i - 1); $('.lb-n', lb).onclick = () => show(i + 1);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  }

  // demo forms: show a thank-you state (no data is sent in the design preview)
  $$('form[data-demo]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); f.classList.add('sent');
  }));

  // copy account numbers
  $$('[data-copy]').forEach(b => b.addEventListener('click', () => {
    navigator.clipboard && navigator.clipboard.writeText(b.dataset.copy);
    const t = b.textContent; b.textContent = 'Copied'; b.classList.add('ok');
    setTimeout(() => { b.textContent = t; b.classList.remove('ok'); }, 1400);
  }));
})();
