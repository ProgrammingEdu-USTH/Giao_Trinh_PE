/* Tổng quan CNTT (HSB2005) v2 — Bài 2: Bộ não CPU */
(function () {
'use strict';
var M = window.HSB_ILLU_ITEMS = window.HSB_ILLU_ITEMS || {};
var IM = window.HSB_MODELS = window.HSB_MODELS || {};
var K = 'var(--illu-ink,#F3F5F7)', MU = 'var(--illu-muted,#8E97A0)',
    G = 'var(--accent,#38C97E)', GS = 'var(--accent-soft,#11261C)', GI = 'var(--accent-ink,#071A10)',
    E = 'var(--error,#F06A6A)', ES = 'var(--error-soft,#2A1417)',
    B = 'var(--blue,#58A6FF)', BS = 'var(--blue-soft,#122036)',
    BG = 'var(--illu-bg,#131619)', CD = 'var(--illu-card,#1A1E23)', BD = 'var(--border,rgba(255,255,255,.12))',
    AM = '#F2B84B', CF = '#A66A36', SH = '#07090B', D2 = ' stroke-dasharray="2 2"', D3 = ' stroke-dasharray="3 3"';

function R(x, y, w, h, rx, fl, st, sw, ex) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fl || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.5) + '"' : '') + (ex || '') + '/>'; }
function RS(x, y, w, h, rx, op) { return R(x + 2.5, y + 2.5, w, h, rx, SH, '', 0, ' opacity="' + (op || '.24') + '"'); }
function P(d, st, sw, fl, ex) { return '<path d="' + d + '" fill="' + (fl || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.7) + '"' : '') + (ex || '') + '/>'; }
function PG(pts, fl, st, sw, ex) { return '<polygon points="' + pts + '" fill="' + (fl || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.4) + '"' : '') + (ex || '') + '/>'; }
function L(x1, y1, x2, y2, st, sw, ex) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (st || K) + '" stroke-width="' + (sw || 1.5) + '"' + (ex || '') + '/>'; }
function C(x, y, r, fl, st, sw, ex) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fl || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.5) + '"' : '') + (ex || '') + '/>'; }
function T(x, y, s, cls, sz, col, ex) { cls = cls || 't'; sz = sz || (cls.charAt(0) === 's' ? 9 : 10.5); return '<text class="' + cls + '" x="' + x + '" y="' + y + '" font-size="' + sz + '"' + (col ? ' fill="' + col + '"' : '') + (ex || '') + '>' + s + '</text>'; }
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
function cup(x, y, sc, lv, ice, lid) {
  var ly = 18 - 11 * lv, dx = (ly / 22) * 1.4;
  var o = '<g transform="translate(' + x + ',' + y + ') scale(' + (sc || 1) + ')">' + P('M-8 0 H8 L6 20 Q6 22 4 22 H-4 Q-6 22 -6 20 Z', K, 1.5, BG);
  if (lv > 0) o += P('M' + (-7.2 + dx).toFixed(1) + ' ' + ly.toFixed(1) + ' H' + (7.2 - dx).toFixed(1) + ' L5.6 20 Q5.6 21.2 4 21.2 H-4 Q-5.6 21.2 -5.6 20 Z', '', 0, CF, ' opacity=".88"');
  if (ice) o += R(-4.5, 7, 4.2, 4.2, 1, B, K, .8, ' opacity=".65" transform="rotate(-12 -2 9)"') + R(.5, 9, 4, 4, 1, B, K, .8, ' opacity=".65" transform="rotate(14 2 11)"');
  if (lid) o += P('M-9.5 0 Q-9.5 -4.5 0 -4.5 Q9.5 -4.5 9.5 0 Z', K, 1.4, CD) + L(-10, 0, 10, 0, K, 1.6) + P('M2 -2 L5 -12 L8.5 -13', G, 1.9);
  return o + '</g>';
}
function pills(arr, a, cur) {
  return arr.map(function (o) {
    var on = cur === o[0];
    return '<button type="button" class="im-pill' + (on ? ' ' + (o[2] || 'is-active') : '') + '" data-' + a + '="' + o[0] + '" aria-pressed="' + on + '">' + o[1] + '</button>';
  }).join('');
}
function grp(lbl, aria, h) { return '<div class="im-ctrl-label">' + lbl + '</div><div class="im-pills" role="group" aria-label="' + aria + '">' + h + '</div>'; }
function step(done, n, txt) { return '<div class="im-step' + (done ? ' is-done' : '') + '"><span>' + (done ? '✓' : n) + '</span><span>' + txt + '</span></div>'; }
function shell(id, stg, ctrl, fb, ch) {
  return '<div class="im-wrap" data-model="' + id + '"><div class="im-stage">' + stg + '</div><div class="im-controls">' + ctrl + '</div><div class="im-feedback ' + fb[0] + '" aria-live="polite">' + fb[1] + '</div><div class="im-checklist">' + ch + '</div></div>';
}

