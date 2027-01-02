/* =========================================================================
   Product galleries (/bexa-gallery, /foodexa-gallery, /goldexa-gallery): filters, full-screen viewer and sharing.
   Without JavaScript the cards are plain links to each picture's own page.
   ========================================================================= */
(function () {
  'use strict';
  var grid = document.getElementById('gx-grid');
  if (!grid) return;
  var KEY = document.body.getAttribute('data-page'), IMG = document.body.getAttribute('data-gallery'), HOME = KEY + '-gallery';
  var SITE = (window.NEXA && window.NEXA.siteUrl) || location.origin;
  var cards = [].slice.call(grid.querySelectorAll('.gx-card'));
  function icon(n) { return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function visible() { return cards.filter(function (c) { return !c.hidden; }); }

  /* ---------- Filters ---------- */
  var bar = document.getElementById('gx-filters');
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('.filter');
    if (!b) return;
    var g = b.getAttribute('data-group');
    bar.querySelectorAll('.filter').forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    cards.forEach(function (c) { c.hidden = g !== 'all' && c.getAttribute('data-group') !== g; });
  });

  /* ---------- Viewer ---------- */
  var v = document.createElement('div');
  v.className = 'gx-view'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-labelledby', 'gx-title');
  v.innerHTML =
    '<div class="gx-top"><span class="gx-count" dir="ltr"></span><button type="button" class="gx-btn" data-act="close" aria-label="إغلاق">' + icon('x') + '</button></div>' +
    '<div class="gx-stage"><img alt=""></div>' +
    '<button type="button" class="gx-btn gx-nav gx-prev" data-act="prev" aria-label="الصورة السابقة"><svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button>' +
    '<button type="button" class="gx-btn gx-nav gx-next" data-act="next" aria-label="الصورة التالية"><svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button>' +
    '<div class="gx-bottom"><div class="gx-text"><h2 id="gx-title"></h2><p></p></div><div class="gx-share">' +
      '<a class="btn btn-wa btn-sm" data-act="wa" target="_blank" rel="noopener">' + icon('whatsapp') + 'شارك على واتساب</a>' +
      '<button type="button" class="btn btn-ghost-light btn-sm" data-act="file" hidden>' + icon('image') + 'ابعت الصورة نفسها</button>' +
      '<button type="button" class="btn btn-ghost-light btn-sm" data-act="copy">' + icon('copy') + '<span>انسخ الرابط</span></button></div></div>';
  document.body.appendChild(v);
  var stage = v.querySelector('.gx-stage'), img = stage.querySelector('img'), fileBtn = v.querySelector('[data-act="file"]');
  var copyLabel = v.querySelector('[data-act="copy"] span');
  var cur = null, file = null, lastFocus = null, pushed = false;

  function slugOf(c) { return c.getAttribute('data-shot'); }
  function byslug(s) { return cards.filter(function (c) { return slugOf(c) === s; })[0]; }
  function link(c) { return SITE + '/' + HOME + '-' + slugOf(c); }

  // WhatsApp takes JPEG/PNG files, so the picture is converted as soon as it loads:
  // the phone's share sheet only opens straight from the tap, with the file already there.
  function prepareFile(c) {
    file = null; fileBtn.hidden = true;
    if (!navigator.canShare || !window.File) return;
    var cv = document.createElement('canvas'), g = cv.getContext('2d');
    cv.width = img.naturalWidth; cv.height = img.naturalHeight;
    g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0);
    cv.toBlob(function (b) {
      if (!b || c !== cur) return;
      var f = new File([b], KEY.charAt(0).toUpperCase() + KEY.slice(1) + '-' + slugOf(c) + '.jpg', { type: 'image/jpeg' });
      if (navigator.canShare({ files: [f] })) { file = f; fileBtn.hidden = false; }
    }, 'image/jpeg', .9);
  }

  function show(c) {
    cur = c; file = null; fileBtn.hidden = true;
    var list = visible(), title = c.querySelector('h3').textContent;
    v.classList.remove('zoom'); v.classList.toggle('is-phone', c.classList.contains('is-phone'));
    img.onload = function () { if (c === cur) prepareFile(c); };
    img.src = IMG + slugOf(c) + '.webp'; img.alt = title;
    v.querySelector('h2').textContent = title;
    v.querySelector('.gx-text p').textContent = c.querySelector('.gx-info p').textContent;
    v.querySelector('.gx-count').textContent = (list.indexOf(c) + 1) + ' / ' + list.length;
    v.querySelector('[data-act="wa"]').href = c.querySelector('.gx-wa').href;
    copyLabel.textContent = 'انسخ الرابط';
  }
  function open(c, fromLink) {
    lastFocus = document.activeElement;
    if (c.hidden) bar.querySelector('[data-group="all"]').click();
    show(c);
    v.classList.add('open'); document.documentElement.classList.add('gx-lock');
    if (!fromLink) { history.pushState({ gx: 1 }, '', HOME + '-' + slugOf(c)); pushed = true; }
    v.querySelector('[data-act="close"]').focus();
  }
  function hide() {
    v.classList.remove('open', 'zoom'); document.documentElement.classList.remove('gx-lock');
    var c = cur; cur = null; pushed = false;
    var back = (c && c.querySelector('.gx-open')) || lastFocus;
    if (back) back.focus({ preventScroll: true });
    if (c) c.scrollIntoView({ block: 'nearest' });
  }
  // The phone's back button closes the picture instead of leaving the page
  function close() { if (pushed) history.back(); else { history.replaceState(null, '', HOME); hide(); } }
  window.addEventListener('popstate', function () { if (cur) hide(); });
  function step(d) {
    var list = visible(), i = list.indexOf(cur);
    show(list[(i + d + list.length) % list.length]);
    history.replaceState(history.state, '', HOME + '-' + slugOf(cur));
  }

  grid.addEventListener('click', function (e) {
    var a = e.target.closest('.gx-open');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); open(a.closest('.gx-card'));
  });
  v.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'), act = b && b.getAttribute('data-act');
    if (act === 'close') close();
    else if (act === 'prev') step(-1);
    else if (act === 'next') step(1);
    else if (act === 'file') { if (file) navigator.share({ files: [file], text: link(cur) }).catch(function () {}); }
    else if (act === 'copy') {
      var ok = function () { copyLabel.textContent = 'اتنسخ ✓'; }, no = function () { window.prompt('انسخ الرابط:', link(cur)); };
      if (navigator.clipboard) navigator.clipboard.writeText(link(cur)).then(ok, no); else no();
    }
    else if (e.target === img) v.classList.toggle('zoom');
    else if (e.target === stage) close();
  });
  document.addEventListener('keydown', function (e) {
    if (!cur) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(1);
    else if (e.key === 'ArrowRight') step(-1);
    else if (e.key === 'Tab') {   // keep the keyboard inside the viewer
      var f = [].slice.call(v.querySelectorAll('button:not([hidden]),a')), i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  var x0 = null, y0 = 0;
  stage.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 && !v.classList.contains('zoom') ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx > 0 ? 1 : -1);   // right-to-left page: swiping right goes on
  });

  var start = document.body.getAttribute('data-open-shot');
  if (start && byslug(start)) open(byslug(start), true);
})();
