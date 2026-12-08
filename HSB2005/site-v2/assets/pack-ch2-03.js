/* Tổng quan CNTT (HSB2005) v2 — Bài 3: Ngôn ngữ 0 và 1 */
(function () {
'use strict';
var M = window.HSB_ILLU_ITEMS = window.HSB_ILLU_ITEMS || {};
var IM = window.HSB_MODELS = window.HSB_MODELS || {};
var K = 'var(--illu-ink,#F3F5F7)', MU = 'var(--illu-muted,#8E97A0)',
    G = 'var(--accent,#38C97E)', GS = 'var(--accent-soft,#11261C)', GI = 'var(--accent-ink,#071A10)',
    E = 'var(--error,#F06A6A)', ES = 'var(--error-soft,#2A1417)',
    B = 'var(--blue,#58A6FF)', BS = 'var(--blue-soft,#122036)',
    BG = 'var(--illu-bg,#131619)', CD = 'var(--illu-card,#1A1E23)', BD = 'var(--border,rgba(255,255,255,.12))',
    AM = '#F2B84B', YL = '#FBBF24', CF = '#A66A36', SH = '#07090B', D2 = ' stroke-dasharray="2 2"', D3 = ' stroke-dasharray="3 3"';

function R(x, y, w, h, rx, fl, st, sw, ex) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fl || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.5) + '"' : '') + (ex || '') + '/>'; }
function RS(x, y, w, h, rx, op) { return R(x + 2.5, y + 2.5, w, h, rx, SH, '', 0, ' opacity="' + (op || '.24') + '"'); }
function P(d, st, sw, fl, ex) { return '<path d="' + d + '" fill="' + (fl || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.7) + '"' : '') + (ex || '') + '/>'; }
function PG(pts, fl, st, sw, ex) { return '<polygon points="' + pts + '" fill="' + (fl || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.4) + '"' : '') + (ex || '') + '/>'; }
function L(x1, y1, x2, y2, st, sw, ex) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (st || K) + '" stroke-width="' + (sw || 1.5) + '"' + (ex || '') + '/>'; }
function C(x, y, r, fl, st, sw, ex) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fl || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.5) + '"' : '') + (ex || '') + '/>'; }
function T(x, y, s, cls, sz, col, ex) { cls = cls || 't'; sz = sz || (cls.charAt(0) === 's' ? 9 : 10.5); return '<text class="' + cls + '" x="' + x + '" y="' + y + '" font-size="' + sz + '"' + (col ? ' fill="' + col + '"' : '') + (ex || '') + '>' + s + '</text>'; }
function rv(x1, y1, x2, y2, r) { return C(x1, y1, r, MU) + C(x2, y1, r, MU) + C(x1, y2, r, MU) + C(x2, y2, r, MU); }
function svg(id, lbl, body, h) {
  h = h || 196;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ' + h + '" role="img" aria-label="' + lbl + '">' +
    '<defs><pattern id="d-' + id + '" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="' + MU + '" opacity=".18"/></pattern></defs>' +
    '<style>path,line,rect,polygon{stroke-linecap:round;stroke-linejoin:round}.t{font-family:system-ui,-apple-system,sans-serif;font-weight:700;fill:' + K + '}.s{font-family:system-ui,-apple-system,sans-serif;font-weight:600;fill:' + MU + '}.m{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:700;fill:' + K + '}.tc{text-anchor:middle}</style>' +
    R(0, 0, 360, h, 10, 'url(#d-' + id + ')') + body + '</svg>';
}
function pins(x, y, w, h, n, l) {
  var o = '', i, dx = w / (n + 1), dy = h / (n + 1); l = l || 6;
  for (i = 1; i <= n; i++) {
    var px = (x + dx * i).toFixed(1), py = (y + dy * i).toFixed(1);
    o += L(px, y - l, px, y, MU, 1.8) + L(px, y + h, px, y + h + l, MU, 1.8) + L(x - l, py, x, py, MU, 1.8) + L(x + w, py, x + w + l, py, MU, 1.8);
  }
  return o;
}
function pills(arr, a, cur) {
  return arr.map(function (o) {
    var on = cur === o[0];
    return '<button type="button" class="im-pill' + (on ? ' ' + (o[2] || 'is-active') : '') + '" data-' + a + '="' + o[0] + '" aria-pressed="' + on + '">' + o[1] + '</button>';
  }).join('');
}
function grp(lbl, aria, h) { return '<div class="im-ctrl-label">' + lbl + '</div><div class="im-pills" role="group" aria-label="' + aria + '">' + h + '</div>'; }
function step(done, n, txt) { return '<div class="im-step' + (done ? ' is-done' : '') + '"><span>' + (done ? '✓' : n) + '</span><span>' + txt + '</span></div>'; }
function shell(id, stg, ctrl, fb, ch) { return '<div class="im-wrap" data-model="' + id + '"><div class="im-stage">' + stg + '</div><div class="im-controls">' + ctrl + '</div><div class="im-feedback ' + fb[0] + '" aria-live="polite">' + fb[1] + '</div><div class="im-checklist">' + ch + '</div></div>'; }
function bind(el, sel, fn) {
  el.onclick = function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest(sel) : null;
    if (t && el.contains(t)) fn(t);
  };
}
function checkDone(st, cond, ctx) {
  if (cond && !st.done) { st.done = true; if (ctx && typeof ctx.onSolved === 'function') ctx.onSolved(); }
}

