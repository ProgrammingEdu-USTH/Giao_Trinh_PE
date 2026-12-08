/* Tổng quan CNTT (HSB2005) — Trang chủ, tiến độ & ôn tập 1-3-7 ngày */
(function () {
  'use strict';

  var STORAGE_KEY = 'hsb2005.progress.v1';
  var THEME_KEY = 'hsb2005.theme';
  var DAY_MS = 86400000;
  var INTERVALS = [1, 3, 7];

  var CHAPTERS = [
    { key: 'ch1', name: 'Chương 1', topic: 'Giới thiệu máy tính, data và information, các thành phần', questionCount: 31, open: false },
    {
      key: 'ch2',
      name: 'Chương 2 — System Unit',
      topic: 'Thùng máy, CPU, biểu diễn 0–1 và bộ nhớ',
      questionCount: 36,
      open: true,
      lessons: [
        { id: 'ch2/01-ben-trong-thung-may', num: 1, title: 'Bên trong thùng máy', subtitle: 'System unit, motherboard, chip, port và bus · ~7 phút', ready: true },
        { id: 'ch2/02-cpu-lam-viec', num: 2, title: 'CPU làm việc', subtitle: 'Control unit, ALU, chu kỳ máy và đồng hồ hệ thống · ~7 phút', ready: true },
        { id: 'ch2/03-bit-byte-ascii', num: 3, title: 'Máy tính đếm bằng 0 và 1', subtitle: 'Bit, byte, hệ nhị phân và bảng mã ASCII · ~7 phút', ready: true },
        { id: 'ch2/04-bo-nho', num: 4, title: 'Bộ nhớ máy tính', subtitle: 'RAM, ROM, cache, flash, dung lượng và tốc độ', ready: false }
      ]
    },
    { key: 'ch3', name: 'Chương 3', topic: 'Input và Output', questionCount: 31, open: false },
    { key: 'ch4', name: 'Chương 4', topic: 'Phần mềm ứng dụng (shareware, software suite…)', questionCount: 27, open: false },
    { key: 'ch5', name: 'Chương 5', topic: 'Truyền thông và Mạng (LAN, client/server, TCP/IP)', questionCount: 39, open: false },
    { key: 'ch6', name: 'Chương 6', topic: 'Hệ điều hành', questionCount: 37, open: false },
    { key: 'ch7', name: 'Chương 7', topic: 'Lưu trữ (HDD, SSD, cloud)', questionCount: 27, open: false },
    { key: 'ch8', name: 'Chương 8', topic: 'Bảo mật (virus, antivirus, truy cập trái phép)', questionCount: 49, open: false },
    { key: 'ch9', name: 'Chương 9', topic: 'Cơ sở dữ liệu (hierarchy of data, validation)', questionCount: 31, open: false },
    { key: 'ch10', name: 'Chương 10', topic: 'Enterprise computing, data warehouse, ảo hóa, cloud', questionCount: 38, open: false },
    { key: 'ch11', name: 'Chương 11', topic: 'Đổi cơ số (thập phân, nhị phân, bát phân, thập lục phân)', questionCount: 31, open: false },
    { key: 'hot', name: 'Hot Topics', topic: 'Green IT, Industry 4.0, APT, Zero Trust, AI, IoT', questionCount: 39, open: false }
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function shuffle(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = r[i]; r[i] = r[j]; r[j] = t;
    }
    return r;
  }

  function loadProgress() {
    try {
      var p = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        version: 1,
        lessons: p && typeof p.lessons === 'object' && p.lessons ? p.lessons : {},
        reviewQueue: p && typeof p.reviewQueue === 'object' && p.reviewQueue ? p.reviewQueue : {}
      };
    } catch (e) {
      return { version: 1, lessons: {}, reviewQueue: {} };
    }
  }

  function saveProgress(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function getTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function syncThemeBtn() {
    var btn = document.getElementById('theme-toggle');
    var icon = document.getElementById('theme-icon');
    var label = document.getElementById('theme-label');
    if (!btn || !icon) return;
    var dark = getTheme() === 'dark';
    icon.innerHTML = dark
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    if (label) label.textContent = dark ? 'Sáng' : 'Tối';
    btn.setAttribute('aria-label', dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
  }

  function initTheme() {
    syncThemeBtn();
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = getTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      syncThemeBtn();
    });
  }

  function renderProgress(progress) {
    var ch2 = CHAPTERS[1];
    var total = ch2.lessons.length;
    var done = 0, qOk = 0, qTot = 0;

    ch2.lessons.forEach(function (l) {
      var rec = progress.lessons[l.id];
      if (rec && rec.completed) done += 1;
      if (rec && rec.quizTotal > 0) {
        qOk += Number(rec.quizCorrect) || 0;
        qTot += Number(rec.quizTotal) || 0;
      }
    });

    var pct = Math.round((done / total) * 100);
    var lEl = document.getElementById('progress-lessons-text');
    var aEl = document.getElementById('progress-accuracy-text');
    var bar = document.getElementById('progress-bar');
    var fill = document.getElementById('progress-fill');

    if (lEl) lEl.innerHTML = 'Tiến độ Chương 2: <strong>' + done + '/' + total + ' bài</strong>';
    if (aEl) aEl.innerHTML = qTot > 0
      ? 'Trắc nghiệm Ch2: <strong>' + Math.round((qOk / qTot) * 100) + '% đúng</strong>'
      : 'Trắc nghiệm Ch2: <strong>Chưa làm</strong>';
    if (bar) bar.setAttribute('aria-valuenow', String(pct));
    if (fill) fill.style.width = pct + '%';
  }

  function renderChapters(progress) {
    var el = document.getElementById('chapter-list');
    if (!el) return;

    el.innerHTML = CHAPTERS.map(function (ch) {
      if (!ch.open) {
        return '<article class="chapter-card is-locked" aria-label="' + esc(ch.name) + ' - Chưa mở">' +
          '<div class="chapter-header"><div><h3 class="chapter-name">' + esc(ch.name) + '</h3>' +
          '<p class="chapter-topic">' + esc(ch.topic) + ' · ' + ch.questionCount + ' câu</p></div>' +
          '<span class="tag tag-locked">Chưa mở</span></div></article>';
      }

      var items = ch.lessons.map(function (l) {
        var rec = progress.lessons[l.id];
        if (!l.ready) {
          return '<div class="lesson-item is-disabled" aria-disabled="true">' +
            '<div class="lesson-item-info"><span class="lesson-num" aria-hidden="true">' + l.num + '</span>' +
            '<div><p class="lesson-item-title">' + esc(l.title) + '</p><p class="lesson-item-meta">' + esc(l.subtitle) + '</p></div></div>' +
            '<span class="lesson-cta">Sắp ra mắt</span></div>';
        }
        var done = Boolean(rec && rec.completed);
        var meta = done
          ? (rec.quizTotal > 0 ? 'Đã xong · Đúng ' + Math.round((rec.quizCorrect / rec.quizTotal) * 100) + '% (' + rec.quizCorrect + '/' + rec.quizTotal + ')' : 'Đã hoàn thành')
          : l.subtitle;
        return '<a class="lesson-item is-ready' + (done ? ' is-completed' : '') + '" href="lesson.html?id=' + encodeURIComponent(l.id) + '">' +
          '<div class="lesson-item-info"><span class="lesson-num" aria-hidden="true">' + (done ? '✓' : l.num) + '</span>' +
          '<div><p class="lesson-item-title">' + esc(l.title) + '</p><p class="lesson-item-meta">' + esc(meta) + '</p></div></div>' +
          '<span class="lesson-cta">' + (done ? 'Ôn lại →' : 'Học ngay →') + '</span></a>';
      }).join('');

      return '<article class="chapter-card is-open">' +
        '<div class="chapter-header"><div><h3 class="chapter-name">' + esc(ch.name) + '</h3>' +
        '<p class="chapter-topic">' + esc(ch.topic) + ' · ' + ch.questionCount + ' câu</p></div>' +
        '<span class="tag tag-open">Đang mở</span></div>' +
        '<div class="lesson-list">' + items + '</div></article>';
    }).join('');
  }

  function renderReview(progress) {
    var sec = document.getElementById('review-section');
    var badge = document.getElementById('review-badge');
    var msg = document.getElementById('review-message');
    var act = document.getElementById('review-actions');
    var panel = document.getElementById('review-panel');
    if (!sec || !badge || !msg || !act || !panel) return;

    var now = Date.now(), due = [], sched = [];
    Object.keys(progress.reviewQueue || {}).forEach(function (k) {
      var it = progress.reviewQueue[k];
      if (!it || !it.stt) return;
      var ts = Date.parse(it.dueAt || '');
      if (isNaN(ts) || ts <= now) due.push(it); else sched.push(it);
    });
    due.sort(function (a, b) { return Number(a.stt) - Number(b.stt); });

    if (due.length) {
      sec.classList.add('has-due');
      badge.className = 'tag tag-error';
      badge.textContent = due.length + ' câu đến hạn';
      msg.textContent = 'Có ' + due.length + ' câu làm nhầm đã đến lịch ôn (1–3–7 ngày). Chạm để ôn ngay.';
      act.innerHTML = '<button type="button" class="btn btn-primary btn-sm" id="btn-start-review">Ôn ngay (' + due.length + ' câu)</button>';
      document.getElementById('btn-start-review').addEventListener('click', function () { startReview(due); });
    } else if (sched.length) {
      sec.classList.remove('has-due');
      badge.className = 'tag tag-done';
      badge.textContent = '0 đến hạn';
      msg.textContent = 'Hôm nay chưa có câu đến hạn. Đang hẹn ôn ' + sched.length + ' câu theo lịch 1–3–7 ngày.';
      act.innerHTML = ''; panel.hidden = true; panel.innerHTML = '';
    } else {
      sec.classList.remove('has-due');
      badge.className = 'tag tag-locked';
      badge.textContent = '0 câu';
      msg.textContent = 'Chưa có câu sai đến hạn. Các câu làm nhầm sẽ tự lên lịch ôn sau 1, 3 và 7 ngày.';
      act.innerHTML = ''; panel.hidden = true; panel.innerHTML = '';
    }
  }

  function startReview(dueItems) {
    var panel = document.getElementById('review-panel');
    if (!panel) return;
    panel.hidden = false;
    panel.innerHTML = '<p class="muted-text">Đang tải câu ôn tập…</p>';

    fetch('content/questions-ch2.json')
      .then(function (r) { return r.ok ? r.json() : fetch('content/questions.json').then(function (r2) { return r2.json(); }); })
      .then(function (bank) {
        var qs = (bank && bank.questions) || [];
        var list = dueItems.map(function (d) { return qs.find(function (q) { return Number(q.stt) === Number(d.stt); }); }).filter(Boolean);
        if (!list.length) { panel.innerHTML = '<p class="muted-text">Không tìm thấy câu ôn trong dữ liệu.</p>'; return; }
        var idx = 0;

        function show() {
          var q = list[idx];
          var opts = shuffle([{ text: q.correctAnswer, ok: true }].concat((q.wrongAnswers || []).map(function (w) { return { text: w, ok: false }; })));
          var lets = ['A', 'B', 'C', 'D'];
          panel.innerHTML =
            '<div class="quiz-meta"><span>Ôn câu ' + (idx + 1) + '/' + list.length + ' · STT ' + q.stt + '</span><span>' + esc(q.difficulty || '') + '</span></div>' +
            '<p class="quiz-question">' + esc(q.question) + '</p>' +
            '<div class="option-list">' + opts.map(function (o, i) {
              return '<button type="button" class="option-btn" data-i="' + i + '"><span class="option-key">' + (lets[i] || i + 1) + '</span><span class="option-text">' + esc(o.text) + '</span></button>';
            }).join('') + '</div><div id="rev-fb"></div>';

          var btns = panel.querySelectorAll('.option-btn');
          btns.forEach(function (b) {
            b.addEventListener('click', function () {
              var ci = Number(b.getAttribute('data-i'));
              var ok = opts[ci].ok;
              btns.forEach(function (x, i) {
                x.disabled = true;
                if (opts[i].ok) x.classList.add('is-correct');
                else if (i === ci) x.classList.add('is-wrong');
              });
              var pr = loadProgress(), k = String(q.stt), prev = pr.reviewQueue[k] || { stt: q.stt, stage: 0, wrongCount: 0 };
              if (ok) {
                var ns = (Number(prev.stage) || 0) + 1;
                if (ns >= INTERVALS.length) delete pr.reviewQueue[k];
                else pr.reviewQueue[k] = Object.assign({}, prev, { stage: ns, intervalDays: INTERVALS[ns], dueAt: new Date(Date.now() + INTERVALS[ns] * DAY_MS).toISOString() });
              } else {
                pr.reviewQueue[k] = Object.assign({}, prev, { stage: 0, intervalDays: 1, dueAt: new Date(Date.now() + DAY_MS).toISOString(), lastWrongAt: new Date().toISOString(), wrongCount: (Number(prev.wrongCount) || 0) + 1 });
              }
              saveProgress(pr);

              var isLast = idx === list.length - 1;
              var fb = document.getElementById('rev-fb');
              fb.innerHTML =
                '<div class="feedback-box ' + (ok ? 'is-correct' : 'is-wrong') + '">' +
                  '<span class="feedback-heading">' + (ok ? '✓ Chính xác. Đã cập nhật lịch ôn.' : '✕ Chưa đúng. Đã hẹn ôn lại sau 1 ngày.') + '</span>' +
                  (q.pinpoint ? '<span>' + esc(q.pinpoint) + '</span>' : '') +
                '</div><button type="button" class="btn btn-secondary btn-sm" id="rev-next" style="margin-top:8px;width:100%;">' +
                  (isLast ? 'Hoàn tất ôn tập' : 'Câu tiếp theo →') + '</button>';
              document.getElementById('rev-next').addEventListener('click', function () {
                if (isLast) renderReview(loadProgress()); else { idx += 1; show(); }
              });
            });
          });
        }
        show();
      })
      .catch(function () { panel.innerHTML = '<p class="muted-text">Không tải được ngân hàng câu hỏi.</p>'; });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    var progress = loadProgress();
    renderProgress(progress);
    renderReview(progress);
    renderChapters(progress);
  });
})();
