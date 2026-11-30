(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav ---------- */
  const nav = $('#nav');
  const toggle = $('#navToggle');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));

  // Active link on scroll
  const navLinks = $$('#navLinks a:not(.btn)');
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(l => { const s = $(l.getAttribute('href')); if (s) sectionObs.observe(s); });

  /* ---------- Reveal on scroll ---------- */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    revealObs.observe(el);
  });

  /* ---------- Parallax (hero + gallery) ---------- */
  const heroBg = $('.hero__bg');
  const gItems = $$('[data-parallax]');
  let ticking = false;
  const parallax = () => {
    const y = window.scrollY;
    if (y < window.innerHeight) heroBg.style.transform = `scale(1.08) translateY(${y * 0.18}px)`;
    if (window.innerWidth >= 760) {
      gItems.forEach(el => {
        const r = el.getBoundingClientRect();
        const raw = (r.top + r.height / 2 - window.innerHeight / 2) * parseFloat(el.dataset.parallax);
        const off = Math.max(-60, Math.min(60, raw));
        el.style.transform = `translateY(${off}px)`;
      });
    }
    ticking = false;
  };
  if (!reduceMotion) {
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(parallax); ticking = true; } }, { passive: true });
    parallax();
  }

  /* ---------- Services accordion ---------- */
  $$('.acc-item').forEach(item => {
    $('.acc-item__head', item).addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      $$('.acc-item').forEach(i => { i.classList.remove('is-open'); $('.acc-item__head', i).setAttribute('aria-expanded', 'false'); });
      if (!wasOpen) { item.classList.add('is-open'); $('.acc-item__head', item).setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------- Counters ---------- */
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.count, start = performance.now(), dur = 1400;
      const tick = now => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObs.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(el => countObs.observe(el));

  /* ---------- How it works ---------- */
  const icon = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const STEPS = [
    { t: 'Brief', s: 'Tell us what you need', i: icon('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
      d: 'Share your product, target price, quantity and timeline. A dedicated account manager reviews your brief within 24 hours.', tags: ['Free consultation', 'NDA available', '24h response'] },
    { t: 'Source', s: 'We find the right factories', i: icon('<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>'),
      d: 'We shortlist 3–5 verified manufacturers, negotiate pricing and MOQs, and present a side-by-side comparison.', tags: ['3–5 quotes', 'Verified factories', 'MOQ negotiation'] },
    { t: 'Sample', s: 'Approve before you commit', i: icon('<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>'),
      d: 'Samples are consolidated and shipped to you so you can compare quality side by side before placing a bulk order.', tags: ['Consolidated samples', 'Golden sample', 'Revisions'] },
    { t: 'Inspect', s: 'Quality checked on site', i: icon('<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="m9 12 2 2 4-4"/>'),
      d: 'Our inspectors run AQL checks during and after production, with a photo and video report delivered within 24 hours.', tags: ['AQL 2.5', 'Photo + video', 'Re-inspection'] },
    { t: 'Deliver', s: 'Door-to-door shipping', i: icon('<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/>'),
      d: 'We book freight, handle export docs and customs, and track your goods until they reach your warehouse door.', tags: ['Sea · Air · Rail', 'Customs clearance', 'Live tracking'] },
  ];
  const stepsEl = $('#steps');
  const detail = $('#stepDetail');
  const DUR = 5000;
  stepsEl.innerHTML = STEPS.map((s, i) => `
    <button class="step" role="tab" aria-selected="false" data-i="${i}" style="--dur:${DUR}ms">
      <div>
        <span class="step__n">0${i + 1}</span>
        <span class="step__icon">${s.i}</span>
      </div>
      <div><h3>${s.t}</h3><p>${s.s}</p></div>
      <span class="step__progress"></span>
    </button>`).join('');
  const stepBtns = $$('.step', stepsEl);
  let current = 0, timer = null;

  const setStep = i => {
    current = (i + STEPS.length) % STEPS.length;
    stepBtns.forEach((b, j) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-selected', j === current);
    });
    void stepsEl.offsetWidth; // restart progress animation
    stepBtns[current].classList.add('is-active');
    const b = stepBtns[current];
    stepsEl.scrollTo({ left: b.offsetLeft - (stepsEl.clientWidth - b.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
    const s = STEPS[current];
    detail.innerHTML = `<div class="fade"><p class="eyebrow eyebrow--light">Step 0${current + 1} of 0${STEPS.length}</p><h4>${s.t} — ${s.s.toLowerCase()}.</h4></div>
      <div class="fade"><p>${s.d}</p><ul style="margin-top:14px">${s.tags.map(t => `<li>${t}</li>`).join('')}</ul></div>`;
  };
  const play = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => setStep(current + 1), DUR); };
  stepBtns.forEach(b => b.addEventListener('click', () => { setStep(+b.dataset.i); play(); }));
  stepsEl.addEventListener('mouseenter', () => { clearInterval(timer); stepsEl.classList.add('is-paused'); });
  stepsEl.addEventListener('mouseleave', () => { stepsEl.classList.remove('is-paused'); setStep(current); play(); });
  setStep(3); // matches design: "Inspect" highlighted
  // only autoplay when visible
  new IntersectionObserver(([e]) => e.isIntersecting ? play() : clearInterval(timer)).observe(stepsEl);

  /* ---------- Detail cards (tap support on touch) ---------- */
  $$('.card').forEach(c => {
    c.tabIndex = 0;
    c.addEventListener('click', () => { if (matchMedia('(hover: none)').matches) c.classList.toggle('is-flipped'); });
  });

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox');
  const lbImg = $('img', lb), lbCap = $('p', lb);
  $$('.g-item').forEach(f => f.addEventListener('click', () => {
    lbImg.src = f.dataset.full; lbImg.alt = $('img', f).alt; lbCap.textContent = $('figcaption', f).textContent;
    lb.hidden = false; document.body.style.overflow = 'hidden';
  }));
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; };
  lb.addEventListener('click', e => { if (e.target !== lbImg) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* ---------- Order tracker (mock) ---------- */
  const STAGES = [
    ['Order confirmed', 'Shenzhen, CN'],
    ['In production', 'Factory, Dongguan'],
    ['Quality inspection passed', 'AQL 2.5 — report sent'],
    ['Arrived at OUMU warehouse', 'Yiwu, Zhejiang'],
    ['Departed port', 'Ningbo-Zhoushan'],
    ['In transit (sea)', 'Indian Ocean'],
    ['Customs cleared', 'Destination port'],
    ['Delivered', 'Your door'],
  ];
  const trackForm = $('#trackForm'), trackInput = $('#trackInput'), trackResult = $('#trackResult');
  $('[data-demo]').addEventListener('click', e => { trackInput.value = e.target.dataset.demo; trackForm.requestSubmit(); });
  trackForm.addEventListener('submit', e => {
    e.preventDefault();
    const raw = trackInput.value.trim().toUpperCase();
    const m = raw.match(/^OU-?(\d{4,6})$/);
    trackInput.classList.toggle('is-error', !m);
    if (!m) {
      trackResult.innerHTML = `<p class="small" style="color:#c0412b">We couldn't find that number. Tracking numbers look like <strong>OU-24817</strong>.</p>`;
      return;
    }
    const btn = $('button[type=submit]', trackForm);
    btn.classList.add('is-loading'); btn.textContent = 'Tracking…';
    trackResult.innerHTML = `<p class="muted small">Looking up OU-${m[1]}…</p>`;
    setTimeout(() => {
      btn.classList.remove('is-loading'); btn.textContent = 'Track order';
      const n = +m[1];
      const stage = n % STAGES.length;
      const base = new Date(); base.setDate(base.getDate() - stage * 4);
      const fmt = d => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      const eta = new Date(); eta.setDate(eta.getDate() + (STAGES.length - 1 - stage) * 4);
      trackResult.innerHTML = `
        <div class="track__summary">
          <strong>OU-${m[1]}</strong>
          <span class="pill">${stage === STAGES.length - 1 ? 'Delivered' : 'ETA ' + fmt(eta)}</span>
        </div>
        <ol class="timeline">${STAGES.map(([t, l], i) => {
          const d = new Date(base); d.setDate(d.getDate() + i * 4);
          const cls = i < stage ? 'done' : i === stage ? 'now' : '';
          return `<li class="${cls}" style="animation-delay:${i * 60}ms">${t}<span>${l}${i <= stage ? ' · ' + fmt(d) : ' · Pending'}</span></li>`;
        }).join('')}</ol>`;
    }, 700);
  });

  /* ---------- Shipment calculator ---------- */
  const CONTAINERS = [
    { name: '20ft standard', cbm: 28, kg: 21700 },
    { name: '40ft standard', cbm: 58, kg: 26500 },
    { name: '40ft high cube', cbm: 68, kg: 26500 },
  ];
  const ids = ['cL', 'cW', 'cH', 'cKg', 'cQty'];
  const calc = () => {
    const [L, W, H, kg, q] = ids.map(id => Math.max(0, parseFloat($('#' + id).value) || 0));
    $('#cQtyOut').textContent = q.toLocaleString();
    const vol = (L * W * H / 1e6) * q;
    const weight = kg * q;
    const chg = Math.max(weight, (L * W * H / 6000) * q);
    $('#oVol').textContent = vol.toFixed(2) + ' m³';
    $('#oKg').textContent = Math.round(weight).toLocaleString() + ' kg';
    $('#oChg').textContent = Math.round(chg).toLocaleString() + ' kg';

    let rec, fill;
    if (vol === 0) { rec = 'Enter carton dimensions to get a recommendation.'; fill = 0; }
    else if (vol < 15 && chg < 500) { rec = `<strong>Air freight or LCL</strong> — small shipment, fastest by air (5–8 days).`; fill = vol / 28; }
    else if (vol < 15) { rec = `<strong>LCL (shared container)</strong> — you pay only for ${vol.toFixed(1)} m³.`; fill = vol / 28; }
    else {
      const c = CONTAINERS.find(c => vol <= c.cbm && weight <= c.kg);
      if (c) { fill = vol / c.cbm; rec = `<strong>${c.name} (FCL)</strong> — ${Math.round(fill * 100)}% full.`; }
      else {
        const n = Math.ceil(Math.max(vol / 68, weight / 26500));
        fill = 1; rec = `<strong>${n} × 40ft high cube</strong> — cargo exceeds a single container.`;
      }
    }
    $('#oFill').style.width = Math.min(fill * 100, 100) + '%';
    $('#oRec').innerHTML = rec;
  };
  ids.forEach(id => $('#' + id).addEventListener('input', calc));
  calc();

  /* ---------- Testimonials slider ---------- */
  const quotes = $('#quotes');
  const qItems = $$('.quote', quotes);
  const dotsEl = $('#tDots');
  dotsEl.innerHTML = qItems.map((_, i) => `<button aria-label="Go to testimonial ${i + 1}"></button>`).join('');
  const dots = $$('button', dotsEl);
  const step = () => qItems[0].getBoundingClientRect().width + 16;
  const go = i => quotes.scrollTo({ left: i * step() });
  const curIdx = () => Math.round(quotes.scrollLeft / step());
  const updateDots = () => dots.forEach((d, i) => d.classList.toggle('is-active', i === curIdx()));
  quotes.addEventListener('scroll', () => requestAnimationFrame(updateDots), { passive: true });
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  const maxIdx = () => Math.round((quotes.scrollWidth - quotes.clientWidth) / step());
  $('#tNext').addEventListener('click', () => go(curIdx() >= maxIdx() ? 0 : curIdx() + 1));
  $('#tPrev').addEventListener('click', () => go(curIdx() <= 0 ? maxIdx() : curIdx() - 1));
  updateDots();

  /* ---------- Contact form ---------- */
  const form = $('#contactForm');
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email.',
    service: v => !!v || 'Please choose a service.',
    message: v => v.trim().length >= 10 || 'Tell us a little more (10+ characters).',
  };
  const validate = el => {
    const rule = rules[el.name];
    if (!rule) return true;
    const res = rule(el.value);
    const field = el.closest('.field');
    field.classList.toggle('is-invalid', res !== true);
    $('.err', field).textContent = res === true ? '' : res;
    return res === true;
  };
  $$('input, select, textarea', form).forEach(el => {
    el.addEventListener('blur', () => validate(el));
    el.addEventListener('input', () => el.closest('.field').classList.contains('is-invalid') && validate(el));
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const els = $$('input, select, textarea', form);
    const ok = els.map(validate).every(Boolean);
    if (!ok) { els.find(el => el.closest('.field')?.classList.contains('is-invalid'))?.focus(); return; }
    const btn = $('button[type=submit]', form);
    btn.classList.add('is-loading');
    setTimeout(() => { btn.classList.remove('is-loading'); $('#formSuccess').hidden = false; }, 900);
  });
  $('#formReset').addEventListener('click', () => { form.reset(); $('#formSuccess').hidden = true; });

  // Prefill service from accordion item
  $$('.acc-item').forEach(item => {
    const title = $('.acc-item__title', item).textContent;
    const p = $('.acc-item__body > div', item);
    const a = document.createElement('a');
    a.href = '#contact'; a.className = 'link small'; a.textContent = `Enquire about ${title} →`;
    a.style.cssText = 'display:inline-block;margin:0 0 28px';
    a.addEventListener('click', () => { $('#fService').value = title; });
    p.appendChild(a);
  });

  /* ---------- Yiwu clock ---------- */
  const clock = () => {
    const now = new Date();
    const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', weekday: 'short' }).formatToParts(now);
    const get = k => t.find(p => p.type === k)?.value;
    const h = +get('hour'), wd = get('weekday');
    $('#yiwuTime').textContent = `${get('hour')}:${get('minute')}`;
    const open = !['Sat', 'Sun'].includes(wd) && h >= 9 && h < 18;
    const pill = $('#openState');
    pill.textContent = open ? 'Open now' : 'Closed';
    pill.classList.toggle('pill--off', !open);
  };
  clock(); setInterval(clock, 30000);

  $('#year').textContent = new Date().getFullYear();
})();