M['minh-switch-letter'] = function () {
  var bp = 'M40 44 C30 44 26 34 32 27 C30 18 40 12 50 15 C56 8 72 9 78 16 C88 14 97 22 95 31 C100 38 94 45 85 44 Z';
  var minh = L(18, 168, 122, 168, BD, 1.8) + '<g transform="translate(64,88)">' +
    P('M-7 54 L-12 79 M7 54 L12 79 M-16 79 H-9 M9 79 H16', K, 2.4) + P('M-9 20 H9 L12 56 H-12 Z', K, 1.5, G) + R(-5.5, 37, 11, 8, 2, GS, K, 1.1) +
    P('M-10 26 L-22 38 L-12 46 M10 26 L24 14 L15 -4', K, 2.1) + C(14, -5, 2.5, BG, K, 1.4) +
    C(0, 4, 14.5, BG, K, 2) + P('M-7 -3 Q-4 -5 -1.5 -2.5 M2.5 -4 Q5.5 -6.5 8 -3.5', K, 1.3) + C(-3.5, 2.5, 1.6, K) + C(5, 2, 1.6, K) + P('M-4 10 Q-1 8 2 10 Q4.5 11.5 6.5 9.5', K, 1.5) +
    P('M-14.5 -3 C-15 -18 15 -18 14.5 -3 Z', K, 1.6, G) + R(-15.5, -6, 31, 5.8, 2.8, G, K, 1.4) + C(0, -17.5, 3.2, G, K, 1.3) + '</g>';
  var bulb = function (cx, cy, lit) {
    return (lit ? C(cx, cy, 18, YL, '', 0, ' opacity=".2"') + P('M' + cx + ' ' + (cy - 21) + ' v-4 M' + (cx - 16) + ' ' + (cy - 12) + ' l-3-2 M' + (cx + 16) + ' ' + (cy - 12) + ' l3-2 M' + (cx - 19) + ' ' + cy + ' h-4 M' + (cx + 19) + ' ' + cy + ' h4', YL, 1.8) : '') +
      P('M' + (cx - 10) + ' ' + (cy + 3) + ' A11 11 0 1 1 ' + (cx + 10) + ' ' + (cy + 3) + ' Q' + (cx + 6) + ' ' + (cy + 8) + ' ' + (cx + 5) + ' ' + (cy + 13) + ' H' + (cx - 5) + ' Q' + (cx - 6) + ' ' + (cy + 8) + ' ' + (cx - 10) + ' ' + (cy + 3) + ' Z', lit ? AM : MU, 1.7, lit ? YL : BG, lit ? ' fill-opacity=".9"' : '') +
      R(cx - 5, cy + 13, 10, 5, 1.5, CD, K, 1.2);
  };
  var sw = function (cx, cy, on) {
    var col = on ? G : MU;
    return L(cx, cy - 22, cx, cy - 4, on ? G : BD, 1.8, on ? '' : D2) + R(cx - 21, cy - 2, 42, 50, 8, BG, on ? G : BD, 1.7) + R(cx - 13, cy + 5, 26, 36, 5, on ? GS : BG, col, 1.5) +
      (on ? R(cx - 11, cy + 7, 22, 16, 3, G) + L(cx - 4, cy + 15, cx + 4, cy + 15, GI, 1.9) : R(cx - 11, cy + 23, 22, 16, 3, CD, MU, 1.2) + C(cx, cy + 31, 3, 'none', MU, 1.4)) +
      R(cx - 27, cy + 55, 54, 19, 9.5, on ? GS : BG, col, 1.4) + T(cx, cy + 68, on ? '1 · BẬT' : '0 · TẮT', 'm tc', 10, col);
  };
  return svg('ms', 'Minh tò mò trước bảng 2 công tắc bóng đèn sáng 1 và tắt 0 với suy nghĩ hỏi chấm ra chữ A',
    P(bp, '', 0, SH, ' transform="translate(2.5,2.5)" opacity=".22"') + P(bp, G, 1.7, CD) + T(64, 34, '? → <tspan fill="' + G + '">A</tspan>', 'm tc', 13.5) +
    C(62, 54, 3.4, CD, G, 1.3) + C(58, 63, 2, CD, G, 1.2) + minh +
    RS(136, 18, 206, 152, 14) + R(136, 18, 206, 152, 14, CD, K, 1.8) + rv(146, 28, 332, 160, 2) + L(239, 30, 239, 158, BD, 1.2, D3) +
    bulb(189, 46, 1) + sw(189, 88, 1) + bulb(289, 46, 0) + sw(289, 88, 0) +
    T(64, 184, 'Minh · Thắc mắc', 't tc', 10) + T(239, 185, 'Mạch điện chỉ hiểu 2 trạng thái Bật (1) / Tắt (0)', 's tc'));
};

