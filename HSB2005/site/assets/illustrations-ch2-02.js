/* Tổng quan CNTT (HSB2005) — Minh họa Bài 2: Bộ não CPU */
(function () {
  'use strict';
  var M = window.HSB_ILLU_ITEMS = window.HSB_ILLU_ITEMS || {};
  var K = 'var(--illu-ink,#F2F2F2)', MU = 'var(--illu-muted,#A3A8AE)',
      G = 'var(--accent,#5CB85C)', GS = 'var(--accent-soft,#1A2B1D)', GI = 'var(--accent-ink,#0D1A0F)',
      E = 'var(--error,#E57373)', ES = 'var(--error-soft,#2E1B1D)',
      B = 'var(--blue,#60A5FA)', BS = 'var(--blue-soft,#142238)',
      BG = 'var(--illu-bg,#191A1D)', CD = 'var(--illu-card,#24272B)', BD = 'var(--border,#34383F)',
      AM = '#F59E0B', CF = '#A1622B', SH = '#0B0D10';

  function R(x, y, w, h, rx, fl, st, sw, ex) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fl || 'none') + '"' +
      (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.6) + '"' : '') + (ex || '') + '/>';
  }
  function P(d, st, sw, fl, ex) {
    return '<path d="' + d + '" fill="' + (fl || 'none') + '"' +
      (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.8) + '"' : '') + (ex || '') + '/>';
  }
  function L(x1, y1, x2, y2, st, sw, ex) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (st || K) + '" stroke-width="' + (sw || 1.6) + '"' + (ex || '') + '/>';
  }
  function C(x, y, r, fl, st, sw, ex) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fl || 'none') + '"' +
      (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.6) + '"' : '') + (ex || '') + '/>';
  }
  function T(x, y, s, cls, sz, col, ex) {
    return '<text class="' + (cls || 't') + '" x="' + x + '" y="' + y + '"' +
      (sz ? ' font-size="' + sz + '"' : '') + (col ? ' fill="' + col + '"' : '') + (ex || '') + '>' + s + '</text>';
  }
  function svg(id, lbl, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 196" role="img" aria-label="' + lbl + '">' +
      '<defs><pattern id="d-' + id + '" width="16" height="16" patternUnits="userSpaceOnUse">' +
      '<circle cx="2" cy="2" r=".9" fill="' + MU + '" opacity=".22"/></pattern></defs>' +
      '<style>path,line,rect,polygon{stroke-linecap:round;stroke-linejoin:round}' +
      '.t{font:700 10.5px system-ui,-apple-system,sans-serif;fill:' + K + '}' +
      '.s{font:600 9px system-ui,-apple-system,sans-serif;fill:' + MU + '}' +
      '.m{font:700 10.5px ui-monospace,Menlo,Consolas,monospace;fill:' + K + '}' +
      '.tc{text-anchor:middle}</style>' +
      R(0, 0, 360, 196, 10, 'url(#d-' + id + ')') + body + '</svg>';
  }
  function pins(x, y, w, h, n, l) {
    var o = '', i, dx = w / (n + 1), dy = h / (n + 1); l = l || 6;
    for (i = 1; i <= n; i++) {
      var px = (x + dx * i).toFixed(1), py = (y + dy * i).toFixed(1);
      o += L(px, y - l, px, y, MU, 2) + L(px, y + h, px, y + h + l, MU, 2) + L(x - l, py, x, py, MU, 2) + L(x + w, py, x + w + l, py, MU, 2);
    }
    return o;
  }
  function cup(x, y, sc, lv, ice, lid) {
    var ly = 18 - 11 * lv, dx = (ly / 22) * 1.4;
    var o = '<g transform="translate(' + x + ',' + y + ') scale(' + (sc || 1) + ')">' +
      P('M-8 0 H8 L6 20 Q6 22 4 22 H-4 Q-6 22 -6 20 Z', K, 1.6, BG);
    if (lv > 0) o += P('M' + (-7.2 + dx).toFixed(1) + ' ' + ly.toFixed(1) + ' H' + (7.2 - dx).toFixed(1) + ' L5.6 20 Q5.6 21.2 4 21.2 H-4 Q-5.6 21.2 -5.6 20 Z', '', 0, CF, ' opacity=".88"');
    if (ice) o += R(-4.5, 7, 4.2, 4.2, 1, B, K, .9, ' opacity=".65" transform="rotate(-12 -2 9)"') + R(.5, 9, 4, 4, 1, B, K, .9, ' opacity=".65" transform="rotate(14 2 11)"');
    if (lid) o += P('M-9.5 0 Q-9.5 -4.5 0 -4.5 Q9.5 -4.5 9.5 0 Z', K, 1.5, CD) + L(-10, 0, 10, 0, K, 1.7) + P('M2 -2 L5 -12 L8.5 -13', G, 2);
    return o + '</g>';
  }

  /* 1. Minh holding serrated receipt + 2 iced coffees -> pulse -> CPU chip + 1 ns stopwatch */
  M['minh-order-calc'] = function () {
    var rp = 'M104 20 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 l5-4 l5 4 V92 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 l-5 4 l-5-4 Z';
    var minh = '<g transform="translate(50,62)">' +
      P('M-4 22 H4 L10 46 L12 78 H-12 L-10 46 Z', K, 1.8, CD) +
      P('M-6 23 L0 31 L6 23', K, 1.6) +
      P('M-9 29 H9 L13 78 H-13 Z', K, 1.6, G) + P('M-6 29 C-6 21 6 21 6 29', G, 2) +
      R(-6, 49, 12, 9, 2, GS, K, 1.2) + L(-11, 45, 11, 45, K, 1.2, ' opacity=".5"') +
      P('M-10 34 Q-22 46 -18 64 L-10 75', K, 2.4) + C(-10, 76, 2.6, BG, K, 1.6) +
      P('M10 34 Q26 42 40 22 L51 12', K, 2.4) + C(52, 11, 2.8, BG, K, 1.6) +
      C(0, 4, 15, BG, K, 2.2) + P('M-7 -3 Q-4 -5.5 -1.5 -3.5 M2.5 -3.5 Q5 -5.5 8 -3', K, 1.4) +
      C(-4, 2, 1.8, K) + C(5.2, 2, 1.8, K) + C(-3.4, 1.4, .6, BG) + C(5.8, 1.4, .6, BG) +
      P('M-3.5 9.5 Q1 13.5 6 9', K, 1.7) +
      P('M-15 -3 C-16 -19 16 -19 15 -3 Z', K, 1.8, G) +
      P('M-7 -15 C-6 -9 -6 -6 -6 -4 M0 -16 V-4 M7 -15 C6 -9 6 -6 6 -4', GS, 1.2, '', ' opacity=".7"') +
      R(-16, -6, 32, 6, 3, G, K, 1.6) + C(0, -18, 3.6, G, K, 1.5) + '</g>';

    return svg('oc', 'Minh cầm tờ hóa đơn răng cưa 2 nhân 35k cùng 2 ly cà phê đá, xung tín hiệu chạy vào chip CPU xử lý trong 1 nano giây',
      R(14, 143, 174, 12, 4, SH, '', 0, ' opacity=".24"') + R(12, 140, 174, 12, 4, CD, K, 1.8) + L(22, 146, 176, 146, MU, 1, ' opacity=".45"') +
      minh + cup(122, 118, .96, .85, 1, 1) + cup(154, 118, .96, .85, 1, 1) +
      P(rp, '', 0, SH, ' transform="translate(3,3)" opacity=".28"') + P(rp, K, 1.8, CD) +
      T(144, 34, 'HÓA ĐƠN QUÁN', 's tc', 8.3) + L(114, 39, 174, 39, MU, 1, ' stroke-dasharray="2 2"') +
      T(144, 60, '2 × 35k = ?', 'm tc', 13.5, G) + L(114, 69, 174, 69, MU, 1, ' stroke-dasharray="2 2"') +
      T(144, 83, '2 ly cà phê đá', 's tc', 8.8) +
      P('M188 66 h8 l5-13 l6 26 l6-13 h14 M222 60 l7 6 l-7 6', G, 2.5) +
      C(195, 66, 2.2, G) + C(213, 52, 1.8, AM) + T(210, 92, 'xung điện', 'm tc', 8.5, G) +
      pins(252, 34, 78, 78, 6, 7) +
      '<polygon points="262,37 333,37 333,115 255,115 255,44" fill="' + SH + '" opacity=".3"/>' +
      '<polygon points="259,34 330,34 330,112 252,112 252,41" fill="' + CD + '" stroke="' + K + '" stroke-width="2"/>' +
      '<polygon points="256,41 261,36 261,41" fill="' + AM + '"/>' +
      R(266, 48, 50, 50, 6, GS, G, 2) + P('M273 56 h8 v6 M309 56 h-8 v6 M273 90 h8 v-6 M309 90 h-8 v-6', G, 1.3, '', ' opacity=".7"') +
      T(291, 78, 'CPU', 'm tc', 15, G) +
      '<g transform="translate(256,144)">' +
      R(3, 3, 90, 32, 16, SH, '', 0, ' opacity=".25"') + R(0, 0, 90, 32, 16, GS, G, 1.7) +
      C(18, 17, 9.5, BG, G, 1.6) + L(15, 5.5, 21, 5.5, G, 2) + L(25, 9, 27.5, 7, G, 1.6) +
      P('M18 17 V11.5 M18 17 L23 19', AM, 1.7) + C(18, 17, 1.4, K) +
      T(58, 15, '1 ns', 'm tc', 11.5, G) + T(58, 26, '1 phần tỷ s', 's tc', 8) + '</g>' +
      T(52, 172, 'Minh · Cà Phê Sách', 't tc', 10.2) + T(52, 185, 'Nhập đơn hàng', 's tc') +
      T(196, 185, '4 bước xử lý siêu tốc', 's tc'));
  };

  /* 2. Cutaway CPU Kitchen: Chef Control Unit + Chef ALU tossing math symbols + Pinned Registers sticky note */
  M['cpu-kitchen'] = function () {
    var cu = '<g transform="translate(86,66)">' +
      P('M0 16 V44 L-9 60 M0 44 L9 60', K, 2.4) + P('M-9 21 H9 L12 48 H-12 Z', K, 1.5, B) +
      L(0, 21, 0, 48, BG, 1.1, ' opacity=".5"') + C(-3.5, 28, 1.1, BG) + C(-3.5, 35, 1.1, BG) +
      P('M-9 27 L-21 36 L-27 29', K, 2.2) +
      '<g transform="translate(-40,12) rotate(-8)">' +
      R(2, 2, 18, 23, 2.5, SH, '', 0, ' opacity=".26"') + R(0, 0, 18, 23, 2.5, CD, K, 1.4) +
      R(5, -2.5, 8, 4, 1.2, B, K, 1) + L(3.5, 7, 14.5, 7, B, 1.4) + L(3.5, 12, 13, 12, K, 1.2) + L(3.5, 17, 11, 17, MU, 1.2) + '</g>' +
      P('M9 26 L26 22 L38 19', K, 2.3) + C(39, 19, 2.2, B) +
      C(0, 4, 12.5, BG, K, 2) + P('M-6 -2 L-1 -.5 M2 -.5 L7 -2', K, 1.3) +
      C(-3.5, 3, 1.5, K) + C(4.5, 3, 1.5, K) + P('M-2 9 Q2 11 5.5 8.5', K, 1.5) +
      P('M-11 -6 C-17 -14 -11 -24 -4 -21 C-2 -27 6 -27 8 -21 C15 -23 18 -13 11 -6 Z', K, 1.6, G) +
      R(-11.5, -9, 23, 5.5, 2, GS, K, 1.4) + L(-4, -19, -3, -11, GS, 1.2) + L(4, -19, 3, -11, GS, 1.2) + '</g>';

    var alu = '<g transform="translate(248,66)">' +
      P('M0 16 V44 L-9 60 M0 44 L9 60', K, 2.4) + P('M-9 21 H9 L12 48 H-12 Z', K, 1.5, G) +
      P('M-9 27 L-20 35 L-26 24', K, 2.2) + P('M9 27 L24 31 L34 29', K, 2.3) +
      L(32, 28, 42, 26, K, 3) + P('M39 24 H69 Q67 36 54 36 Q41 36 39 24 Z', K, 1.8, CD) +
      '<ellipse cx="54" cy="24" rx="15" ry="3.2" fill="' + GS + '" stroke="' + G + '" stroke-width="1.3"/>' +
      T(42, 13, '+', 'm tc', 12, G) + T(55, 4, '×', 'm tc', 12.5, AM) + T(67, 14, '÷', 'm tc', 12, B) +
      T(48, -11, '−', 'm tc', 11) + T(64, -8, '&gt; =', 'm tc', 10.5, G) + C(36, 2, 1.4, AM) + C(72, 1, 1.4, G) +
      C(0, 4, 12.5, BG, K, 2) + C(-4, 3.5, 1.5, K) + C(4, 3.5, 1.5, K) + P('M-4 9 Q0 12.5 4.5 9', K, 1.6) +
      P('M-12.5 -2 Q0 -5 12.5 -2 L12 3 Q0 0 -12 3 Z', K, 1.4, G) +
      P('M-12 0 Q-20 -4 -24 2 M-12 2 Q-19 5 -23 9', G, 2.2) + '</g>';

    return svg('ck', 'Gian bếp cắt cảnh trong chip CPU gồm Bếp trưởng Control Unit cầm bảng lệnh, Đầu bếp ALU tung các phép toán và giấy nhớ Registers ghi số 70',
      pins(20, 20, 320, 160, 7, 7) +
      '<polygon points="33,23 343,23 343,183 23,183 23,33" fill="' + SH + '" opacity=".28"/>' +
      '<polygon points="30,20 340,20 340,180 20,180 20,30" fill="' + CD + '" stroke="' + K + '" stroke-width="2"/>' +
      R(28, 28, 304, 144, 10, BG, BD, 1.4) +
      R(108, 11, 144, 19, 9.5, GS, G, 1.5) + T(180, 24, 'GIAN BẾP TRONG CPU', 'm tc', 9.5, G) +
      C(88, 84, 40, BS, '', 0, ' opacity=".72"') + C(268, 84, 42, GS, '', 0, ' opacity=".72"') +
      L(36, 126, 324, 126, BD, 1.6) + cu +
      P('M132 82 Q168 68 206 78', B, 2.2, '', ' stroke-dasharray="4 3"') + P('M201 73 L208 79 L200 83', B, 2.2) +
      R(136, 45, 76, 20, 10, BS, B, 1.4) + T(174, 59, 'Lệnh: 2×35', 'm tc', 9.5, B) + alu +
      '<g transform="translate(138,131) rotate(-1.5)">' +
      P('M3 3 H83 V31 L73 41 H3 Z', '', 0, SH, ' opacity=".28"') +
      P('M0 0 H80 V28 L70 38 H0 Z', AM, 1.8, CD) + P('M70 38 V28 H80 Z', AM, 1.2, AM, ' opacity=".45"') +
      C(40, 1, 4.2, E, K, 1.3) + C(38.8, -.2, 1.2, '#FFF', '', 0, ' opacity=".7"') +
      T(40, 15, 'Registers', 's tc', 8.2) + T(39, 32, '70', 'm tc', 16, AM) + '</g>' +
      P('M276 110 Q268 148 224 150', AM, 1.8, '', ' stroke-dasharray="3 3"') + P('M229 146 L222 150 L229 154', AM, 1.8) +
      T(82, 146, 'Control Unit', 't tc', 10.5, B) + T(82, 159, 'Bếp trưởng điều phối', 's tc', 8.6) +
      T(282, 146, 'ALU', 't tc', 10.5, G) + T(282, 159, 'Đầu bếp tính toán', 's tc', 8.6));
  };

  /* 3. Pipeline Coffee: 4 real station icons; Top sequential (12m) vs Bottom 3 staggered cups on belt (6m) */
  M['pipeline-coffee'] = function () {
    function belt(y, col, soft, act) {
      var o = R(20, y + 3, 268, 12, 6, SH, '', 0, ' opacity=".25"') + R(18, y, 268, 12, 6, soft, col, 1.7);
      for (var rx = 32; rx <= 274; rx += 40) o += C(rx, y + 6, 3, BG, col, 1.3);
      if (act) o += P('M86 ' + (y + 3) + ' l4 3 l-4 3 M166 ' + (y + 3) + ' l4 3 l-4 3 M246 ' + (y + 3) + ' l4 3 l-4 3', col, 1.5);
      return o;
    }
    var st =
      '<g transform="translate(60,21)">' + P('M-9 -11 H9 L5 -3 H-5 Z', K, 1.4, CD) +
      '<ellipse cx="-2" cy="-12" rx="2.2" ry="1.4" fill="' + CF + '"/><ellipse cx="3" cy="-12.5" rx="2" ry="1.3" fill="' + CF + '"/>' +
      R(-7, -3, 14, 12, 2.5, CD, K, 1.4) + P('M7 1 H12 V-4', K, 1.5) + C(12, -5, 1.6, G) + T(0, 20, '1. Xay hạt', 's tc', 8.4) + '</g>' +
      '<g transform="translate(128,21)">' + R(-7, -9, 14, 12, 1.5, CD, K, 1.4) + L(-10, 3, 10, 3, K, 1.8) + L(-9, -9, 9, -9, K, 1.6) +
      C(0, -11.5, 1.8, K) + P('M0 5 Q2 8.5 0 10 Q-2 8.5 0 5 Z', '', 0, CF) + T(0, 20, '2. Phin pha', 's tc', 8.4) + '</g>' +
      '<g transform="translate(196,21)">' + R(-9, -9, 10, 10, 2, BS, B, 1.5, ' transform="rotate(-10 -4 -4)"') +
      R(1, -3, 9.5, 9.5, 2, BS, B, 1.5, ' transform="rotate(12 5 2)"') + T(0, 20, '3. Thêm đá', 's tc', 8.4) + '</g>' +
      '<g transform="translate(264,21)">' + cup(0, -10, .72, .9, 1, 1) + P('M11 -8 L13 -11 M13 -3 L16 -4', AM, 1.4) + T(0, 20, '4. Giao ly', 's tc', 8.4) + '</g>' +
      P('M90 18 l4 3 l-4 3 M158 18 l4 3 l-4 3 M226 18 l4 3 l-4 3', MU, 1.4, '', ' opacity=".7"');

    var empty = [128, 196, 264].map(function (ex) {
      return R(ex - 11, 67, 22, 16, 4, 'none', E, 1.2, ' stroke-dasharray="3 2" opacity=".55"') + T(ex, 78, 'trống', 's tc', 7.8, E);
    }).join('');

    return svg('pc', 'So sánh dây chuyền pha cà phê tuần tự 12 phút có các trạm rảnh và Pipelining chạy 3 ly gối đầu song song chỉ 6 phút',
      st +
      T(18, 57, 'Tuần tự: làm xong ly này mới làm ly kế', 't', 10, E) + belt(86, E, ES, 0) +
      cup(60, 64, .92, .35, 0, 0) + C(60, 79, 5, E) + T(60, 82, '1', 'm tc', 7.5, '#FFF') + empty +
      R(297, 65, 54, 34, 9, SH, '', 0, ' opacity=".25"') + R(294, 62, 54, 34, 9, ES, E, 1.7) +
      T(321, 77, '12 phút', 'm tc', 11, E) + T(321, 89, 'Chờ lâu', 's tc', 8.2) +
      T(18, 117, 'Pipelining: 3 ly gối đầu song song', 't', 10, G) + belt(160, G, GS, 1) +
      P('M73 130 Q94 121 115 130 M141 130 Q162 121 183 130 M209 130 Q229 121 248 130', G, 1.7) +
      P('M111 126 l5 4 l-6 2 M179 126 l5 4 l-6 2 M244 126 l5 4 l-6 2', G, 1.6) +
      cup(60, 138, .92, .25, 0, 0) + C(60, 153, 5, B) + T(60, 156, '3', 'm tc', 7.5, '#FFF') +
      cup(128, 138, .92, .72, 0, 0) + C(128, 153, 5, AM) + T(128, 156, '2', 'm tc', 7.5, '#111') +
      cup(196, 138, .92, .85, 1, 0) + C(196, 153, 5, G) + T(196, 156, '1', 'm tc', 7.5, GI) +
      cup(264, 138, .92, .9, 1, 1) + P('M277 134 l4-3 M279 140 h5', G, 1.6) +
      R(297, 136, 54, 36, 9, SH, '', 0, ' opacity=".25"') + R(294, 133, 54, 36, 9, GS, G, 1.8) +
      T(321, 149, '6 phút', 'm tc', 11.5, G) + T(321, 162, '✓ Nhanh ×2', 's tc', 8.2, G) +
      T(180, 189, '4 công đoạn cùng chạy mỗi nhịp → không trạm nào bị rảnh', 's tc', 8.8));
  };

  /* 4. Real Metronome (3 GHz pulse) -> Quad-Core CPU Chip + Side Cooling Fan */
  M['clock-metronome'] = function () {
    function core(x, y, col, soft, nm) {
      return R(x, y, 32, 32, 5, soft, col, 1.6) +
        P('M' + (x + 5) + ' ' + (y + 6) + ' h6 M' + (x + 21) + ' ' + (y + 26) + ' h6', col, 1.2, '', ' opacity=".7"') +
        C(x + 25, y + 7, 2, col) + T(x + 16, y + 20, nm, 'm tc', 9.5, col);
    }
    var met = '<g transform="translate(60,104)">' +
      P('M-28 50 L-11 -66 Q0 -73 11 -66 L28 50 Z', '', 0, SH, ' transform="translate(4,4)" opacity=".28"') +
      P('M-28 48 L-11 -68 Q0 -75 11 -68 L28 48 Z', K, 2, CD) +
      P('M-14 34 L-7 -55 H7 L14 34 Z', BD, 1.4, BG) + L(0, -48, 0, 28, MU, 1.2, ' opacity=".6"') +
      P('M-4 -38 H4 M-5 -24 H5 M-6 -10 H6 M-6 4 H6 M-7 18 H7', MU, 1.2, '', ' opacity=".7"') +
      R(-32, 44, 64, 10, 3.5, CD, K, 1.8) + R(-24, 54, 9, 4, 1.5, K) + R(15, 54, 9, 4, 1.5, K) +
      L(0, 34, 28, -54, G, 3) + C(0, 34, 4, K) +
      '<polygon points="13,-31 26,-27 23,-15 10,-19" fill="' + G + '" stroke="' + K + '" stroke-width="1.5"/>' +
      P('M15 -61 Q23 -63 30 -59 M35 -50 Q39 -43 37 -35', AM, 1.8) +
      P('M-18 -54 Q-12 -60 -5 -60', MU, 1.5, '', ' stroke-dasharray="2.5 2.5"') + '</g>';

    var fan = '<g transform="translate(322,102)">' +
      R(-23, -23, 52, 52, 10, SH, '', 0, ' opacity=".26"') + R(-26, -26, 52, 52, 10, CD, K, 1.8) +
      C(-19, -19, 2, MU) + C(19, -19, 2, MU) + C(-19, 19, 2, MU) + C(19, 19, 2, MU) + C(0, 0, 19, BG, BD, 1.5) +
      P('M0 -4 C4 -14 14 -14 13 -5 C9 -2 5 -1 0 -4 Z', K, 1, B, ' opacity=".82"') +
      P('M4 0 C14 4 14 14 5 13 C2 9 1 5 4 0 Z', K, 1, B, ' opacity=".82"') +
      P('M0 4 C-4 14 -14 14 -13 5 C-9 2 -5 1 0 4 Z', K, 1, B, ' opacity=".82"') +
      P('M-4 0 C-14 -4 -14 -14 -5 -13 C-2 -9 -1 -5 -4 0 Z', K, 1, B, ' opacity=".82"') +
      C(0, 0, 5, CD, K, 1.5) + C(0, 0, 1.8, G) +
      P('M-10 -33 Q0 -37 10 -33 M-6 -39 Q2 -42 10 -39', B, 1.6) + '</g>';

    return svg('cm', 'Máy đánh nhịp Metronome phát xung 3 GHz 3 tỷ nhịp mỗi giây vào chip CPU 4 nhân chạy song song kèm quạt tản nhiệt',
      met +
      P('M101 62 Q110 74 101 86 M109 54 Q121 74 109 94', G, 1.8, '', ' opacity=".75"') +
      P('M108 108 h10 v-18 h12 v18 h12 v-18 h12 v18 h12 v-18 h13 M174 85 l7 5 l-7 5', G, 2.3) +
      R(115, 17, 112, 31, 10, SH, '', 0, ' opacity=".24"') + R(112, 14, 112, 31, 10, GS, G, 1.6) +
      T(168, 28, '3 GHz', 'm tc', 11.5, G) + T(168, 40, '3 tỷ nhịp / giây', 's tc', 8.5) +
      pins(192, 59, 86, 86, 6, 6) +
      '<polygon points="203,62 281,62 281,148 195,148 195,70" fill="' + SH + '" opacity=".3"/>' +
      '<polygon points="200,59 278,59 278,145 192,145 192,67" fill="' + CD + '" stroke="' + K + '" stroke-width="2"/>' +
      '<polygon points="196,67 201,62 201,67" fill="' + AM + '"/>' +
      core(200, 67, G, GS, 'C1') + core(238, 67, B, BS, 'C2') +
      core(200, 105, B, BS, 'C3') + core(238, 105, G, GS, 'C4') + C(235, 102, 3, AM) + fan +
      T(60, 177, 'System Clock', 't tc') + T(60, 190, 'Máy đánh nhịp', 's tc') +
      T(235, 177, 'CPU 4 nhân (Quad-core)', 't tc', 10.5, G) + T(235, 190, '4 lõi chạy song song', 's tc') +
      T(322, 143, 'Quạt tản nhiệt', 's tc', 8.5));
  };
})();
