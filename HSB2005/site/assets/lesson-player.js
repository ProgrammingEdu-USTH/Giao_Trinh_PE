/* Tổng quan CNTT (HSB2005) — Trình phát bài tương tác phong cách Brilliant + Chalkboard */
(function () {
  'use strict';

  var STORAGE_KEY = 'hsb2005.progress.v1';
  var THEME_KEY = 'hsb2005.theme';
  var ASSET_V = '4';
  var DEFAULT_ID = 'ch2/01-ben-trong-thung-may';
  var DAY_MS = 86400000;
  var INTERVALS = [1, 3, 7];
  var BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

  var state = {
    lesson: null,
    questionsByStt: {},
    svgCache: {},
    screenIndex: 0,
    screenData: {},
    savedCompletion: false
  };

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

  function getLessonId() {
    try {
      var id = (new URLSearchParams(window.location.search).get('id') || '').trim();
      return (id && /^[a-z0-9/_-]+$/i.test(id) && id.indexOf('..') === -1) ? id : DEFAULT_ID;
    } catch (e) { return DEFAULT_ID; }
  }

  function getIllu(id) {
    var items = window.HSB_ILLU_ITEMS;
    var svg = (id && items && typeof items[id] === 'function')
      ? items[id]()
      : ((window.HSB_ILLUSTRATIONS && id) ? window.HSB_ILLUSTRATIONS.get(id) : '');
    return svg ? '<div class="illu-stage">' + svg + '</div>' : '';
  }

  function withV(url) {
    return url + (url.indexOf('?') === -1 ? '?v=' : '&v=') + ASSET_V;
  }

  function loadIlluPack(lessonId) {
    var m = /^([a-z0-9]+)\/(\d+)/i.exec(lessonId || '');
    if (!m) return Promise.resolve();
    var src = withV('assets/illustrations-' + m[1].toLowerCase() + '-' + m[2] + '.js');
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { resolve(); };
      document.head.appendChild(s);
    });
  }

  /* ---------- Theme ---------- */
  function getTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function syncThemeBtn() {
    var btn = document.getElementById('theme-toggle');
    var icon = document.getElementById('theme-icon');
    if (!btn || !icon) return;
    var dark = getTheme() === 'dark';
    icon.innerHTML = dark
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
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

  /* ---------- Storage ---------- */
  function loadProgress() {
    try {
      var p = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        version: 1,
        lessons: p && typeof p.lessons === 'object' && p.lessons ? p.lessons : {},
        reviewQueue: p && typeof p.reviewQueue === 'object' && p.reviewQueue ? p.reviewQueue : {}
      };
    } catch (e) { return { version: 1, lessons: {}, reviewQueue: {} }; }
  }

  function saveProgress(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function recordQuizAnswer(stt, ok) {
    if (!state.lesson) return;
    var pr = loadProgress(), k = String(stt), prev = pr.reviewQueue[k];
    if (!ok) {
      pr.reviewQueue[k] = {
        stt: Number(stt), lessonId: state.lesson.id, chapter: state.lesson.chapter || 'ch2',
        stage: 0, intervalDays: 1, dueAt: new Date(Date.now() + DAY_MS).toISOString(),
        lastWrongAt: new Date().toISOString(), wrongCount: prev ? (Number(prev.wrongCount) || 0) + 1 : 1
      };
      saveProgress(pr);
    } else if (prev) {
      var ns = (Number(prev.stage) || 0) + 1;
      if (ns >= INTERVALS.length) delete pr.reviewQueue[k];
      else pr.reviewQueue[k] = Object.assign({}, prev, { stage: ns, intervalDays: INTERVALS[ns], dueAt: new Date(Date.now() + INTERVALS[ns] * DAY_MS).toISOString() });
      saveProgress(pr);
    }
  }

  function saveCompletion(stats) {
    if (!state.lesson) return;
    var pr = loadProgress();
    pr.lessons[state.lesson.id] = {
      completed: true, completedAt: new Date().toISOString(),
      quizCorrect: stats.correct, quizTotal: stats.total, quizPercent: stats.percent,
      coveredStts: state.lesson.coveredStts || []
    };
    saveProgress(pr);
    state.savedCompletion = true;
  }

  /* ---------- Per-screen State ---------- */
  function getData(scr) {
    if (state.screenData[scr.id]) return state.screenData[scr.id];
    var d = {};
    if (scr.type === 'naive-fail') d = { fixed: false };
    else if (scr.type === 'predict') d = { selectedId: null, checked: false };
    else if (scr.type === 'hotspot-svg') d = { activeId: null, discovered: {} };
    else if (scr.type === 'flip-cards') d = { flipped: {}, seen: {} };
    else if (scr.type === 'stepper') d = { stepIdx: 0, visited: { 0: true } };
    else if (scr.type === 'bit-toggle') {
      var initBits = (scr.initialBits && scr.initialBits.length === 8) ? scr.initialBits.slice() : [0, 1, 0, 0, 0, 0, 0, 0];
      d = { bits: initBits, completed: {}, hintsOpen: {} };
    } else if (scr.type === 'quiz') {
      var exp = scr.customExplanations || {};
      var items = (scr.questionStts || []).map(function (stt) {
        var q = state.questionsByStt[String(stt)];
        if (!q) return null;
        return {
          stt: Number(stt), q: q,
          options: shuffle([{ text: q.correctAnswer, ok: true }].concat((q.wrongAnswers || []).map(function (w) { return { text: w, ok: false }; }))),
          pickedIdx: null, checked: false,
          explanation: exp[String(stt)] || q.pinpoint || ''
        };
      }).filter(Boolean);
      d = { subIndex: 0, items: items };
    } else if (scr.type === 'match-pairs') {
      var ids = (scr.pairs || []).map(function (p) { return p.id; });
      var mIds = shuffle(ids);
      if (mIds.length > 1 && mIds.every(function (x, i) { return x === ids[i]; })) mIds.push(mIds.shift());
      d = { termOrder: ids, meaningOrder: mIds, selTerm: null, selMean: null, matched: {}, fb: null, wrong: null };
    }
    state.screenData[scr.id] = d;
    return d;
  }

  /* ---------- Renderers ---------- */
  function renderStory(stage, scr) {
    stage.innerHTML =
      '<article class="screen-card">' +
        (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
        '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
        getIllu(scr.illustration) +
        '<p class="screen-body">' + esc(scr.body) + '</p>' +
        (scr.callout ? '<div class="callout-box">' + esc(scr.callout) + '</div>' : '') +
      '</article>';
  }

  function getModelFn(id) {
    return (id && window.HSB_MODELS && typeof window.HSB_MODELS[id] === 'function') ? window.HSB_MODELS[id] : null;
  }

  function renderConcept(stage, scr) {
    var d = getData(scr);
    var modelFn = getModelFn(scr.interactiveModel);
    var tr = scr.termReveal;
    var cmp = scr.compare || [];
    var cmpHtml = '';
    if (cmp.length) {
      var hasRight = cmp.some(function (c) { return c.rightTitle || c.rightText; });
      if (hasRight) {
        cmpHtml = '<div class="compare-list">' + cmp.map(function (c) {
          return '<div class="compare-row">' +
            '<div class="compare-cell"><strong>' + esc(c.leftTitle) + '</strong><span>' + esc(c.leftText) + '</span></div>' +
            '<div class="compare-cell"><strong>' + esc(c.rightTitle) + '</strong><span>' + esc(c.rightText) + '</span></div>' +
          '</div>';
        }).join('') + '</div>';
      } else {
        cmpHtml = '<div class="compare-row">' + cmp.map(function (c) {
          return '<div class="compare-cell"><strong>' + esc(c.leftTitle) + '</strong><span>' + esc(c.leftText) + '</span></div>';
        }).join('') + '</div>';
      }
    }
    var dd = scr.optionalDeepDive;
    stage.innerHTML =
      '<article class="screen-card">' +
        (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
        '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
        (modelFn ? '<div id="im-host"></div><div id="im-solved-slot">' + (d.modelSolved ? '<span class="im-solved-tag">✓ Đã trải nghiệm mô hình</span>' : '') + '</div>' : getIllu(scr.illustration)) +
        '<p class="screen-body">' + esc(scr.body) + '</p>' +
        (tr ? '<div class="term-reveal"><span class="term-reveal-label">' + esc(tr.label || 'Thuật ngữ') + '</span><p class="term-reveal-word">' + esc(tr.term) + '</p>' + (tr.note ? '<p class="term-reveal-note">' + esc(tr.note) + '</p>' : '') + '</div>' : '') +
        cmpHtml +
        (dd ? '<details class="deep-dive"><summary>' + esc(dd.title || 'Đào sâu từ sách (không bắt buộc)') + '</summary><div class="deep-dive-body">' + esc(dd.body) + '</div></details>' : '') +
      '</article>';

    if (modelFn) {
      var host = document.getElementById('im-host');
      if (host) {
        modelFn(host, {
          screen: scr,
          solved: Boolean(d.modelSolved),
          onSolved: function () {
            if (d.modelSolved) return;
            d.modelSolved = true;
            var slot = document.getElementById('im-solved-slot');
            if (slot) slot.innerHTML = '<span class="im-solved-tag">✓ Đã trải nghiệm mô hình</span>';
          }
        });
      }
    }
  }

  function renderNaiveFail(stage, scr) {
    var d = getData(scr);
    var modelFn = getModelFn(scr.interactiveModel);
    var fixHtml =
      '<div class="fix-box" role="region" aria-live="polite">' +
        '<span class="term-reveal-label">' + esc(scr.fixLabel || 'Cách sửa') + '</span>' +
        '<p class="screen-body" style="font-size:0.94rem;">' + esc(scr.fixText) + '</p>' +
        (scr.termName ? '<span class="fix-term">✓ ' + esc(scr.termName) + '</span>' : '') +
      '</div>';

    if (modelFn) {
      stage.innerHTML =
        '<article class="screen-card">' +
          (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
          '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
          '<p class="screen-body" style="font-size:0.94rem;">' + esc(scr.naiveText) + '</p>' +
          '<div id="im-host"></div>' +
          '<div id="naive-fix-slot">' +
            (d.fixed ? fixHtml : '<button type="button" class="im-skip-btn" id="btn-skip-model">Bỏ qua tương tác, xem cách sửa</button>') +
          '</div>' +
        '</article>';

      var revealFix = function () {
        if (d.fixed) return;
        d.fixed = true;
        var slot = document.getElementById('naive-fix-slot');
        if (slot) slot.innerHTML = fixHtml;
        syncChrome();
      };
      var skipBtn = document.getElementById('btn-skip-model');
      if (skipBtn) skipBtn.addEventListener('click', revealFix);

      var host = document.getElementById('im-host');
      if (host) {
        modelFn(host, {
          screen: scr,
          solved: Boolean(d.fixed),
          onSolved: revealFix
        });
      }
      return;
    }

    stage.innerHTML =
      '<article class="screen-card">' +
        (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
        '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
        getIllu(scr.illustration) +
        '<div class="fail-box">' +
          '<span class="fail-label">' + esc(scr.naiveLabel || 'Cách ngây thơ') + '</span>' +
          '<p class="screen-body" style="font-size:0.94rem;">' + esc(scr.naiveText) + '</p>' +
          (scr.failStat ? '<span class="fail-stat">✕ ' + esc(scr.failStat) + '</span>' : '') +
        '</div>' +
        (!d.fixed
          ? '<button type="button" class="btn btn-secondary btn-square" id="btn-reveal-fix" style="width:100%;border-color:var(--accent);color:var(--accent);">' + esc(scr.fixButton || 'Vậy cách sửa là gì?') + '</button>'
          : fixHtml) +
      '</article>';
    var btn = document.getElementById('btn-reveal-fix');
    if (btn) btn.addEventListener('click', function () { d.fixed = true; render(); });
  }

  function renderPredict(stage, scr) {
    var d = getData(scr);
    var lets = ['A', 'B', 'C', 'D'];
    var chosen = (scr.options || []).find(function (o) { return o.id === d.selectedId; });

    stage.innerHTML =
      '<article class="screen-card">' +
        (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
        '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
        '<p class="screen-body">' + esc(scr.prompt) + '</p>' +
        '<div class="option-list">' +
          (scr.options || []).map(function (opt, i) {
            var cls = 'option-btn', key = lets[i] || String(i + 1);
            if (d.checked) {
              if (opt.id === scr.correctOptionId) { cls += ' is-correct'; key = '✓'; }
              else if (opt.id === d.selectedId) { cls += ' is-selected'; }
            } else if (opt.id === d.selectedId) {
              cls += ' is-selected';
            }
            return '<button type="button" class="' + cls + '" data-opt="' + esc(opt.id) + '">' +
              '<span class="option-key" aria-hidden="true">' + key + '</span>' +
              '<span class="option-text">' + esc(opt.label) + '</span></button>';
          }).join('') +
        '</div>' +
        (d.checked && chosen
          ? '<div class="feedback-box ' + (chosen.id === scr.correctOptionId ? 'is-correct' : 'is-neutral') + '" role="status">' +
              '<span class="feedback-heading">' + (chosen.id === scr.correctOptionId ? '✓ Chuẩn trực giác.' : 'Ghi chú (không tính điểm):') + '</span>' +
              '<span>' + esc(chosen.feedback || '') + '</span></div>'
          : '') +
      '</article>';

    stage.querySelectorAll('[data-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        d.selectedId = btn.getAttribute('data-opt');
        if (d.checked) d.checked = true; // cho phép bấm xem giải thích đáp án khác
        render();
      });
    });
  }

  function renderHotspotSvg(stage, scr) {
    var d = getData(scr);
    var hs = scr.hotspots || [];
    var done = hs.filter(function (h) { return Boolean(d.discovered[h.id]); }).length;
    var act = hs.find(function (h) { return h.id === d.activeId; });

    stage.innerHTML =
      '<article class="screen-card">' +
        (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
        '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
        '<div class="hotspot-status"><span>' + esc(scr.instruction || 'Chạm từng điểm trên sơ đồ hoặc nút bên dưới.') + '</span><strong>Đã xem ' + done + '/' + hs.length + '</strong></div>' +
        '<div class="svg-stage" id="svg-stage"><p class="muted-text" style="text-align:center;padding:24px 0;">Đang tải sơ đồ…</p></div>' +
        '<div class="hotspot-pills" role="group" aria-label="Chọn bộ phận">' +
          hs.map(function (h) {
            var isD = Boolean(d.discovered[h.id]), isA = d.activeId === h.id;
            var shortName = (h.label || h.shortTag || h.id).split(' (')[0];
            return '<button type="button" class="hotspot-pill' + (isD ? ' is-discovered' : '') + (isA ? ' is-active' : '') + '" data-pill="' + esc(h.id) + '" aria-pressed="' + (isA ? 'true' : 'false') + '">' +
              (isD ? '<span aria-hidden="true">✓</span>' : '') + '<span>' + esc(shortName) + '</span></button>';
          }).join('') +
        '</div>' +
        (act
          ? '<div class="hotspot-detail" role="region" aria-live="polite"><div class="hotspot-status"><h2 class="hotspot-detail-title">' + esc(act.label) + '</h2>' + (act.shortTag ? '<span class="tag tag-open">' + esc(act.shortTag) + '</span>' : '') + '</div><p class="hotspot-detail-text">' + esc(act.summary) + '</p></div>'
          : '<div class="feedback-box is-neutral"><span>Chạm vào một bộ phận trên sơ đồ hoặc nút phía trên để mở giải thích.</span></div>') +
      '</article>';

    function pick(id) { d.activeId = id; d.discovered[id] = true; render(); }
    stage.querySelectorAll('[data-pill]').forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-pill')); }); });

    var host = document.getElementById('svg-stage');
    var url = scr.svgFile || 'assets/svg/motherboard.svg';
    function mount(txt) {
      if (!host) return;
      host.innerHTML = txt;
      var allow = {}; hs.forEach(function (h) { allow[h.id] = true; });
      host.querySelectorAll('[data-hotspot]').forEach(function (el) {
        var id = el.getAttribute('data-hotspot');
        if (!allow[id]) { el.removeAttribute('role'); el.removeAttribute('tabindex'); return; }
        el.classList.add('is-interactive');
        if (d.activeId === id) el.classList.add('is-active');
        if (d.discovered[id]) el.classList.add('is-discovered');
        el.addEventListener('click', function (e) { e.stopPropagation(); pick(id); });
        el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); pick(id); } });
      });
    }
    if (state.svgCache[url]) mount(state.svgCache[url]);
    else fetch(withV(url), { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) { state.svgCache[url] = t; mount(t); })
      .catch(function () { if (host) host.innerHTML = '<p class="muted-text" style="text-align:center;padding:16px;">Chạm các nút bên dưới để xem từng bộ phận.</p>'; });
  }

  function renderFlipCards(stage, scr) {
    var d = getData(scr), cards = scr.cards || [];
    var seen = cards.filter(function (c) { return Boolean(d.seen[c.id]); }).length;
    stage.innerHTML =
      '<article class="screen-card">' +
        (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
        '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
        '<div class="hotspot-status"><span>' + esc(scr.instruction || 'Chạm từng thẻ để lật xem.') + '</span><strong>' + seen + '/' + cards.length + ' thẻ</strong></div>' +
        '<div class="flip-grid">' + cards.map(function (c) {
          var fl = Boolean(d.flipped[c.id]), sn = Boolean(d.seen[c.id]);
          return '<button type="button" class="flip-card' + (fl ? ' is-flipped' : '') + (sn ? ' is-seen' : '') + '" data-card="' + esc(c.id) + '" aria-pressed="' + (fl ? 'true' : 'false') + '">' +
            '<span class="flip-card-inner"><span class="flip-label"><span>' + (fl ? 'Giải thích' : 'Chỗ hay nhầm') + '</span><span>' + (fl ? 'Chạm để úp' : (sn ? '✓ Đã xem' : 'Chạm để lật')) + '</span></span>' +
            '<span class="flip-content">' + esc(fl ? c.back : c.front) + '</span></span></button>';
        }).join('') + '</div>' +
      '</article>';
    stage.querySelectorAll('[data-card]').forEach(function (b) {
      b.addEventListener('click', function () { var id = b.getAttribute('data-card'); d.flipped[id] = !d.flipped[id]; d.seen[id] = true; render(); });
    });
  }

  function renderStepperSvg(step) {
    var a = step.activeNode || '';
    var ramOn = a === 'ram-to-cu' || a === 'alu-to-ram';
    var cuOn = a === 'ram-to-cu' || a === 'cu';
    var aluOn = a === 'alu' || a === 'alu-to-ram';
    var C = {
      ink: 'var(--illu-ink)', mut: 'var(--illu-muted)', grn: 'var(--accent)', grnS: 'var(--accent-soft)',
      blu: 'var(--blue)', bluS: 'var(--blue-soft)', card: 'var(--illu-card)', bg: 'var(--illu-bg)'
    };
    var pins = '';
    for (var i = 0; i < 6; i++) {
      var px = 148 + i * 32;
      pins += '<line x1="' + px + '" y1="7" x2="' + px + '" y2="14" stroke="' + C.grn + '" stroke-width="2" stroke-linecap="round"/>' +
              '<line x1="' + px + '" y1="158" x2="' + px + '" y2="165" stroke="' + C.grn + '" stroke-width="2" stroke-linecap="round"/>';
    }
    return (
      '<div class="illu-stage">' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" role="img" aria-label="Sơ đồ chu kỳ máy gồm thanh RAM, Control Unit và ALU bên trong chip CPU">' +
        '<style>.st{font:700 10.5px system-ui,sans-serif;fill:' + C.ink + '}.sm{font:700 10px ui-monospace,monospace;fill:' + C.ink + '}</style>' +
        // Khung chip CPU có hàng chân kim loại
        pins +
        '<rect x="131" y="16" width="218" height="144" rx="14" fill="rgba(0,0,0,0.28)"/>' +
        '<rect x="128" y="13" width="218" height="144" rx="14" fill="' + C.card + '" stroke="' + C.grn + '" stroke-width="1.8"/>' +
        '<text class="sm" x="237" y="29" text-anchor="middle" fill="' + C.grn + '">CHIP CPU (PROCESSOR)</text>' +
        // Thanh RAM thật có khía + chip nhớ + chân đồng
        '<rect x="13" y="34" width="84" height="104" rx="9" fill="rgba(0,0,0,0.28)"/>' +
        '<rect x="10" y="31" width="84" height="104" rx="9" fill="' + (ramOn ? C.bluS : C.card) + '" stroke="' + (ramOn ? C.blu : C.mut) + '" stroke-width="' + (ramOn ? 2.4 : 1.6) + '"/>' +
        '<circle cx="10" cy="83" r="4" fill="' + C.bg + '"/><circle cx="94" cy="83" r="4" fill="' + C.bg + '"/>' +
        '<rect x="20" y="42" width="26" height="14" rx="2" fill="' + C.bg + '" stroke="' + (ramOn ? C.blu : C.mut) + '" stroke-width="1.2"/>' +
        '<rect x="52" y="42" width="26" height="14" rx="2" fill="' + C.bg + '" stroke="' + (ramOn ? C.blu : C.mut) + '" stroke-width="1.2"/>' +
        '<rect x="20" y="61" width="26" height="14" rx="2" fill="' + C.bg + '" stroke="' + (ramOn ? C.blu : C.mut) + '" stroke-width="1.2"/>' +
        '<rect x="52" y="61" width="26" height="14" rx="2" fill="' + C.bg + '" stroke="' + (ramOn ? C.blu : C.mut) + '" stroke-width="1.2"/>' +
        '<text class="st" x="52" y="98" text-anchor="middle">Bộ nhớ</text>' +
        '<text class="sm" x="52" y="113" text-anchor="middle" fill="' + (ramOn ? C.blu : C.ink) + '">RAM</text>' +
        '<line x1="20" y1="128" x2="84" y2="128" stroke="' + (ramOn ? C.blu : C.mut) + '" stroke-width="3" stroke-dasharray="5 3"/>' +
        // Control Unit (có icon chỉ đạo/bánh răng)
        '<rect x="142" y="38" width="86" height="60" rx="10" fill="' + (cuOn ? C.grnS : C.bg) + '" stroke="' + (cuOn ? C.grn : C.mut) + '" stroke-width="' + (cuOn ? 2.4 : 1.5) + '"/>' +
        '<circle cx="185" cy="54" r="6" fill="none" stroke="' + (cuOn ? C.grn : C.mut) + '" stroke-width="1.8" stroke-dasharray="3 2"/>' +
        '<circle cx="185" cy="54" r="2.2" fill="' + (cuOn ? C.grn : C.mut) + '"/>' +
        '<text class="st" x="185" y="75" text-anchor="middle">Control Unit</text>' +
        '<text class="sm" x="185" y="89" text-anchor="middle" fill="' + C.mut + '">Điều phối</text>' +
        // ALU (có biểu tượng phép toán)
        '<rect x="248" y="38" width="84" height="60" rx="10" fill="' + (aluOn ? C.grnS : C.bg) + '" stroke="' + (aluOn ? C.grn : C.mut) + '" stroke-width="' + (aluOn ? 2.4 : 1.5) + '"/>' +
        '<text class="sm" x="290" y="57" text-anchor="middle" fill="' + (aluOn ? C.grn : C.mut) + '">+ − × &gt;</text>' +
        '<text class="st" x="290" y="75" text-anchor="middle">ALU</text>' +
        '<text class="sm" x="290" y="89" text-anchor="middle" fill="' + C.mut + '">Tính toán</text>' +
        // Bus Fetch: RAM -> CU
        '<path d="M96 64 H138 M132 59 L139 64 L132 69" fill="none" stroke="' + (a === 'ram-to-cu' ? C.grn : C.mut) + '" stroke-width="' + (a === 'ram-to-cu' ? 3 : 1.6) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
        // Bus Decode: CU -> ALU
        '<path d="M230 68 H244 M239 63 L245 68 L239 73" fill="none" stroke="' + (a === 'cu' ? C.grn : C.mut) + '" stroke-width="' + (a === 'cu' ? 3 : 1.6) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
        // Bus Store: ALU -> RAM
        '<path d="M290 100 V142 H52 V137 M47 141 L52 135 L57 141" fill="none" stroke="' + (a === 'alu-to-ram' ? C.grn : C.mut) + '" stroke-width="' + (a === 'alu-to-ram' ? 3 : 1.6) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
        // Nhãn gói tín hiệu đang chạy
        '<rect x="144" y="109" width="186" height="25" rx="12.5" fill="' + C.grnS + '" stroke="' + C.grn + '" stroke-width="1.6"/>' +
        '<text class="sm" x="237" y="125" text-anchor="middle" fill="' + C.grn + '">▶ ' + esc(step.packet || '') + '</text>' +
      '</svg></div>'
    );
  }

  function renderStepper(stage, scr) {
    var d = getData(scr), steps = scr.steps || [];
    if (!steps.length) return;
    var step = steps[d.stepIdx] || steps[0];
    var visCount = Object.keys(d.visited).length;

    stage.innerHTML =
      '<article class="screen-card">' +
        (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
        '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
        (scr.problemBanner ? '<div class="problem-banner">' + esc(scr.problemBanner) + '</div>' : '') +
        '<div class="stepper-dots" role="tablist" aria-label="4 bước chu kỳ máy">' +
          steps.map(function (st, i) {
            var isC = i === d.stepIdx, isV = Boolean(d.visited[i]);
            return '<button type="button" class="step-dot' + (isV ? ' is-visited' : '') + (isC ? ' is-current' : '') + '" data-step="' + i + '" aria-selected="' + (isC ? 'true' : 'false') + '">' +
              '<span>' + st.num + '</span><span>' + esc(st.code) + '</span></button>';
          }).join('') +
        '</div>' +
        renderStepperSvg(step) +
        '<div class="hotspot-detail" role="region" aria-live="polite">' +
          '<div class="hotspot-status"><h2 class="hotspot-detail-title">Bước ' + step.num + ': ' + esc(step.title) + ' (' + esc(step.code) + ')</h2><strong>' + visCount + '/' + steps.length + '</strong></div>' +
          '<p class="hotspot-detail-text">' + esc(step.summary) + '</p>' +
        '</div>' +
        '<div class="stepper-states">' +
          '<div class="state-chip' + (step.activeNode === 'ram-to-cu' || step.activeNode === 'alu-to-ram' ? ' is-hot' : '') + '"><span class="state-chip-lbl">RAM</span><span class="state-chip-val">' + esc(step.ramState) + '</span></div>' +
          '<div class="state-chip' + (step.activeNode === 'cu' || step.activeNode === 'ram-to-cu' ? ' is-hot' : '') + '"><span class="state-chip-lbl">Control Unit</span><span class="state-chip-val">' + esc(step.cuState) + '</span></div>' +
          '<div class="state-chip' + (step.activeNode === 'alu' || step.activeNode === 'alu-to-ram' ? ' is-hot' : '') + '"><span class="state-chip-lbl">ALU</span><span class="state-chip-val">' + esc(step.aluState) + '</span></div>' +
        '</div>' +
      '</article>';

    stage.querySelectorAll('[data-step]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = Number(b.getAttribute('data-step'));
        d.stepIdx = idx; d.visited[idx] = true; render();
      });
    });
  }

  function renderBitToggle(stage, scr) {
    var d = getData(scr);
    var dec = 0, parts = [];
    d.bits.forEach(function (b, i) { if (b) { dec += BIT_WEIGHTS[i]; parts.push(BIT_WEIGHTS[i]); } });
    var binStr = d.bits.join('');
    var sumStr = parts.length ? parts.join(' + ') + ' = ' + dec : '0';
    var charDisp = '—', charLbl = 'Ngoài in';
    if (dec === 32) { charDisp = '␣'; charLbl = 'Khoảng trắng'; }
    else if (dec > 32 && dec <= 126) { charDisp = String.fromCharCode(dec); charLbl = 'Ký tự ASCII'; }
    else if (dec < 32) { charDisp = 'CTL'; charLbl = 'Mã điều khiển'; }
    else { charDisp = 'EXT'; charLbl = 'Mở rộng >126'; }

    var chs = scr.challenges || [];
    chs.forEach(function (ch) { if (dec === Number(ch.targetDecimal)) d.completed[ch.id] = true; });
    var doneCnt = chs.filter(function (c) { return Boolean(d.completed[c.id]); }).length;

    stage.innerHTML =
      '<article class="screen-card">' +
        (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
        '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
        '<div class="hotspot-status"><span>' + esc(scr.instruction || 'Chạm từng công tắc 0 ↔ 1.') + '</span><strong>' + doneCnt + '/' + chs.length + ' xong</strong></div>' +
        '<div class="bit-readout" role="status" aria-live="polite">' +
          '<div><div class="bit-binary">' + binStr.slice(0, 4) + ' ' + binStr.slice(4) + '</div><div class="bit-sum">Tổng: ' + esc(sumStr) + '</div></div>' +
          '<div class="bit-char-box"><span class="bit-char-val">' + esc(charDisp) + '</span><span class="bit-char-lbl">' + esc(charLbl) + '</span></div>' +
        '</div>' +
        '<div class="bit-grid" role="group" aria-label="8 công tắc bit">' +
          d.bits.map(function (b, i) {
            return '<button type="button" class="bit-switch' + (b ? ' is-on' : '') + '" data-bit="' + i + '" aria-pressed="' + (b ? 'true' : 'false') + '" aria-label="Cột ' + BIT_WEIGHTS[i] + ', đang ' + (b ? 'bật 1' : 'tắt 0') + '">' +
              '<span class="bit-weight">' + BIT_WEIGHTS[i] + '</span><span class="bit-val">' + b + '</span></button>';
          }).join('') +
        '</div>' +
        '<div class="challenge-list">' +
          chs.map(function (ch) {
            var isDone = Boolean(d.completed[ch.id]), hintOn = Boolean(d.hintsOpen[ch.id]);
            return '<div class="challenge-item' + (isDone ? ' is-done' : '') + '">' +
              '<div class="challenge-head"><span>' + esc(ch.prompt) + '</span>' + (isDone ? '<span class="tag tag-done">✓ Đạt</span>' : '') + '</div>' +
              (!isDone && ch.hint ? (hintOn ? '<p class="muted-text">' + esc(ch.hint) + '</p>' : '<button type="button" class="hint-btn" data-hint="' + esc(ch.id) + '">Xem gợi ý</button>') : '') +
            '</div>';
          }).join('') +
        '</div>' +
      '</article>';

    stage.querySelectorAll('[data-bit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = Number(btn.getAttribute('data-bit'));
        d.bits[i] = d.bits[i] ? 0 : 1;
        render();
      });
    });
    stage.querySelectorAll('[data-hint]').forEach(function (btn) {
      btn.addEventListener('click', function () { d.hintsOpen[btn.getAttribute('data-hint')] = true; render(); });
    });
  }

  function renderTakeaway(stage, scr) {
    var stts = (state.lesson && state.lesson.coveredStts) || [];
    stage.innerHTML =
      '<article class="screen-card">' +
        (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
        '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
        (scr.keyIdea ? '<div class="key-idea-box"><span class="key-idea-tag">Ý cốt lõi (Key idea)</span><p class="key-idea-text">' + esc(scr.keyIdea) + '</p></div>' : '') +
        (scr.mantra ? '<div class="mantra-pill">' + esc(scr.mantra) + '</div>' : '') +
        '<ul class="takeaway-list">' + (scr.points || []).map(function (p) {
          return '<li><span class="takeaway-bullet" aria-hidden="true">✓</span><span>' + esc(p) + '</span></li>';
        }).join('') + '</ul>' +
        (stts.length ? '<div class="stt-box"><strong>Phạm vi ngân hàng Chương 2:</strong> Bài này phủ <strong>' + stts.length + ' câu</strong> (STT: ' + esc(stts.join(', ')) + ').</div>' : '') +
        (scr.bridge ? '<div class="bridge-box">' + esc(scr.bridge) + '</div>' : '') +
      '</article>';
  }

  function renderQuiz(stage, scr) {
    var d = getData(scr), items = d.items || [];
    if (!items.length) {
      stage.innerHTML = '<article class="screen-card"><h1 class="screen-title">' + esc(scr.title) + '</h1><p class="muted-text">Chưa tìm thấy câu hỏi.</p></article>';
      return;
    }
    var it = items[d.subIndex], q = it.q, lets = ['A', 'B', 'C', 'D'];
    var ok = it.checked && it.pickedIdx !== null && it.options[it.pickedIdx].ok;
    var rightOpt = it.options.find(function (o) { return o.ok; });
    var exp = it.explanation;
    var whyRight = (exp && typeof exp === 'object') ? exp.whyRight : exp;
    var distractors = (exp && typeof exp === 'object') ? exp.distractors : '';

    stage.innerHTML =
      '<article class="screen-card">' +
        '<div class="quiz-meta">' +
          '<span class="screen-badge">KIỂM TRA ' + (d.subIndex + 1) + ' / ' + items.length + ' · STT ' + it.stt + '</span>' +
          (q.difficulty ? '<span>' + esc(q.difficulty) + '</span>' : '') +
        '</div>' +
        '<h1 class="quiz-question">' + esc(q.question) + '</h1>' +
        '<div class="option-list">' + it.options.map(function (o, i) {
          var cls = 'option-btn', key = lets[i] || String(i + 1);
          if (it.checked) {
            if (o.ok) { cls += ' is-correct'; key = '✓'; }
            else if (i === it.pickedIdx) { cls += ' is-wrong'; key = '✕'; }
          } else if (i === it.pickedIdx) {
            cls += ' is-selected';
          }
          return '<button type="button" class="' + cls + '" data-qopt="' + i + '"' + (it.checked ? ' disabled' : '') + '>' +
            '<span class="option-key" aria-hidden="true">' + key + '</span>' +
            '<span class="option-text">' + esc(o.text) + '</span></button>';
        }).join('') + '</div>' +
        (it.checked
          ? '<div class="feedback-box ' + (ok ? 'is-correct' : 'is-wrong') + '" role="status">' +
              '<span class="feedback-heading">' + (ok ? '✓ Chính xác.' : '✕ Chưa đúng — Đáp án đúng: ' + esc(rightOpt ? rightOpt.text : '')) + '</span>' +
              (whyRight ? '<span>' + esc(whyRight) + '</span>' : '') +
              (distractors ? '<span class="feedback-distractors"><strong>Vì sao các phương án khác sai:</strong> ' + esc(distractors) + '</span>' : '') +
              (!ok ? '<span style="font-size:0.8rem;color:var(--text-muted);">Đã thêm câu STT ' + it.stt + ' vào lịch ôn sau 1, 3 và 7 ngày.</span>' : '') +
            '</div>'
          : '') +
      '</article>';

    if (!it.checked) {
      stage.querySelectorAll('[data-qopt]').forEach(function (b) {
        b.addEventListener('click', function () { it.pickedIdx = Number(b.getAttribute('data-qopt')); render(); });
      });
    }
  }

  function renderMatch(stage, scr) {
    var d = getData(scr), pairs = scr.pairs || [], byId = {};
    pairs.forEach(function (p) { byId[p.id] = p; });
    var mCount = Object.keys(d.matched).length;

    stage.innerHTML =
      '<article class="screen-card">' +
        (scr.badge ? '<span class="screen-badge">' + esc(scr.badge) + '</span>' : '') +
        '<h1 class="screen-title">' + esc(scr.title) + '</h1>' +
        '<div class="hotspot-status"><span>' + esc(scr.instruction || 'Chạm 1 thuật ngữ rồi chạm nghĩa khớp.') + '</span><strong>' + mCount + '/' + pairs.length + ' cặp</strong></div>' +
        '<div><p class="match-group-label">1. Chọn thuật ngữ</p><div class="match-list">' +
          d.termOrder.map(function (id) {
            var p = byId[id], m = Boolean(d.matched[id]), s = d.selTerm === id, w = d.wrong && d.wrong.t === id;
            return '<button type="button" class="match-btn' + (m ? ' is-matched' : '') + (s ? ' is-selected' : '') + (w ? ' is-shake' : '') + '" data-term="' + esc(id) + '"' + (m ? ' disabled' : '') + '>' +
              '<span>' + esc(p.term) + '</span><span aria-hidden="true">' + (m ? '✓' : (s ? '●' : '')) + '</span></button>';
          }).join('') + '</div></div>' +
        '<div><p class="match-group-label">2. Chọn nghĩa tương ứng</p><div class="match-list">' +
          d.meaningOrder.map(function (id) {
            var p = byId[id], m = Boolean(d.matched[id]), s = d.selMean === id, w = d.wrong && d.wrong.m === id;
            return '<button type="button" class="match-btn' + (m ? ' is-matched' : '') + (s ? ' is-selected' : '') + (w ? ' is-shake' : '') + '" data-mean="' + esc(id) + '"' + (m ? ' disabled' : '') + '>' +
              '<span>' + esc(p.meaning) + '</span><span aria-hidden="true">' + (m ? '✓' : (s ? '●' : '')) + '</span></button>';
          }).join('') + '</div></div>' +
        (d.fb ? '<div class="feedback-box ' + (d.fb.ok ? 'is-correct' : 'is-wrong') + '" role="status"><span class="feedback-heading">' + esc(d.fb.text) + '</span></div>' : '') +
      '</article>';

    function evalPair() {
      if (!d.selTerm || !d.selMean) { render(); return; }
      if (d.selTerm === d.selMean) {
        d.matched[d.selTerm] = true;
        var n = Object.keys(d.matched).length;
        d.selTerm = d.selMean = d.wrong = null;
        d.fb = { ok: true, text: n === pairs.length ? '✓ Khớp đủ cả ' + pairs.length + ' cặp.' : '✓ Khớp. Còn ' + (pairs.length - n) + ' cặp.' };
      } else {
        d.wrong = { t: d.selTerm, m: d.selMean };
        d.selTerm = d.selMean = null;
        d.fb = { ok: false, text: '✕ Chưa khớp — thử chọn lại.' };
      }
      render();
    }
    stage.querySelectorAll('[data-term]').forEach(function (b) { b.addEventListener('click', function () { d.wrong = null; var id = b.getAttribute('data-term'); d.selTerm = d.selTerm === id ? null : id; evalPair(); }); });
    stage.querySelectorAll('[data-mean]').forEach(function (b) { b.addEventListener('click', function () { d.wrong = null; var id = b.getAttribute('data-mean'); d.selMean = d.selMean === id ? null : id; evalPair(); }); });
  }

  function renderFallback(stage, scr) {
    stage.innerHTML = '<article class="screen-card"><h1 class="screen-title">' + esc(scr.title || 'Hoạt động') + '</h1><p class="muted-text">Màn hình loại "' + esc(scr.type) + '" đang sẵn sàng mở rộng.</p></article>';
  }

  var RENDERERS = {
    story: renderStory, concept: renderConcept, 'naive-fail': renderNaiveFail,
    predict: renderPredict, 'hotspot-svg': renderHotspotSvg, 'flip-cards': renderFlipCards,
    stepper: renderStepper, 'bit-toggle': renderBitToggle, takeaway: renderTakeaway,
    quiz: renderQuiz, 'match-pairs': renderMatch,
    'sort-columns': renderFallback, slider: renderFallback
  };

  /* ---------- Completion ---------- */
  function calcStats() {
    var ok = 0, tot = 0, miss = [];
    (state.lesson.screens || []).forEach(function (s) {
      if (s.type !== 'quiz') return;
      var d = state.screenData[s.id];
      if (!d || !d.items) return;
      d.items.forEach(function (it) {
        tot += 1;
        if (it.checked && it.pickedIdx !== null && it.options[it.pickedIdx].ok) ok += 1;
        else miss.push(it.stt);
      });
    });
    return { correct: ok, total: tot, percent: tot ? Math.round((ok / tot) * 100) : 100, missed: miss };
  }

  function renderComplete(stage) {
    var st = calcStats();
    if (!state.savedCompletion) saveCompletion(st);
    var stts = state.lesson.coveredStts || [];
    var num = state.lesson.lessonNumber || 1;
    var nextId = state.lesson.nextLessonId;
    var takeawayScr = (state.lesson.screens || []).find(function (s) { return s.type === 'takeaway'; });

    stage.innerHTML =
      '<article class="screen-card">' +
        '<span class="screen-badge">Bài ' + num + '/4 xong</span>' +
        '<h1 class="screen-title">' + esc(state.lesson.title) + ' — Hoàn thành</h1>' +
        '<div class="complete-stat">' +
          '<div class="stat-tile"><span class="stat-value">' + st.percent + '%</span><span class="stat-label">Trắc nghiệm (' + st.correct + '/' + st.total + ')</span></div>' +
          '<div class="stat-tile"><span class="stat-value">' + stts.length + ' câu</span><span class="stat-label">Ngân hàng Ch2 đã phủ</span></div>' +
        '</div>' +
        (st.missed.length
          ? '<div class="feedback-box is-neutral"><span>Đã lên lịch ôn sau <strong>1, 3 và 7 ngày</strong> cho ' + st.missed.length + ' câu làm nhầm (STT: ' + esc(st.missed.join(', ')) + ').</span></div>'
          : '<div class="feedback-box is-correct"><span>✓ Không có câu làm nhầm cần hẹn ôn.</span></div>') +
        (takeawayScr && takeawayScr.bridge ? '<div class="bridge-box">' + esc(takeawayScr.bridge) + '</div>' : '') +
        (stts.length ? '<div class="stt-box"><strong>STT đã phủ:</strong> ' + esc(stts.join(', ')) + '</div>' : '') +
        '<div class="complete-actions">' +
          (nextId ? '<a href="lesson.html?id=' + encodeURIComponent(nextId) + '" class="btn btn-primary">Học bài tiếp theo →</a>' : '') +
          '<a href="index.html" class="btn ' + (nextId ? 'btn-secondary' : 'btn-primary') + '">Về danh sách bài</a>' +
          '<button type="button" class="btn btn-secondary" id="btn-restart">Học lại bài này</button>' +
        '</div>' +
      '</article>';

    document.getElementById('btn-restart').addEventListener('click', function () {
      state.screenIndex = 0; state.screenData = {}; state.savedCompletion = false;
      render(); window.scrollTo(0, 0);
    });
  }

  /* ---------- Navigation ---------- */
  function getNextMeta(scr) {
    var last = state.screenIndex === state.lesson.screens.length - 1;
    var d = getData(scr);

    if (scr.type === 'naive-fail') {
      if (d.fixed) return { on: true, label: 'Tiếp tục' };
      return { on: false, label: getModelFn(scr.interactiveModel) ? 'Thử sửa mô hình trên' : 'Chạm xem cách sửa' };
    }
    if (scr.type === 'predict') {
      if (!d.selectedId) return { on: false, label: 'Chọn 1 phương án' };
      if (!d.checked) return { on: true, label: 'Kiểm tra', action: 'check-predict' };
      return { on: true, label: 'Tiếp tục' };
    }
    if (scr.type === 'hotspot-svg') {
      var n = (scr.hotspots || []).length;
      var c = (scr.hotspots || []).filter(function (h) { return Boolean(d.discovered[h.id]); }).length;
      return c < n ? { on: false, label: 'Xem đủ ' + n + ' điểm (' + c + '/' + n + ')' } : { on: true, label: 'Tiếp tục' };
    }
    if (scr.type === 'flip-cards') {
      var fn = (scr.cards || []).length;
      var fc = (scr.cards || []).filter(function (x) { return Boolean(d.seen[x.id]); }).length;
      return fc < fn ? { on: false, label: 'Lật đủ ' + fn + ' thẻ (' + fc + '/' + fn + ')' } : { on: true, label: 'Tiếp tục' };
    }
    if (scr.type === 'stepper') {
      var sn = (scr.steps || []).length;
      var sc = Object.keys(d.visited).length;
      if (d.stepIdx < sn - 1) return { on: true, label: 'Bước tiếp (' + (d.stepIdx + 2) + '/' + sn + ')', action: 'step-next' };
      if (sc < sn) return { on: false, label: 'Xem đủ ' + sn + ' bước (' + sc + '/' + sn + ')' };
      return { on: true, label: 'Tiếp tục' };
    }
    if (scr.type === 'bit-toggle') {
      var bn = (scr.challenges || []).length;
      var bc = (scr.challenges || []).filter(function (x) { return Boolean(d.completed[x.id]); }).length;
      return bc < bn ? { on: false, label: 'Hoàn thành thử thách (' + bc + '/' + bn + ')' } : { on: true, label: 'Tiếp tục' };
    }
    if (scr.type === 'quiz') {
      var items = d.items || [];
      if (!items.length) return { on: true, label: 'Tiếp tục' };
      var cur = items[d.subIndex];
      if (cur.pickedIdx === null) return { on: false, label: 'Chọn 1 đáp án' };
      if (!cur.checked) return { on: true, label: 'Kiểm tra', action: 'check-quiz' };
      if (d.subIndex < items.length - 1) return { on: true, label: 'Câu tiếp theo', action: 'quiz-next' };
      return { on: true, label: last ? 'Hoàn thành bài học' : 'Tiếp tục' };
    }
    if (scr.type === 'match-pairs') {
      var pn = (scr.pairs || []).length, pc = Object.keys(d.matched).length;
      return pc < pn ? { on: false, label: 'Ghép đủ ' + pn + ' cặp (' + pc + '/' + pn + ')' } : { on: true, label: last ? 'Hoàn thành bài học' : 'Tiếp tục' };
    }
    return { on: true, label: last ? 'Hoàn thành bài học' : 'Tiếp tục' };
  }

  function syncChrome() {
    var tot = state.lesson.screens.length;
    var done = state.screenIndex >= tot;
    var titleEl = document.getElementById('lesson-title');
    var stepEl = document.getElementById('lesson-step-label');
    var bar = document.getElementById('lesson-progress-bar');
    var fill = document.getElementById('lesson-progress-fill');
    var nav = document.getElementById('bottom-nav');
    var prev = document.getElementById('btn-prev');
    var next = document.getElementById('btn-next');

    if (titleEl) titleEl.textContent = state.lesson.title;
    if (done) {
      if (stepEl) stepEl.textContent = 'Xong';
      if (bar) bar.setAttribute('aria-valuenow', '100');
      if (fill) fill.style.width = '100%';
      if (nav) nav.hidden = true;
      return;
    }

    var scr = state.lesson.screens[state.screenIndex];
    var pct = Math.round(((state.screenIndex + 1) / tot) * 100);
    if (stepEl) stepEl.textContent = (state.screenIndex + 1) + '/' + tot;
    if (bar) bar.setAttribute('aria-valuenow', String(pct));
    if (fill) fill.style.width = pct + '%';
    if (nav) nav.hidden = false;

    if (prev) {
      var d = getData(scr);
      var atStart = state.screenIndex === 0 && !(scr.type === 'quiz' && d.subIndex > 0) && !(scr.type === 'stepper' && d.stepIdx > 0);
      prev.disabled = atStart;
    }
    if (next) {
      var m = getNextMeta(scr);
      next.disabled = !m.on;
      next.textContent = m.label;
    }
  }

  function render() {
    var stage = document.getElementById('lesson-stage');
    if (!stage || !state.lesson) return;
    if (state.screenIndex >= state.lesson.screens.length) {
      renderComplete(stage);
      syncChrome();
      return;
    }
    var scr = state.lesson.screens[state.screenIndex];
    (RENDERERS[scr.type] || renderFallback)(stage, scr);
    syncChrome();
  }

  function onPrev() {
    if (!state.lesson) return;
    if (state.screenIndex >= state.lesson.screens.length) { state.screenIndex = state.lesson.screens.length - 1; render(); return; }
    var scr = state.lesson.screens[state.screenIndex], d = getData(scr);
    if (scr.type === 'quiz' && d.subIndex > 0) { d.subIndex -= 1; render(); window.scrollTo(0, 0); return; }
    if (scr.type === 'stepper' && d.stepIdx > 0) { d.stepIdx -= 1; render(); window.scrollTo(0, 0); return; }
    if (state.screenIndex > 0) { state.screenIndex -= 1; render(); window.scrollTo(0, 0); }
  }

  function onNext() {
    if (!state.lesson) return;
    var scr = state.lesson.screens[state.screenIndex];
    if (!scr) return;
    var m = getNextMeta(scr);
    if (!m.on) return;
    var d = getData(scr);

    if (m.action === 'check-predict') { d.checked = true; render(); return; }
    if (m.action === 'step-next') { d.stepIdx += 1; d.visited[d.stepIdx] = true; render(); return; }
    if (m.action === 'check-quiz') {
      var cur = d.items[d.subIndex];
      cur.checked = true;
      recordQuizAnswer(cur.stt, Boolean(cur.options[cur.pickedIdx] && cur.options[cur.pickedIdx].ok));
      render();
      return;
    }
    if (m.action === 'quiz-next') { d.subIndex += 1; render(); window.scrollTo(0, 0); return; }

    state.screenIndex += 1;
    render();
    window.scrollTo(0, 0);
  }

  function showErr(msg) {
    var nav = document.getElementById('bottom-nav'), stage = document.getElementById('lesson-stage');
    if (nav) nav.hidden = true;
    if (stage) stage.innerHTML = '<article class="screen-card"><h1 class="screen-title">Chưa tải được bài học</h1><p class="muted-text">' + esc(msg) + '</p><a href="index.html" class="btn btn-primary">Quay về trang chủ</a></article>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    document.getElementById('btn-prev').addEventListener('click', onPrev);
    document.getElementById('btn-next').addEventListener('click', onNext);

    var id = getLessonId();
    var illuReady = loadIlluPack(id);
    fetch(withV('content/' + id + '.json'), { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('Không tìm thấy tệp dữ liệu bài học (' + id + ').'); return r.json(); })
      .then(function (lesson) {
        state.lesson = lesson;
        document.title = lesson.title + ' — Tổng quan CNTT (HSB2005)';
        var src = lesson.questionsSource || 'content/questions-ch2.json';
        return Promise.all([
          illuReady,
          fetch(withV(src), { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : fetch(withV('content/questions.json'), { cache: 'no-cache' }).then(function (r2) { return r2.json(); }); })
        ]);
      })
      .then(function (res) {
        var bank = res[1];
        ((bank && bank.questions) || []).forEach(function (q) { state.questionsByStt[String(q.stt)] = q; });
        render();
      })
      .catch(function (e) { showErr(e && e.message ? e.message : 'Vui lòng mở lại từ danh sách bài.'); });
  });
})();