IM['analog-digital-sim'] = function (container, ctx) {
  if (!container) return;
  var si = !!(ctx && ctx.solved), st = { md: si ? 'd' : 'a', ns: si, trA: si, trD: si, done: si };
  function buildSvg() {
    var dig = st.md === 'd', ns = st.ns, bad = !dig && ns, col = bad ? E : (dig ? G : B), soft = bad ? ES : (dig ? GS : BS);
    var grid = '', gx, gy;
    for (gx = 66; gx <= 306; gx += 40) grid += L(gx, 38, gx, 128, MU, .7, ' opacity=".18"');
    for (gy = 58; gy <= 108; gy += 25) grid += L(28, gy, 332, gy, MU, .7, ' opacity=".18"');
    var wave = !dig
      ? (ns ? P('M34 83 l8-11 l7-18 l8 9 l7-24 l8 14 l8-8 l7 21 l8-7 l7 26 l8-10 l7 22 l8-9 l7 16 l8-18 l7 11 l8-25 l7 10 l8-28 l7 13 l8-19 l7 18 l8-12 l7 26 l8-8 l7 19 l8-14 l7 11 l8-24 l7 9 l8-18 l7 12 l8-6 l7 14 l8-10', E, 2.2) + T(180, 121, 'Sóng bị răng cưa méo → sai giá trị gốc', 's tc', 8.8, E)
        : P('M34 83 C56 38 82 38 104 83 S152 128 174 83 S222 38 244 83 S292 128 324 83', B, 2.8) + C(69, 49, 2.8, B) + C(139, 117, 2.8, B) + C(209, 49, 2.8, B) + T(180, 121, 'Sóng sin biến thiên liên tục mọi mức', 's tc', 8.8, B))
      : (ns ? P('M38 104 l8-3 l9 4 l9-2 V60 l10 4 l12-5 l10 3 l12-3 V104 l12 4 l12-5 l12 3 l10-2 V60 l10-4 l12 5 l12-3 l12 4 V104 l12-4 l12 4 l12-3 l10 2 V60 l10 3 l12-4 l12 3 l12-3 V104', AM, 1.3, '', ' opacity=".7"') : '') +
        P('M38 104 H64 V60 H116 V104 H168 V60 H220 V104 H272 V60 H322', G, 2.7) +
        [[90, 60, '1', 51, G], [142, 104, '0', 118, K], [194, 60, '1', 51, G], [246, 104, '0', 118, K], [297, 60, '1', 51, G]].map(function (d) {
          return C(d[0], d[1], 5, G, '', 0, ' opacity=".24"') + C(d[0], d[1], 2.7, G) + T(d[0], d[3], d[2], 'm tc', 10, d[4]);
        }).join('');
    var tag = bad ? 'NHIỄU · MÉO SÓNG' : (dig ? (ns ? 'NHIỄU · VẪN RÕ 1 / 0' : 'DIGITAL · 1 VÀ 0') : 'ANALOG · LIÊN TỤC');
    return svg('ad', 'Máy đo sóng so sánh Analog và Digital khi có nhiễu',
      RS(16, 14, 328, 162, 14, '.26') + R(16, 14, 328, 162, 14, CD, K, 1.8) + C(32, 26, 3.2, col) + T(42, 29.5, dig ? 'CH2 · DIGITAL' : 'CH1 · ANALOG', 'm', 9, MU) +
      R(210, 19, 124, 15, 7.5, soft, col, 1.2) + T(272, 29.5, tag, 'm tc', 8, col) + R(26, 38, 308, 92, 8, BG, col, 1.6) + grid + wave +
      C(44, 152, 11, BG, K, 1.5) + L(44, 152, dig ? 51 : 38, 145, col, 2) + C(76, 152, 9, BG, MU, 1.3) + L(76, 152, 81, 146, K, 1.5) +
      R(102, 144, 84, 16, 8, soft, col, 1.2) + T(144, 155, ns ? '⚡ Đang có nhiễu' : 'Tín hiệu sạch', 's tc', 8.5, col) +
      R(270, 144, 62, 16, 8, BG, BD, 1.2) + T(301, 155, dig ? '2 mức' : 'Vô hạn', 'm tc', 8.5, MU) +
      T(180, 190, dig ? 'Xung vuông giúp máy đọc dứt khoát 0 hoặc 1' : 'Gợn nhiễu nhỏ làm biến dạng sóng liên tục', 's tc', 8.8));
  }
  function render() {
    if (st.ns && st.md === 'a') st.trA = true;
    if (st.ns && st.md === 'd') st.trD = true;
    var fb = st.md === 'a'
      ? (st.ns ? ['is-err', 'Ở Analog, nhiễu làm đường sóng răng cưa — máy không tách được tín hiệu gốc.'] : ['is-info', 'Analog biến thiên liên tục. Bấm "Thử nhiễu" để xem chuyện gì xảy ra.'])
      : (st.ns ? ['is-ok', 'Ở Digital, dù có gợn nhiễu nhỏ, mức cao và mức thấp vẫn tách rõ thành 1 và 0.'] : ['is-info', 'Digital chỉ nhảy giữa 0 và 1. Bấm "Thử nhiễu" để so với Analog.']);
    container.innerHTML = shell('analog-digital-sim', buildSvg(),
      grp('Chọn dạng tín hiệu &amp; thử nhiễu', 'Chọn Analog hoặc Digital', pills([['a', 'Analog (Liên tục)'], ['d', 'Digital (0 và 1)', 'is-good']], 'md', st.md)) +
      '<button type="button" class="im-pill' + (st.ns ? ' is-danger' : '') + '" data-tn="1" aria-pressed="' + st.ns + '">' + (st.ns ? '⚡ Đang bật nhiễu (Bấm tắt)' : '⚡ Thử nhiễu') + '</button>',
      fb, step(st.trA, '1.', 'Bật nhiễu ở Analog để thấy sóng bị méo.') + step(st.trD, '2.', 'Chuyển sang Digital khi đang nhiễu để thấy 1 và 0 vẫn rõ.'));
    if (st.trA && st.trD) checkDone(st, 1, ctx);
  }
  bind(container, '[data-md],[data-tn]', function (el) {
    if (el.hasAttribute('data-md')) st.md = el.getAttribute('data-md');
    if (el.hasAttribute('data-tn')) st.ns = !st.ns;
    render();
  });
  render();
};

