(function () {
  'use strict';

  var LINE_ID  = 'a0909434913';
  var LINE_URL = 'https://line.me/ti/p/~' + LINE_ID;

  /* ---------- 年份 ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- 導覽列陰影 ---------- */
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('is-stuck', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 回到頂端 ---------- */
  var toTop = document.getElementById('toTop');
  if (toTop) {
    var toggleTop = function () { toTop.classList.toggle('is-on', window.scrollY > 700); };
    toggleTop();
    window.addEventListener('scroll', toggleTop, { passive: true });
    toTop.addEventListener('click', function () {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 導覽列高亮目前區塊 ---------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav__links a[href^="#"]:not(.nav__cta)'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var setActive = function (id) {
      navLinks.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
      });
    };
    var spy = new IntersectionObserver(function (entries) {
      // 取目前可見區塊中位置最上方的那一個
      var visible = entries.filter(function (e) { return e.isIntersecting; });
      if (!visible.length) return;
      visible.sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
      setActive(visible[0].target.id);
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- 形象照缺檔提示 ---------- */
  var photoFig = document.querySelector('.hero__photo');
  var photoImg = photoFig && photoFig.querySelector('img');
  if (photoImg) {
    photoImg.addEventListener('error', function () {
      photoImg.style.display = 'none';
      photoFig.classList.add('is-missing');
    });
  }

  /* ---------- 進場動畫 ---------- */
  var targets = document.querySelectorAll(
    '.adv, .area, .stat, .proof__item, .svc, .voice, .quote, .form, .booking__intro');
  if ('IntersectionObserver' in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (Math.min(i % 6, 5) * 60) + 'ms';
      io.observe(el);
    });
  }

  /* ---------- 預約表單 ---------- */
  var form = document.getElementById('bookingForm');
  var hint = document.getElementById('formHint');
  if (!form) return;

  var DEFAULT_HINT = hint ? hint.textContent : '';

  // 最早可預約日 = 今天
  var dateEl = document.getElementById('f-date');
  if (dateEl) {
    var t = new Date();
    var iso = new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateEl.min = iso;
  }

  var setHint = function (msg, isErr) {
    if (!hint) return;
    hint.textContent = msg;
    hint.classList.toggle('is-error', !!isErr);
  };

  var val = function (id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : '';
  };

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();

    var nameEl  = document.getElementById('f-name');
    var phoneEl = document.getElementById('f-phone');
    var ok = true;

    [nameEl, phoneEl].forEach(function (el) {
      if (!el) return;
      var bad = el.value.trim() === '';
      el.classList.toggle('is-invalid', bad);
      if (bad) ok = false;
    });

    if (phoneEl && phoneEl.value.trim() !== '') {
      var digits = phoneEl.value.replace(/\D/g, '');
      if (digits.length < 8) { phoneEl.classList.add('is-invalid'); ok = false; }
    }

    if (!ok) {
      setHint('請確認「稱呼」與「聯絡電話」已正確填寫。', true);
      var first = form.querySelector('.is-invalid');
      if (first) first.focus();
      return;
    }

    var lines = [
      '【網站預約諮詢】',
      '稱呼：' + val('f-name'),
      '電話：' + val('f-phone'),
      '需求：' + val('f-type'),
      '區域：' + val('f-area'),
      '希望聯絡日：' + (val('f-date') || '未指定'),
      '方便時段：' + val('f-time')
    ];
    var msg = val('f-msg');
    if (msg) lines.push('補充：' + msg);

    var text = lines.join('\n');

    // 嘗試複製到剪貼簿，再開啟 LINE
    var openLine = function (copied) {
      setHint(
        copied
          ? '已複製預約內容，LINE 開啟後直接貼上傳送即可。若未自動開啟，LINE ID：' + LINE_ID
          : '請手動複製下方內容傳給我。LINE ID：' + LINE_ID + '\n\n' + text,
        false
      );
      window.open(LINE_URL, '_blank', 'noopener');
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { openLine(true); })
                                         .catch(function () { openLine(false); });
    } else {
      openLine(false);
    }
  });

  form.addEventListener('input', function (e) {
    if (e.target.classList.contains('is-invalid')) {
      e.target.classList.remove('is-invalid');
      setHint(DEFAULT_HINT, false);
    }
  });
})();
