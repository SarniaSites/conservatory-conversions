(() => {
  // Header shadow on scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Reveal images and secondary blocks once
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(el => io.observe(el));
  } else reveals.forEach(el => el.classList.add('is-in'));

  // Sticky bar: appears once the hero buttons are off screen, hides over the form
  const bar = document.getElementById('mbar'), quote = document.getElementById('contact'), hero = document.querySelector('.hero');
  if (bar && quote && hero && 'IntersectionObserver' in window) {
    let pastHero = false, onForm = false;
    const set = () => { bar.style.transform = pastHero && !onForm ? 'translateY(0)' : 'translateY(110%)'; };
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; set(); }, { threshold: 0.12 }).observe(hero);
    new IntersectionObserver(([e]) => { onForm = e.isIntersecting; set(); }, { threshold: 0.15 }).observe(quote);
  } else if (bar) bar.style.transform = 'translateY(0)';

  // Lightbox
  const lb = document.getElementById('lightbox');
  if (lb) {
    const img = document.getElementById('lb-img'), cap = document.getElementById('lb-cap');
    let group = [], idx = 0, lastFocus = null;
    const show = (i) => {
      idx = (i + group.length) % group.length;
      const b = group[idx];
      img.src = b.dataset.src; img.alt = b.querySelector('img').alt; cap.textContent = b.dataset.caption || '';
      const multi = group.length > 1;
      document.getElementById('lb-prev').hidden = !multi; document.getElementById('lb-next').hidden = !multi;
    };
    const open = (btn) => {
      group = [...document.querySelectorAll(`[data-lightbox="${btn.dataset.lightbox}"]`)];
      lastFocus = btn; show(group.indexOf(btn));
      lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      document.getElementById('lb-close').focus();
    };
    const close = () => {
      lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; lastFocus && lastFocus.focus();
    };
    document.querySelectorAll('[data-lightbox]').forEach(b => b.addEventListener('click', () => open(b)));
    document.getElementById('lb-close').addEventListener('click', close);
    document.getElementById('lb-prev').addEventListener('click', () => show(idx - 1));
    document.getElementById('lb-next').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
      else if (e.key === 'Tab') {
        const f = [...lb.querySelectorAll('button:not([hidden])')];
        const i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40 && group.length > 1) show(idx + (dx < 0 ? 1 : -1));
    });
  }

  // Form validation and submit state
  const form = document.getElementById('quote-form');
  if (form) {
    const rules = {
      'f-name': el => el.value.trim().length > 1,
      'f-phone': el => el.value.replace(/[^0-9]/g, '').length >= 6,
      'f-email': el => !el.value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()),
      'f-photo': el => !el.files || !el.files[0] || el.files[0].size <= 5 * 1024 * 1024,
    };
    const check = (id) => {
      const el = document.getElementById(id), ok = rules[id](el), err = document.getElementById('e-' + id.slice(2));
      el.setAttribute('aria-invalid', ok ? 'false' : 'true'); if (err) err.hidden = ok; return ok;
    };
    Object.keys(rules).forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener('blur', () => { if (el.value) check(id); });
      el.addEventListener('change', () => check(id));
      el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(id); });
    });
    form.addEventListener('submit', e => {
      const bad = Object.keys(rules).filter(id => !check(id));
      if (bad.length) { e.preventDefault(); document.getElementById(bad[0]).focus(); return; }
      const btn = form.querySelector('[type="submit"]');
      btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Sending…';
    });
  }
})();