IM['voltage-fix'] = function (container, ctx) {
  if (!container) return;
  var si = !!(ctx && ctx.solved), st = { lv: si ? 2 : 26, ns: si ? -1 : 0, s1: si, s2: si, done: si };
  var fmtV = function (v) { return v.toFixed(1).replace('.', ',') + 'V'; };
  var t1 = '', t2 = '', i;
  for (i = 0; i < 14; i++) { t1 += 'l5-4 l5 4 '; t2 += 'l-5 4 l-5-4 '; }
  var rp = 'M206 22 ' + t1 + 'V188 ' + t2 + 'Z';
  function buildSvg() {
    var lv = st.lv, ns = st.ns, sentV, nomY, curY, err, sc, note;
    if (lv === 26) {
      sentV = 3; nomY = 102; curY = 102 + (-ns) * 28; err = ns < 0; note = err ? 'Lệch vùng → nhầm C thành B' : 'Khớp chuẩn ký tự C';
      sc = L(49, 46, 59, 46, MU, 1.3) + T(63, 49.5, '26V = Z', 'm', 9.2, MU) + T(76, 61.5, '⋮', 's', 9.5, MU) + L(49, 74, 59, 74, MU, 1.3) + T(63, 77.5, '4V = D', 'm', 9.6) +
        R(61, 93, 83, 18, 4.5, err ? BS : GS, err ? B : G, 1.2) + L(49, 102, 59, 102, err ? B : G, 1.8) + T(66, 105.5, '3V = C', 'm', 10, err ? B : G) +
        (err ? R(61, 121, 83, 18, 4.5, ES, E, 1.2) : '') + L(49, 130, 59, 130, err ? E : MU, err ? 1.8 : 1.3) + T(66, 133.5, '2V = B', 'm', 10, err ? E : K) + L(49, 158, 59, 158, MU, 1.3) + T(63, 161.5, '1V = A', 'm', 9.6);
    } else if (lv === 4) {
      sentV = 3.3; nomY = 82; curY = ns === 0 ? 82 : (ns === -0.5 ? 91 : 107); err = ns <= -1;
      note = err ? 'Lệch vùng → nhầm C thành B' : (ns < 0 ? 'Vẫn trong vùng 3,3V' : 'Khớp chuẩn 3,3V');
      sc = R(60, 38, 84, 24, 5, CD, BD, 1.1) + T(102, 53.5, '5,0V · D', 'm tc', 9.2, MU) +
        R(60, 70, 84, 24, 5, err ? BS : GS, err ? B : G, 1.5) + T(102, 85.5, '3,3V · C', 'm tc', 9.8, err ? B : G) + L(50, 98, 144, 98, MU, 1, D3 + ' opacity=".65"') +
        R(60, 102, 84, 24, 5, err ? ES : CD, err ? E : BD, err ? 1.5 : 1.1) + T(102, 117.5, '1,7V · B', 'm tc', 9.8, err ? E : K) + R(60, 134, 84, 24, 5, CD, BD, 1.1) + T(102, 149.5, '0,0V · A', 'm tc', 9.2, MU);
    } else {
      sentV = 5; nomY = 46; curY = ns === 0 ? 46 : (ns === -0.5 ? 58 : 71); err = false; note = ns < 0 ? 'Vẫn gọn trong vùng 1 (Bật)' : 'An toàn trong vùng 1 (Bật)';
      sc = R(60, 38, 84, 46, 6, GS, G, 1.6) + T(102, 58, '1 · BẬT', 'm tc', 11.5, G) + T(102, 73, '3,5V – 5,0V', 's tc', 8.3) +
        L(60, 88, 144, 88, MU, 1, D3 + ' opacity=".55"') + T(102, 105, 'Đệm an toàn 2,0V', 's tc', 8.3) + L(60, 117, 144, 117, MU, 1, D3 + ' opacity=".55"') +
        R(60, 122, 84, 42, 6, CD, BD, 1.3) + T(102, 141, '0 · TẮT', 'm tc', 11.5) + T(102, 155, '0V – 1,5V', 's tc', 8.3);
    }
    var recV = Math.max(0, sentV + ns), col = err ? E : G, soft = err ? ES : GS;
    var ghost = ns < 0 ? R(34, nomY, 10, Math.max(2, curY - nomY), 2, B, B, 1, ' fill-opacity=".28"' + D2) + PG('46,' + nomY + ' 55,' + (nomY - 4) + ' 55,' + (nomY + 4), B, '', 0, ' opacity=".4"') : '';
    var bolt = '<g data-tap="ns" style="cursor:pointer">' + (ns < 0
      ? R(161, 20, 42, 19, 9.5, ES, E, 1.4) + T(182, 32.5, fmtV(ns), 'm tc', 9, E) + PG('187,44 172,72 182,72 169,104 196,67 185,67 198,44', E, K, 1.3) + P('M166 96 l-5-3 M194 96 l5-3', AM, 1.6)
      : R(162, 66, 40, 22, 11, GS, G, 1.3) + T(182, 80, '⚡ 0V', 'm tc', 8.5, G)) + '</g>';
    var decoded = err ? T(276, 147, '<tspan fill="' + E + '" text-decoration="underline">B</tspan>AFE', 'm tc', 21, K, ' style="letter-spacing:1.5px"') : T(276, 147, 'CAFE', 'm tc', 21, G, ' style="letter-spacing:1.5px"');
    var mark = err ? C(230, 113, 7, E) + P('M227 110 l6 6 M233 110 l-6 6', '#FFF', 1.8) : C(230, 113, 7, G) + P('M226.5 113 l2.5 2.5 l4.5-5', GI, 1.9);
    return svg('vf', 'Đồng hồ điện áp ở ' + lv + ' mức, nhiễu ' + fmtV(ns) + ', máy đọc ' + (err ? 'BAFE' : 'CAFE'),
      '<g data-tap="lv" style="cursor:pointer">' + R(74, 7, 26, 10, 3, CD, K, 1.4) + T(87, 14.5, '+V', 'm tc', 8, B) +
      RS(14, 16, 146, 178, 14, '.28') + R(14, 16, 146, 178, 14, CD, K, 1.8) + rv(23, 25, 151, 185, 1.9) +
      R(24, 28, 126, 148, 8, BG, BD, 1.4) + R(33, 38, 12, 128, 6, CD, BD, 1.1) + R(34, curY, 10, Math.max(4, 166 - curY), 5, col, '', 0, ' opacity=".88"') + ghost + sc +
      PG('46,' + curY + ' 57,' + (curY - 5) + ' 57,' + (curY + 5), col, K, 1.2) + T(87, 188, 'Nhận: ' + fmtV(recV) + ' ↻', 'm tc', 9, col) + '</g>' +
      P('M160 114 H202 M197 109 l6 5 l-6 5', col, 2.2) + bolt + P(rp, '', 0, SH, ' transform="translate(2.5,2.5)" opacity=".26"') + P(rp, K, 1.7, CD) +
      T(276, 36, 'HÓA ĐƠN MINH', 's tc', 8.2) + L(216, 42, 336, 42, MU, 1, D2) + T(276, 58, lv === 2 ? 'Gửi: 1 (Bật) · CAFE' : 'Gửi đi: CAFE', 't tc', 9.6, lv === 2 ? G : K) +
      T(276, 74, 'Mức gửi: ' + fmtV(sentV), 'm tc', 9, MU) + P('M276 81 V94 M272 90 l4 5 l4-5', col, 1.6) +
      R(214, 100, 124, 78, 9, soft, col, 1.7) + mark + T(242, 117, 'Máy đọc:', 't', 10, col) + decoded + T(276, 168, note, 's tc', 8.2, col), 206);
  }
  function render() {
    if (st.lv === 26 && st.ns < 0) st.s1 = true;
    if (st.lv === 2 && st.ns <= -1) st.s2 = true;
    var sV = st.lv === 26 ? 3 : (st.lv === 4 ? 3.3 : 5), rV = Math.max(0, sV + st.ns);
    var fb = st.lv === 26
      ? (st.ns < 0 ? ['is-err', 'Nhiễu ' + fmtV(st.ns) + ' kéo 3,0V xuống ' + fmtV(rV) + ' — lệch sang vùng B khiến CAFE thành BAFE.'] : ['is-info', 'Đang ở 26 mức. Chạm nút nhiễu hoặc tia sét trên hình để thử làm lệch.'])
      : (st.lv === 4
        ? (st.ns <= -1 ? ['is-err', 'Ở 4 mức, nhiễu -1,0V kéo 3,3V xuống 2,3V — vẫn vượt ranh giới và đọc sai thành BAFE.'] : ['is-info', st.ns < 0 ? '4 mức chịu được -0,5V (còn 2,8V), hãy thử nhiễu mạnh -1,0V.' : '4 mức rộng hơn 26 mức. Thử cả hai mức nhiễu để xem giới hạn.'])
        : [st.ns < 0 ? 'is-ok' : 'is-info', st.ns < 0 ? 'Ở 2 mức (0 / 1), đệm rộng 2,0V: dù nhiễu ' + fmtV(st.ns) + ' kéo còn ' + fmtV(rV) + ', máy vẫn đọc đúng CAFE.' : 'Đang ở 2 mức với đệm 2,0V. Thử nhiễu mạnh -1,0V để kiểm chứng.']);
    container.innerHTML = shell('voltage-fix', buildSvg(),
      grp('Bước 1 · Thử nhiễu (hoặc chạm tia sét)', 'Thử nhiễu dây dẫn', pills([[0, '0V (Ổn định)', 'is-good'], [-0.5, '⚡ -0,5V (Nhẹ)', 'is-danger'], [-1, '⚡ -1,0V (Mạnh)', 'is-danger']], 'ns', st.ns)) +
      grp('Bước 2 · Sửa số mức (hoặc chạm đồng hồ)', 'Sửa số mức', pills([[26, '26 mức (A–Z)'], [4, '4 mức'], [2, '2 mức (0 / 1)', 'is-good']], 'lv', st.lv)),
      fb, step(st.s1, '1.', 'Gây nhiễu ở 26 mức để thấy CAFE lỗi thành BAFE.') + step(st.s2, '2.', 'Đổi xuống 2 mức (0 / 1) và thử nhiễu mạnh (-1,0V).'));
    checkDone(st, st.s1 && st.s2, ctx);
  }
  bind(container, '[data-ns],[data-lv],[data-tap]', function (el) {
    if (el.hasAttribute('data-ns')) st.ns = parseFloat(el.getAttribute('data-ns'));
    else if (el.hasAttribute('data-lv')) st.lv = parseInt(el.getAttribute('data-lv'), 10);
    else if (el.getAttribute('data-tap') === 'lv') st.lv = st.lv === 26 ? 4 : (st.lv === 4 ? 2 : 26);
    else if (el.getAttribute('data-tap') === 'ns') st.ns = st.ns === 0 ? -0.5 : (st.ns === -0.5 ? -1 : 0);
    render();
  });
  render();
};