M['minh-order-calc'] = function () {
  var rp = 'M104 20 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 V92 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 Z';
  var minh = '<g transform="translate(50,62)">' +
    P('M-4 22 H4 L10 46 L12 78 H-12 L-10 46 Z', K, 1.7, CD) + P('M-6 23 L0 31 L6 23', K, 1.5) +
    P('M-9 29 H9 L13 78 H-13 Z', K, 1.5, G) + P('M-6 29 C-6 21 6 21 6 29', G, 1.9) + R(-6, 49, 12, 9, 2, GS, K, 1.1) +
    P('M-10 34 Q-22 46 -18 64 L-10 75', K, 2.2) + C(-10, 76, 2.5, BG, K, 1.5) + P('M10 34 Q26 42 40 22 L51 12', K, 2.2) + C(52, 11, 2.6, BG, K, 1.5) +
    C(0, 4, 15, BG, K, 2) + P('M-7 -3 Q-4 -5.5 -1.5 -3.5 M2.5 -3.5 Q5 -5.5 8 -3', K, 1.3) + C(-4, 2, 1.7, K) + C(5.2, 2, 1.7, K) + P('M-3.5 9.5 Q1 13.5 6 9', K, 1.6) +
    P('M-15 -3 C-16 -19 16 -19 15 -3 Z', K, 1.7, G) + R(-16, -6, 32, 6, 3, G, K, 1.5) + C(0, -18, 3.4, G, K, 1.4) + '</g>';
  return svg('oc', 'Minh cầm tờ hóa đơn 2 nhân 35k cùng 2 ly cà phê đá, xung tín hiệu chạy vào chip CPU xử lý trong 1 nano giây',
    RS(12, 140, 174, 12, 4, '.22') + R(12, 140, 174, 12, 4, CD, K, 1.7) + minh + cup(122, 118, .96, .85, 1, 1) + cup(154, 118, .96, .85, 1, 1) +
    P(rp, '', 0, SH, ' transform="translate(2.5,2.5)" opacity=".24"') + P(rp, K, 1.7, CD) +
    T(144, 34, 'HÓA ĐƠN QUÁN', 's tc', 8) + L(114, 39, 174, 39, MU, 1, D2) + T(144, 60, '2 × 35k = ?', 'm tc', 13, G) + L(114, 69, 174, 69, MU, 1, D2) + T(144, 83, '2 ly cà phê đá', 's tc', 8.5) +
    P('M188 66 h8 l5-13 l6 26 l6-13 h14 M222 60 l7 6 l-7 6', G, 2.3) + C(195, 66, 2.2, G) + C(213, 52, 1.8, AM) + T(210, 92, 'xung điện', 'm tc', 8.2, G) +
    pins(252, 34, 78, 78, 6, 7) + PG('262,37 333,37 333,115 255,115 255,44', SH, '', 0, ' opacity=".26"') +
    PG('259,34 330,34 330,112 252,112 252,41', CD, K, 1.9) + PG('256,41 261,36 261,41', AM) +
    R(266, 48, 50, 50, 6, GS, G, 1.9) + P('M273 56 h8 v6 M309 56 h-8 v6 M273 90 h8 v-6 M309 90 h-8 v-6', G, 1.2, '', ' opacity=".7"') + T(291, 78, 'CPU', 'm tc', 14.5, G) +
    '<g transform="translate(256,144)">' + RS(0, 0, 90, 32, 16, '.22') + R(0, 0, 90, 32, 16, GS, G, 1.6) +
    C(18, 17, 9.5, BG, G, 1.5) + L(15, 5.5, 21, 5.5, G, 1.9) + P('M18 17 V11.5 M18 17 L23 19', AM, 1.6) + T(58, 15, '1 ns', 'm tc', 11.5, G) + T(58, 26, '1 phần tỷ s', 's tc', 8) + '</g>' +
    T(52, 172, 'Minh · Cà Phê Sách', 't tc', 10) + T(52, 185, 'Nhập đơn hàng', 's tc') + T(196, 185, '4 bước xử lý siêu tốc', 's tc'));
};

