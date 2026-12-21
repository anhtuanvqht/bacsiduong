/* =========================================================
   BS Nguyễn Hồng Dương — app logic
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- Language ---------------- */
  const FLAGS = {
    vi: '<rect width="30" height="20" fill="#DA251D"/><path fill="#FF0" d="m15 4.6 1.6 4.9h5.2l-4.2 3 1.6 5-4.2-3.1-4.2 3 1.6-4.9-4.2-3h5.2z"/>',
    en: '<rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" stroke-width="2.4"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6.6"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="4"/>',
    ko: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="4.4" fill="#CD2E3A"/><path d="M15 5.6a4.4 4.4 0 0 1 0 8.8 2.2 2.2 0 0 1 0-4.4 2.2 2.2 0 0 0 0-4.4z" fill="#0047A0"/><g stroke="#000" stroke-width="1"><path d="M5 5.5 8 9M4 6.8l3 3.5M6.2 13.5l3-3.5M22 5.5l3 3.5M23.3 14.6l3-3.5M24.5 15.6l3-3.5"/></g>',
    zh: '<rect width="30" height="20" fill="#DE2910"/><path fill="#FFDE00" d="m6 3.2 1.2 3.6h3.8l-3 2.3 1.1 3.6L6 10.4l-3.1 2.3L4 9.1l-3-2.3h3.8zM13.5 2.4l.6 1.4 1.5.2-1.1 1 .3 1.5-1.3-.8-1.3.8.3-1.5-1.1-1 1.5-.2zM16.8 5.6l.6 1.4 1.5.2-1.1 1 .3 1.5-1.3-.8-1.3.8.3-1.5-1.1-1 1.5-.2zM16.8 10.2l.6 1.4 1.5.2-1.1 1 .3 1.5-1.3-.8-1.3.8.3-1.5-1.1-1 1.5-.2zM13.5 13.3l.6 1.4 1.5.2-1.1 1 .3 1.5-1.3-.8-1.3.8.3-1.5-1.1-1 1.5-.2z"/>'
  };
  const ORDER = ['vi', 'en', 'ko', 'zh'];
  const STORE = 'bsduong_lang';

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  function applyLang(code) {
    const dict = I18N[code];
    if (!dict) return;

    document.documentElement.lang = code;
    document.title = dict._title;
    const md = $('meta[name="description"]');
    if (md) md.setAttribute('content', dict._desc);

    $$('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const val = dict[key];
      if (val == null) return;
      if (el.hasAttribute('data-i18n-html') || /<[a-z]/i.test(val)) el.innerHTML = val;
      else el.textContent = val;
    });

    $$('[data-i18n-ph]').forEach(function (el) {
      const val = dict[el.getAttribute('data-i18n-ph')];
      if (val != null) el.setAttribute('placeholder', val);
    });

    $('#curLang').textContent = dict._lang;
    $('#curFlag').innerHTML = FLAGS[code];
    $$('#langMenu button').forEach(function (b) {
      b.setAttribute('aria-current', b.dataset.code === code ? 'true' : 'false');
    });

    try { localStorage.setItem(STORE, code); } catch (e) {}
  }

  /* Build language menu */
  const menu = $('#langMenu');
  ORDER.forEach(function (code) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.code = code;
    b.innerHTML = '<svg class="flag" viewBox="0 0 30 20">' + FLAGS[code] + '</svg><span>' + I18N[code]._lang + '</span>';
    b.addEventListener('click', function () {
      applyLang(code);
      langWrap.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    });
    menu.appendChild(b);
  });

  const langWrap = $('#lang');
  const langBtn = $('#langBtn');
  langBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    const open = langWrap.classList.toggle('open');
    langBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function () {
    langWrap.classList.remove('open');
    langBtn.setAttribute('aria-expanded', 'false');
  });

  /* Initial language: saved → browser → vi */
  let start = 'vi';
  try { const s = localStorage.getItem(STORE); if (s && I18N[s]) start = s; else throw 0; }
  catch (e) {
    const n = (navigator.language || 'vi').toLowerCase();
    if (n.startsWith('ko')) start = 'ko';
    else if (n.startsWith('zh')) start = 'zh';
    else if (n.startsWith('vi')) start = 'vi';
    else start = 'en';
  }
  applyLang(start);

  /* ---------------- Header / drawer ---------------- */
  const hdr = $('#hdr');
  const onScroll = function () { hdr.classList.toggle('stuck', window.scrollY > 12); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const drawer = $('#drawer');
  $('#burger').addEventListener('click', function () { drawer.classList.add('open'); });
  $('#drawerClose').addEventListener('click', function () { drawer.classList.remove('open'); });
  drawer.addEventListener('click', function (e) { if (e.target === drawer) drawer.classList.remove('open'); });
  $$('#drawer a').forEach(function (a) { a.addEventListener('click', function () { drawer.classList.remove('open'); }); });

  /* ---------------- Reveal on scroll ---------------- */
  const items = $$('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------- Booking form ---------------- */
  const form = $('#bookForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const nm = $('#nm').value.trim();
    const ph = $('#ph').value.trim();
    const dict = I18N[document.documentElement.lang] || I18N.vi;
    if (!nm || !ph) {
      alert(dict.fErr);
      (!nm ? $('#nm') : $('#ph')).focus();
      return;
    }
    form.classList.add('sent');
    $('#okBox').classList.add('show');
    $('#okBox').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ---------------- FAQ: one open at a time ---------------- */
  const qs = $$('.q');
  qs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) qs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