IM['byte-scale-sim'] = function (container, ctx) {
  if (!container) return;
  var si = !!(ctx && ctx.solved), st = { n: si ? 8 : 1, done: si };
  var smp = { 1: [1], 2: [1, 0], 4: [1, 0, 1, 0], 8: [0, 1, 0, 0, 0, 0, 0, 1] };
  var dsc = { 1: 'Chỉ 2 kiểu: 0 hoặc 1', 2: '4 kiểu: 00, 01, 10, 11', 4: '16 tổ hợp (chưa đủ 26 chữ cái)', 8: '1 Byte = đủ toàn bộ chữ cái, số và dấu câu' };
  function buildSvg() {
    var n = st.n, pow = Math.pow(2, n), arr = smp[n], sw = '', w = n === 8 ? 32 : 42, gap = n === 8 ? 7 : 12, x0 = (360 - (n * w + (n - 1) * gap)) / 2, i;
    for (i = 0; i < n; i++) {
      var bx = x0 + i * (w + gap), cx = (bx + w / 2).toFixed(1), on = arr[i] === 1;
      sw += L(cx, 76, cx, 82, MU, 2) + L(cx, 134, cx, 140, MU, 2) + R(bx.toFixed(1), 84, w, 48, 6, on ? GS : BG, on ? G : BD, on ? 1.7 : 1.3) +
        (on ? C(cx, 92, 4.5, G, '', 0, ' opacity=".25"') : '') + C(cx, 92, 2.5, on ? G : BD) +
        R((bx + 6).toFixed(1), on ? 99 : 106, w - 12, 12, 3, on ? G : CD, on ? G : MU, 1.1) + T(cx, 126, arr[i], 'm tc', 11, on ? G : MU);
    }
    var barW = Math.max(8, Math.round((pow / 256) * 296));
    return svg('bs', 'Ghép ' + n + ' bit tạo ' + pow + ' tổ hợp',
      RS(32, 14, 296, 46, 12, '.22') + R(32, 14, 296, 46, 12, n === 8 ? GS : CD, n === 8 ? G : B, 1.6) +
      T(180, 35, n + ' Bit → 2^' + n + ' = ' + pow + ' tổ hợp', 'm tc', 13, n === 8 ? G : K) + T(180, 51, dsc[n], 's tc', 8.8, n === 8 ? G : MU) +
      RS(14, 78, 332, 60, 11) + R(14, 78, 332, 60, 11, CD, n === 8 ? G : BD, 1.6) + sw +
      R(32, 156, 296, 14, 7, CD, BD, 1.2) + R(32, 156, barW, 14, 7, n === 8 ? G : B) +
      T(32, 184, '0', 'm', 8.5, MU) + T(180, 184, n === 8 ? '1 Byte = 8 Bit = 256 tổ hợp' : pow + ' / 256 tổ hợp', 'm tc', 9.2, n === 8 ? G : MU) + T(328, 184, '256', 'm', 8.5, MU, ' text-anchor="end"'));
  }
  function render() {
    var fb = st.n === 8 ? ['is-ok', 'Ghép 8 công tắc thành 1 Byte cho 256 tổ hợp — đủ mã hóa chữ cái, số và dấu câu cơ bản.'] : ['is-info', 'Thêm mỗi 1 bit, số tổ hợp nhân đôi. Chọn tới 8 bit (1 Byte).'];
    container.innerHTML = shell('byte-scale-sim', buildSvg(),
      grp('Chọn số công tắc (Bit)', 'Chọn số bit', pills([[1, '1 bit'], [2, '2 bit'], [4, '4 bit'], [8, '8 bit (1 Byte)', 'is-good']], 'nb', st.n)),
      fb, step(st.n === 8 || st.done, '1.', 'Chọn tới 8 bit (1 Byte) để xem tổ hợp tăng lên 256.'));
    checkDone(st, st.n === 8, ctx);
  }
  bind(container, '[data-nb]', function (el) { st.n = parseInt(el.getAttribute('data-nb'), 10); render(); });
  render();
};

