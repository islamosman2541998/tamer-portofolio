(function () {
  var WA = '201090111147'; // رقم واتساب تامر

  /* ===== قائمة الموبايل ===== */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
      menuBtn.textContent = open ? '✕' : '☰';
    };
    menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  /* ===== تكبير اللقطات ===== */
  var dlg = document.getElementById('zoom');
  if (dlg) {
    var zImg = dlg.querySelector('img');
    var zCap = dlg.querySelector('.zoom-cap');
    var zBody = dlg.querySelector('.zoom-body');
    var small = function () { return window.innerWidth <= 900; };
    // على الموبايل: اللقطة تفتح بحجم مقروء ويتسحب جانبيًا بدل ما تصغر
    var fit = function () {
      zImg.style.width = (small() && zImg.naturalWidth) ? Math.min(zImg.naturalWidth, 1100) + 'px' : '';
      zBody.scrollLeft = 0;
    };
    zImg.addEventListener('load', fit);
    document.querySelectorAll('.proof-zoom').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (typeof dlg.showModal !== 'function') return; // متصفح قديم: يفتح الصورة عادي
        e.preventDefault();
        var t = a.querySelector('img');
        zImg.src = a.getAttribute('href');
        zImg.alt = t.alt;
        zCap.textContent = t.alt;
        dlg.showModal();
        if (zImg.complete) fit();
      });
    });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('.zoom-close') || (e.target === zImg && !small())) dlg.close();
    });
  }

  /* ===== فورم واتساب ===== */
  var form = document.getElementById('wa-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var text = 'مرحبًا أستاذ تامر،\n' +
        'الاسم: ' + d.get('name') + '\n' +
        'النشاط: ' + d.get('business') + '\n' +
        'المنصات: ' + d.get('platform') + '\n\n' +
        'أريد مراجعة حسابي الإعلاني.';
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      var note = form.querySelector('.form-note');
      if (note) note.textContent = 'فُتح واتساب برسالتك، اضغط «إرسال» من هناك.';
    });
  }

  /* ===== فلتر دراسات الحالة (المنصة + القطاع) ===== */
  var bar = document.querySelector('.filter-bar');
  if (bar) {
    var cases = Array.prototype.slice.call(document.querySelectorAll('.cases-list .case'));
    var status = document.getElementById('filter-status');
    var empty = document.getElementById('filter-empty');
    var state = { p: null, s: null };
    var apply = function () {
      var shown = 0;
      cases.forEach(function (c) {
        var okP = !state.p || (c.dataset.p || '').split(' ').indexOf(state.p) > -1;
        var okS = !state.s || c.dataset.s === state.s;
        c.hidden = !(okP && okS);
        if (!c.hidden) shown++;
      });
      bar.querySelectorAll('.chip').forEach(function (b) {
        var g = b.dataset.g;
        b.setAttribute('aria-pressed', String(g === 'all' ? (!state.p && !state.s) : state[g] === b.dataset.f));
      });
      status.textContent = (state.p || state.s) ? 'عرض ' + shown + ' من ' + cases.length + ' دراسة حالة' : '';
      empty.hidden = shown > 0;
    };
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      var g = b.dataset.g;
      if (g === 'all') { state.p = null; state.s = null; }
      else state[g] = state[g] === b.dataset.f ? null : b.dataset.f;
      apply();
    });
    var q = new URLSearchParams(location.search);
    if (q.get('p')) state.p = q.get('p');
    if (q.get('s')) state.s = q.get('s');
    apply();
  }
})();