IM['cpu-roles-sim'] = function (container, ctx) {
  if (!container) return;
  var si = !!(ctx && ctx.solved), st = { act: si ? 'cmp' : 'read', seen: { read: true, calc: si, cmp: si }, done: si };
  function buildSvg() {
    var isCU = st.act === 'read', isCalc = st.act === 'calc', isCmp = st.act === 'cmp', isALU = isCalc || isCmp;
    var cu = '<g transform="translate(84,66)" data-act="read" style="cursor:pointer">' +
      P('M0 16 V44 L-9 60 M0 44 L9 60', K, 2.2) + P('M-9 21 H9 L12 48 H-12 Z', K, 1.4, B) + P('M-9 27 L-20 35 L-26 28', K, 2) +
      '<g transform="translate(-39,12) rotate(-8)">' + R(0, 0, 17, 22, 2.5, CD, isCU ? B : K, 1.4) + R(4.5, -2.5, 8, 4, 1.2, B, K, 1) + L(3, 7, 14, 7, B, 1.4) + L(3, 12, 12, 12, K, 1.2) + L(3, 17, 10, 17, MU, 1.2) + '</g>' +
      P('M9 26 L26 22 L38 19', K, 2.2) + C(39, 19, 2.4, B) + C(0, 4, 12, BG, K, 1.9) + C(-3.5, 3, 1.5, K) + C(4.5, 3, 1.5, K) + P('M-2 9 Q2 11 5.5 8.5', K, 1.4) +
      P('M-11 -6 C-16 -14 -10 -23 -4 -20 C-2 -26 6 -26 8 -20 C14 -22 17 -13 11 -6 Z', K, 1.5, isCU ? B : G) + R(-11, -9, 22, 5, 2, BG, K, 1.3) + '</g>';
    var alu = '<g transform="translate(244,66)" data-act="' + (isCalc ? 'cmp' : 'calc') + '" style="cursor:pointer">' +
      P('M0 16 V44 L-9 60 M0 44 L9 60', K, 2.2) + P('M-9 21 H9 L12 48 H-12 Z', K, 1.4, G) + P('M-9 27 L-19 34 L-25 24 M9 27 L24 31 L34 29', K, 2.1) + L(32, 28, 42, 26, K, 2.8) +
      P('M39 24 H69 Q67 36 54 36 Q41 36 39 24 Z', K, 1.7, CD) + '<ellipse cx="54" cy="24" rx="15" ry="3" fill="' + GS + '" stroke="' + G + '" stroke-width="1.2"/>' +
      T(42, 13, '+', 'm tc', 11.5, G) + T(55, 5, '×', 'm tc', 12, AM) + T(67, 14, '÷', 'm tc', 11.5, B) + T(56, -8, '&gt; =', 'm tc', 10, isCmp ? AM : G) +
      C(0, 4, 12, BG, K, 1.9) + C(-4, 3.5, 1.5, K) + C(4, 3.5, 1.5, K) + P('M-4 9 Q0 12 4.5 9', K, 1.5) +
      P('M-12 -2 Q0 -5 12 -2 L11.5 3 Q0 0 -11.5 3 Z', K, 1.3, G) + P('M-11.5 0 Q-19 -4 -23 2 M-11.5 2 Q-18 5 -22 9', G, 2) + '</g>';
    var badge = isCU ? R(128, 40, 96, 22, 11, BS, B, 1.5) + T(176, 54.5, 'Dịch: 2 × 35', 'm tc', 9.5, B) + P('M128 82 Q168 68 206 78 M201 73 L208 79 L200 83', B, 2.2, '', D3)
      : (isCalc ? R(132, 40, 88, 22, 11, GS, G, 1.5) + T(176, 54.5, '2 × 35 = 70', 'm tc', 9.5, G) + P('M272 110 Q264 148 225 150 M230 146 L223 150 L230 154', AM, 2, '', D3)
        : R(124, 40, 104, 22, 11, GS, AM, 1.5) + T(176, 54.5, '70 &gt; 50 → Đúng', 'm tc', 9.2, AM) + P('M272 110 Q264 148 225 150 M230 146 L223 150 L230 154', G, 2, '', D3));
    var regV = isCU ? '2 · 35' : (isCalc ? '70' : 'Đúng'), regC = isCU ? B : (isCalc ? AM : G);
    return svg('ck', 'Gian bếp tương tác trong CPU gồm Control Unit, ALU và Registers',
      pins(20, 20, 320, 160, 7, 6) + PG('32,22.5 342.5,22.5 342.5,182.5 22.5,182.5 22.5,32', SH, '', 0, ' opacity=".25"') +
      PG('30,20 340,20 340,180 20,180 20,30', CD, K, 1.9) + R(28, 28, 304, 144, 10, BG, BD, 1.3) +
      R(112, 11, 136, 18, 9, GS, G, 1.4) + T(180, 23, 'BÊN TRONG CHIP CPU', 'm tc', 9, G) +
      C(86, 84, isCU ? 43 : 36, BS, isCU ? B : '', isCU ? 1.8 : 0, ' opacity="' + (isCU ? '.95' : '.42') + '"') +
      C(262, 84, isALU ? 44 : 36, GS, isALU ? G : '', isALU ? 1.8 : 0, ' opacity="' + (isALU ? '.95' : '.42') + '"') +
      L(36, 126, 324, 126, BD, 1.4) + cu + alu + badge +
      '<g transform="translate(138,131) rotate(-1.2)">' + P('M2.5 2.5 H82.5 V30.5 L72.5 40.5 H2.5 Z', '', 0, SH, ' opacity=".24"') +
      P('M0 0 H80 V28 L70 38 H0 Z', regC, 1.7, CD) + P('M70 38 V28 H80 Z', regC, 1.1, regC, ' opacity=".4"') +
      C(40, 1, 3.8, E, K, 1.2) + T(40, 14, 'Registers', 's tc', 8) + T(39, 31, regV, 'm tc', 14.5, regC) + '</g>' +
      T(82, 146, 'Control Unit', 't tc', 10, isCU ? B : K) + T(82, 159, isCU ? 'Đang điều phối' : 'Bếp trưởng', 's tc', 8.5, isCU ? B : MU) +
      T(282, 146, 'ALU', 't tc', 10, isALU ? G : K) + T(282, 159, isCalc ? 'Đang tính số học' : (isCmp ? 'Đang so sánh logic' : 'Đầu bếp tính toán'), 's tc', 8.5, isALU ? G : MU), 198);
  }
  function render() {
    var cnt = (st.seen.read ? 1 : 0) + (st.seen.calc ? 1 : 0) + (st.seen.cmp ? 1 : 0);
    var fb = st.act === 'read' ? ['is-info', 'Control Unit đọc lệnh "2×35", giải mã rồi giao cho ALU — không tự cộng trừ.']
      : (st.act === 'calc' ? ['is-ok', 'ALU nhân 2 × 35 = 70 và ghi tạm kết quả vào Registers.'] : ['is-ok', 'ALU xử lý luôn phép so sánh 70 > 50 và trả về kết quả Đúng.']);
    container.innerHTML = shell('cpu-roles-sim', buildSvg(),
      grp('Chạm giao việc cho từng bộ phận', 'Giao việc cho CPU', pills([['read', '1. Đọc lệnh "2×35"'], ['calc', '2. Tính 2 × 35', 'is-good'], ['cmp', '3. So sánh 70 > 50', 'is-good']], 'act', st.act)),
      fb, step(cnt === 3, cnt + '/3', 'Thử đủ cả 3 tác vụ để phân biệt Control Unit, ALU và Registers.'));
    if (cnt === 3 && !st.done) { st.done = true; if (ctx && typeof ctx.onSolved === 'function') ctx.onSolved(); }
  }
  container.onclick = function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el || !container.contains(el)) return;
    st.act = el.getAttribute('data-act'); st.seen[st.act] = true; render();
  };
  render();
};