IM['coding-switch-sim'] = function (container, ctx) {
  if (!container) return;
  var si = !!(ctx && ctx.solved), st = { txt: 'vi', enc: si ? 'uni' : 'asc', done: si };
  function buildSvg() {
    var uni = st.enc === 'uni', vi = st.txt === 'vi', err = vi && !uni, col = err ? E : (uni ? G : B), soft = err ? ES : (uni ? GS : BS);
    var card = uni
      ? RS(34, 16, 122, 128, 12, '.2') + R(34, 16, 122, 128, 12, BS, B, 1.4) + RS(25, 24, 122, 128, 12, '.22') + R(25, 24, 122, 128, 12, CD, G, 1.5) +
        RS(16, 32, 122, 128, 12, '.28') + R(16, 32, 122, 128, 12, GS, G, 1.9) + T(77, 56, 'Unicode', 't tc', 12, G) + T(77, 73, '16-bit+ · 65.000+ mã', 'm tc', 8.8) +
        R(28, 86, 98, 26, 6, BG, G, 1.2) + T(77, 103, 'Cà phê · あ · 漢', 't tc', 10.5, G) + T(77, 134, 'Mọi ngôn ngữ &amp; biểu tượng', 's tc', 8.3)
      : RS(18, 32, 126, 128, 12, '.26') + R(18, 32, 126, 128, 12, CD, B, 1.8) + T(81, 56, 'ASCII', 't tc', 12.5, B) + T(81, 73, '8-bit · 256 mã', 'm tc', 9) +
        R(30, 86, 102, 26, 6, BG, B, 1.2) + T(81, 103, 'A  B  C  0  ?', 'm tc', 11, B) + T(81, 134, 'Chỉ đủ tiếng Anh cơ bản', 's tc', 8.3);
    var cupIco = '<g transform="translate(314,98)">' + P('M-7 -4 H5 V3 Q5 7 -1 7 Q-7 7 -7 3 Z', K, 1.3, CF) + P('M5 -2 h3 a2.5 2.5 0 0 1 0 5 H5', K, 1.2) + P('M-3 -8 q1.5-2.5 0-4 M1 -8 q1.5-2.5 0-4', AM, 1.2) + '</g>';
    var scr = err ? T(264, 104, 'C<tspan fill="' + E + '">?</tspan> ph<tspan fill="' + E + '">? ?</tspan>', 'm tc', 17, K) : (vi ? T(254, 104, 'Cà phê', 't tc', 17, G) + cupIco : T(264, 104, 'Cafe', 'm tc', 18, col));
    return svg('cs', 'Chuyển đổi bảng mã ASCII và Unicode trên Cafe và Cà phê',
      card + P('M156 88 H180 M175 83 l6 5 l-6 5', col, 2) +
      RS(184, 34, 160, 104, 10, '.26') + P('M254 138 H274 L278 156 H250 Z', K, 1.5, CD) + R(232, 155, 64, 7, 3.5, CD, K, 1.5) +
      R(184, 34, 160, 104, 10, CD, K, 1.8) + R(192, 42, 144, 82, 6, soft, col, 1.5) + T(264, 60, err ? '✕ Lỗi hiển thị mã' : '✓ Hiển thị chuẩn', 't tc', 9.2, col) + scr +
      T(264, 117, err ? '256 mã không đủ dấu Việt' : (vi ? 'Đủ dấu tiếng Việt &amp; icon' : 'Khớp chuẩn bảng mã'), 's tc', 8.2, col) +
      T(80, 182, uni ? 'Chồng thẻ Unicode' : 'Thẻ gọn ASCII', 's tc', 9) + T(264, 182, 'Màn hình giải mã', 's tc', 9));
  }
  function render() {
    var err = st.txt === 'vi' && st.enc === 'asc';
    var fb = err ? ['is-err', '256 mã của ASCII không đủ cho dấu tiếng Việt và biểu tượng nên hiện "C? ph? ?".']
      : (st.txt === 'vi' ? ['is-ok', 'Unicode có hơn 65.000 mã nên hiển thị chuẩn "Cà phê ☕" và mọi ngôn ngữ.'] : ['is-info', '"Cafe" không dấu nên cả ASCII lẫn Unicode đều đọc tốt. Thử chọn "Cà phê ☕".']);
    container.innerHTML = shell('coding-switch-sim', buildSvg(),
      grp('Nội dung gõ', 'Chọn chuỗi', pills([['en', 'Cafe'], ['vi', 'Cà phê ☕']], 'tx', st.txt)) +
      grp('Bảng mã hóa', 'Chọn bảng mã', pills([['asc', 'ASCII (8-bit)', 'is-danger'], ['uni', 'Unicode (16-bit+)', 'is-good']], 'en', st.enc)),
      fb, step((st.txt === 'vi' && st.enc === 'uni') || st.done, '1.', 'Chuyển sang Unicode (16-bit+) để sửa lỗi hiển thị "Cà phê ☕".'));
    checkDone(st, st.txt === 'vi' && st.enc === 'uni', ctx);
  }
  bind(container, '[data-tx],[data-en]', function (el) {
    if (el.hasAttribute('data-tx')) st.txt = el.getAttribute('data-tx');
    if (el.hasAttribute('data-en')) st.enc = el.getAttribute('data-en');
    render();
  });
  render();
};