IM['pipeline-fix'] = function (container, ctx) {
  if (!container) return;
  var si = !!(ctx && ctx.solved), st = { mode: si ? 'pipe' : 'seq', ran: si, s1: si, s2: si, done: si };
  function buildSvg() {
    var seq = st.mode === 'seq', col = seq ? E : G, soft = seq ? ES : GS;
    var icons = '<g transform="translate(56,22)">' + P('M-8 -10 H8 L4 -3 H-4 Z', K, 1.3, CD) + R(-6, -3, 12, 11, 2, CD, K, 1.3) + P('M6 1 H11 V-3', K, 1.4) + T(0, 18, '1. Xay', 's tc', 8.2) + '</g>' +
      '<g transform="translate(122,22)">' + R(-6, -8, 12, 11, 1.5, CD, K, 1.3) + L(-9, 3, 9, 3, K, 1.7) + L(-8, -8, 8, -8, K, 1.5) + C(0, -10.5, 1.6, K) + T(0, 18, '2. Phin', 's tc', 8.2) + '</g>' +
      '<g transform="translate(188,22)">' + R(-8, -8, 9, 9, 2, BS, B, 1.4, ' transform="rotate(-10 -4 -4)"') + R(1, -2, 8.5, 8.5, 2, BS, B, 1.4, ' transform="rotate(12 5 2)"') + T(0, 18, '3. Đá', 's tc', 8.2) + '</g>' +
      '<g transform="translate(254,22)">' + cup(0, -9, .68, .9, 1, 1) + T(0, 18, '4. Giao', 's tc', 8.2) + '</g>' +
      P('M85 19 l4 3 l-4 3 M151 19 l4 3 l-4 3 M217 19 l4 3 l-4 3', MU, 1.3, '', ' opacity=".65"');
    var belt = RS(16, 95, 266, 12, 6, '.22') + R(16, 95, 266, 12, 6, st.ran ? soft : CD, st.ran ? col : BD, 1.6);
    for (var rx = 30; rx <= 268; rx += 40) belt += C(rx, 101, 2.8, BG, st.ran ? col : MU, 1.2);
    var cups, gantt;
    if (!st.ran) {
      cups = cup(42, 74, .88, .15, 0, 0) + cup(66, 74, .88, .15, 0, 0) + cup(90, 74, .88, .15, 0, 0) + T(186, 86, 'Bấm "Pha 3 ly" để chạy thử', 's tc', 9.2);
      gantt = R(16, 122, 328, 64, 9, CD, BD, 1.2) + T(180, 158, 'Biểu đồ thời gian sẽ hiện tại đây', 's tc', 9.5);
    } else if (seq) {
      cups = cup(56, 74, .9, .35, 0, 0) + C(56, 88, 4.8, E) + T(56, 91, '1', 'm tc', 7.4, '#FFF') +
        [122, 188, 254].map(function (ex) { return R(ex - 16, 74, 32, 17, 4, ES, E, 1.2, D2) + T(ex, 85.5, 'trống', 's tc', 8, E); }).join('');
      gantt = R(16, 120, 328, 68, 9, CD, E, 1.3) + T(26, 134, 'Lịch tuần tự (12 phút · 3 trạm rảnh mỗi bước)', 't', 8.8, E) +
        R(26, 141, 96, 12, 4, ES, E, 1.2) + T(74, 150, 'Ly 1 (0–4p)', 'm tc', 8, E) +
        R(126, 155, 96, 12, 4, ES, E, 1.2) + T(174, 164, 'Ly 2 (4–8p)', 'm tc', 8, E) +
        R(226, 169, 96, 12, 4, ES, E, 1.2) + T(274, 178, 'Ly 3 (8–12p)', 'm tc', 8, E);
    } else {
      cups = P('M70 67 Q89 58 108 67 M136 67 Q155 58 174 67 M202 67 Q221 58 240 67', G, 1.6) +
        cup(56, 74, .9, .25, 0, 0) + C(56, 88, 4.8, B) + T(56, 91, '3', 'm tc', 7.4, '#FFF') +
        cup(122, 74, .9, .7, 0, 0) + C(122, 88, 4.8, AM) + T(122, 91, '2', 'm tc', 7.4, '#111') +
        cup(188, 74, .9, .85, 1, 0) + C(188, 88, 4.8, G) + T(188, 91, '1', 'm tc', 7.4, GI) + cup(254, 74, .9, .9, 1, 1);
      gantt = R(16, 120, 328, 68, 9, CD, G, 1.4) + T(26, 134, 'Lịch Pipelining (6 phút · gối đầu song song)', 't', 8.8, G) +
        R(26, 141, 112, 12, 4, GS, G, 1.2) + T(82, 150, 'Ly 1 (0–4p)', 'm tc', 8, G) +
        R(54, 155, 112, 12, 4, GS, G, 1.2) + T(110, 164, 'Ly 2 (1–5p)', 'm tc', 8, G) +
        R(82, 169, 112, 12, 4, GS, G, 1.2) + T(138, 178, 'Ly 3 (2–6p)', 'm tc', 8, G) + L(198, 138, 198, 184, G, 1.6, D3) + T(268, 164, 'Xong sớm ×2', 't tc', 10, G);
    }
    var timer = RS(290, 56, 56, 52, 10, '.24') + R(290, 56, 56, 52, 10, st.ran ? soft : CD, st.ran ? col : BD, 1.6) +
      C(318, 68, 6, BG, st.ran ? col : MU, 1.3) + P('M318 68 V64.5 M318 68 L321 69.5', st.ran ? col : MU, 1.3) +
      T(318, 88, !st.ran ? '0 phút' : (seq ? '12 phút' : '6 phút'), 'm tc', 10.5, st.ran ? col : K) +
      T(318, 101, !st.ran ? 'Sẵn sàng' : (seq ? 'Chậm · rảnh' : 'Nhanh ×2'), 's tc', 8, st.ran ? col : MU);
    return svg('pf', 'Mô hình pha 3 ly cà phê so sánh Tuần tự 12 phút và Pipelining 6 phút', icons + belt + cups + timer + gantt, 198);
  }
  function render() {
    var fb = !st.ran ? ['is-info', st.mode === 'seq' ? 'Đang chọn Tuần tự. Bấm "Pha 3 ly" để đo thời gian làm từng ly một.' : 'Đã bật Pipelining. Bấm "Pha 3 ly" để xem 3 ly chạy gối đầu song song.']
      : (st.mode === 'seq' ? ['is-err', 'Tuần tự mất 12 phút vì mỗi lúc chỉ 1 trạm chạy, 3 trạm còn lại bỏ trống.'] : ['is-ok', 'Bật Pipelining rút còn 6 phút: cả 4 công đoạn cùng chạy gối đầu mỗi nhịp.']);
    container.innerHTML = shell('pipeline-fix', buildSvg(),
      grp('Chọn cách chạy dây chuyền', 'Chọn cách chạy', pills([['seq', 'Tuần tự (Từng ly)', 'is-danger'], ['pipe', 'Sửa: Bật Pipelining', 'is-good']], 'md', st.mode)) +
      '<button type="button" class="im-btn is-primary" data-run="1">▶ Pha 3 ly</button>', fb,
      step(st.s1, '1.', 'Chạy "Pha 3 ly" ở chế độ Tuần tự để thấy mất 12 phút.') + step(st.s2, '2.', 'Đổi sang Bật Pipelining rồi bấm "Pha 3 ly" để rút còn 6 phút.'));
    if (st.s1 && st.s2 && !st.done) { st.done = true; if (ctx && typeof ctx.onSolved === 'function') ctx.onSolved(); }
  }
  container.onclick = function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-md],[data-run]') : null;
    if (!el || !container.contains(el)) return;
    if (el.hasAttribute('data-md')) { st.mode = el.getAttribute('data-md'); st.ran = false; }
    if (el.hasAttribute('data-run')) { st.ran = true; if (st.mode === 'seq') st.s1 = true; else st.s2 = true; }
    render();
  };
  render();
};

IM['clock-core-sim'] = function (container, ctx) {
  if (!container) return;
  var si = !!(ctx && ctx.solved), st = { ghz: si ? 3 : 1, cr: si ? 4 : 1, chG: si, chC: si, done: si };
  function buildSvg() {
    var fast = st.ghz === 3, quad = st.cr === 4, rate = st.ghz * st.cr;
    var heat = fast && quad ? 84 : (fast ? 68 : (quad ? 56 : 38)), hCol = heat >= 80 ? E : (heat >= 65 ? AM : (heat >= 50 ? G : B)), hF = Math.round(((heat - 20) / 80) * 76);
    var met = '<g transform="translate(56,108)">' + P('M-24 44 L-10 -58 Q0 -64 10 -58 L24 44 Z', K, 1.8, CD) + P('M-11 32 L-6 -46 H6 L11 32 Z', BD, 1.2, BG) +
      R(-28, 40, 56, 8, 3, CD, K, 1.6) + L(0, 30, fast ? 24 : 12, -46, G, 2.8) + C(0, 30, 3.6, K) +
      PG(fast ? '11,-27 22,-23 19,-13 8,-17' : '3,-27 14,-25 13,-15 2,-17', G, K, 1.3) + (fast ? P('M14 -54 Q22 -56 29 -51 M31 -42 Q34 -35 32 -28', AM, 1.6) : '') + '</g>';
    var wave = fast ? P('M84 96 h7 v-14 h8 v14 h8 v-14 h8 v14 h8 v-14 h7', G, 2) : P('M84 96 h12 v-12 h15 v12 h15 v-12 h4', B, 2);
    var core = function (x, y, on, nm, c) { return R(x, y, 30, 30, 5, on ? (c === G ? GS : BS) : BG, on ? c : BD, on ? 1.6 : 1.1) + (on ? C(x + 23, y + 6.5, 2, c) : '') + T(x + 15, y + 19, on ? nm : '–', 'm tc', 9.5, on ? c : MU); };
    var chip = pins(136, 62, 82, 82, 5, 5) + PG('145,64.5 220.5,64.5 220.5,146.5 138.5,146.5 138.5,71', SH, '', 0, ' opacity=".25"') +
      PG('143,62 218,62 218,144 136,144 136,69', CD, K, 1.8) + PG('140,69 144,65 144,69', AM) +
      core(144, 70, 1, 'C1', G) + core(180, 70, quad, 'C2', B) + core(144, 106, quad, 'C3', B) + core(180, 106, quad, 'C4', G);
    var fanAct = heat >= 56;
    var fan = '<g transform="translate(310,102)">' + RS(-24, -24, 48, 48, 9, '.22') + R(-24, -24, 48, 48, 9, CD, fanAct ? G : K, 1.6) + C(0, 0, 17.5, BG, BD, 1.3) +
      '<g' + (fast ? ' transform="rotate(28)"' : '') + '>' +
      P('M0 -3.5 C4 -13 13 -13 12 -4.5 C8 -1.5 4.5 -1 0 -3.5 Z', K, .9, fanAct ? G : MU, ' opacity=".82"') +
      P('M3.5 0 C13 4 13 13 4.5 12 C1.5 8 1 4.5 3.5 0 Z', K, .9, fanAct ? G : MU, ' opacity=".82"') +
      P('M0 3.5 C-4 13 -13 13 -12 4.5 C-8 1.5 -4.5 1 0 3.5 Z', K, .9, fanAct ? G : MU, ' opacity=".82"') +
      P('M-3.5 0 C-13 -4 -13 -13 -4.5 -12 C-1.5 -8 -1 -4.5 -3.5 0 Z', K, .9, fanAct ? G : MU, ' opacity=".82"') + '</g>' +
      C(0, 0, 4.5, CD, K, 1.3) + C(0, 0, 1.8, fanAct ? G : MU) + (fanAct ? P('M-10 -31 Q0 -35 10 -31 M-7 -37 Q1 -40 9 -37', B, 1.5) : '') + '</g>';
    return svg('cc', 'Mô hình xung nhịp GHz, CPU đa nhân và nhiệt độ tản nhiệt',
      RS(96, 12, 164, 30, 10, '.22') + R(96, 12, 164, 30, 10, GS, G, 1.5) + T(178, 31, rate + ' tỷ phép tính / giây', 'm tc', 11.5, G) +
      met + wave + chip + R(242, 58, 16, 86, 8, BG, BD, 1.3) + R(245, 141 - hF, 10, hF, 5, hCol) + C(250, 144, 8, hCol, K, 1.4) +
      T(250, 50, heat + '°C', 'm tc', 9.2, hCol) + T(250, 166, 'Nhiệt', 's tc', 8.2) + fan +
      T(56, 174, st.ghz + ' GHz', 'm tc', 10, fast ? G : B) + T(56, 187, 'Xung nhịp', 's tc', 8.5) +
      T(177, 174, st.cr + ' nhân chạy', 't tc', 10, quad ? G : K) + T(177, 187, quad ? 'Xử lý song song' : 'Chạy tuần tự', 's tc', 8.5) +
      T(310, 142, fanAct ? 'Quạt chạy mạnh' : 'Quạt chạy êm', 's tc', 8.2, fanAct ? G : MU), 198);
  }
  function render() {
    var fb = st.ghz === 3 && st.cr === 4 ? ['is-ok', '3 GHz × 4 nhân chạy song song đạt 12 tỷ phép/s nhưng tỏa nhiệt mạnh (84°C) — cần quạt tản nhiệt.']
      : (st.ghz === 3 ? ['is-info', 'Tăng lên 3 GHz giúp 1 nhân chạy nhanh gấp 3 lần và ấm hơn. Thử bật thêm 4 nhân.']
        : (st.cr === 4 ? ['is-info', '4 nhân chia việc song song tăng tốc gấp 4 lần mà máy vẫn mát. Thử tăng lên 3 GHz.'] : ['is-info', 'Mức cơ bản 1 GHz × 1 nhân: mát máy nhưng chậm. Hãy thử đổi cả xung nhịp và số nhân.']));
    container.innerHTML = shell('clock-core-sim', buildSvg(),
      grp('Xung nhịp (System Clock)', 'Chọn xung nhịp', pills([[1, '1 GHz (Chậm)'], [3, '3 GHz (Nhanh)', 'is-good']], 'gh', st.ghz)) +
      grp('Số nhân (CPU Cores)', 'Chọn số nhân', pills([[1, '1 nhân'], [4, '4 nhân (Đa nhân)', 'is-good']], 'cr', st.cr)),
      fb, step(st.chG, '1.', 'Thử đổi xung nhịp giữa 1 GHz và 3 GHz.') + step(st.chC, '2.', 'Thử đổi số nhân giữa 1 nhân và 4 nhân để xem tốc độ và nhiệt độ.'));
    if (st.chG && st.chC && !st.done) { st.done = true; if (ctx && typeof ctx.onSolved === 'function') ctx.onSolved(); }
  }
  container.onclick = function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-gh],[data-cr]') : null;
    if (!el || !container.contains(el)) return;
    if (el.hasAttribute('data-gh')) { st.ghz = parseInt(el.getAttribute('data-gh'), 10); st.chG = true; }
    if (el.hasAttribute('data-cr')) { st.cr = parseInt(el.getAttribute('data-cr'), 10); st.chC = true; }
    render();
  };
  render();
};
})();