IM['keystroke-sim'] = function (container, ctx) {
  if (!container) return;
  var si = !!(ctx && ctx.solved), st = { k: 'A', seen: { A: true, C: si }, done: si };
  var map = { A: ['0100 0001', 65], C: ['0100 0011', 67], '5': ['0011 0101', 53] };
  function buildSvg() {
    var cur = st.k, bin = map[cur][0], dec = map[cur][1];
    var keys = [['A', 22], ['C', 70], ['5', 118]].map(function (o) {
      var on = cur === o[0], y = o[1];
      return '<g data-k="' + o[0] + '" style="cursor:pointer">' + RS(18, y, 52, 38, 8, on ? '.16' : '.28') +
        R(18, y + (on ? 2 : 0), 52, 38, 8, on ? GS : CD, on ? G : K, on ? 2 : 1.6) + R(23, y + (on ? 5 : 3), 42, 28, 5, on ? G : BG, on ? G : BD, 1.2) +
        T(44, y + (on ? 24 : 22), o[0], 'm tc', 15, on ? GI : K) + '</g>';
    }).join('');
    return svg('kf', 'Nhấn phím ' + cur + ' chuyển sang mã ' + bin + ' qua RAM CPU và hiện lên màn hình',
      keys + R(84, 58, 76, 24, 12, GS, G, 1.5) + T(122, 73.5, bin, 'm tc', 10, G) + T(122, 95, 'ASCII = ' + dec, 's tc', 8.5, MU) +
      P('M74 106 h12 v-10 h10 v10 h14 v-10 h10 v10 h12 v-10 h10 v10 h18 M154 101 l6 5 l-6 5', G, 2.1) +
      pins(172, 62, 56, 56, 4, 6) + PG('181,64.5 230.5,64.5 230.5,120.5 174.5,120.5 174.5,70.5', SH, '', 0, ' opacity=".25"') +
      PG('179,62 228,62 228,118 172,118 172,68', CD, K, 1.8) + PG('175,68 179,64 179,68', AM) +
      R(181, 71, 38, 38, 5, BS, B, 1.5) + T(200, 87, 'RAM', 'm tc', 9.2, B) + L(187, 91.5, 213, 91.5, B, 1, ' opacity=".5"') + T(200, 103, 'CPU', 'm tc', 9.2) +
      P('M236 90 H258 M253 85 l6 5 l-6 5', G, 2.2) +
      RS(264, 46, 82, 64, 8, '.26') + P('M298 110 H312 L315 126 H295 Z', K, 1.5, CD) + R(283, 125, 44, 6, 3, CD, K, 1.6) +
      R(264, 46, 82, 64, 8, CD, K, 1.8) + R(270, 52, 70, 48, 4, GS, G, 1.5) + C(305, 105, 1.6, G) +
      C(302, 76, 17, G, '', 0, ' opacity=".15"') + T(302, 87, cur, 'm tc', 29, G) + L(319, 64, 319, 87, G, 2) +
      T(44, 174, '1. Chạm phím', 't tc', 9.5) + T(122, 174, '2. Mã 8-bit', 't tc', 9.5, G) + T(200, 174, '3. RAM · CPU', 't tc', 9.5, B) + T(305, 174, '4. Màn hình', 't tc', 9.5, G) +
      T(180, 190, 'Chạm trực tiếp phím [A], [C], [5] trên hình hoặc nút bên dưới', 's tc', 8.5), 198);
  }
  function render() {
    var cnt = Object.keys(st.seen).length, info = map[st.k];
    container.innerHTML = shell('keystroke-sim', buildSvg(),
      grp('Nhấn thử phím cơ 3D', 'Chọn phím', pills([['A', 'Phím [A]', 'is-good'], ['C', 'Phím [C]', 'is-good'], ['5', 'Phím [5]', 'is-good']], 'k', st.k)),
      ['is-ok', 'Nhấn [' + st.k + '] → mạch phím gửi mã ' + info[0] + ' (' + info[1] + ') vào RAM, CPU giải mã và bật sáng chữ ' + st.k + '.'],
      step(cnt >= 2 || st.done, cnt + '/2', 'Nhấn thử ít nhất 2 phím khác nhau để xem mỗi phím có 1 mã 8-bit riêng.'));
    checkDone(st, cnt >= 2, ctx);
  }
  bind(container, '[data-k]', function (el) { st.k = el.getAttribute('data-k'); st.seen[st.k] = true; render(); });
  render();
};
})();
