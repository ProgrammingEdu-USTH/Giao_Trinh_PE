/* Tổng quan CNTT (HSB2005) — Minh họa & Mô hình Bài 3: Ngôn ngữ 0 và 1 */
(function () {
  'use strict';
  var M = window.HSB_ILLU_ITEMS = window.HSB_ILLU_ITEMS || {};
  var IM = window.HSB_MODELS = window.HSB_MODELS || {};
  var K = 'var(--illu-ink,#F2F2F2)', MU = 'var(--illu-muted,#A3A8AE)',
      G = 'var(--accent,#5CB85C)', GS = 'var(--accent-soft,#1A2B1D)', GI = 'var(--accent-ink,#0D1A0F)',
      E = 'var(--error,#E57373)', ES = 'var(--error-soft,#2E1B1D)',
      B = 'var(--blue,#60A5FA)', BS = 'var(--blue-soft,#142238)',
      BG = 'var(--illu-bg,#191A1D)', CD = 'var(--illu-card,#24272B)', BD = 'var(--border,#34383F)',
      AM = '#F59E0B', YL = '#FBBF24', CF = '#A1622B', SH = '#0B0D10',
      D2 = ' stroke-dasharray="2 2"', D3 = ' stroke-dasharray="3 3"';

  function R(x, y, w, h, rx, fl, st, sw, ex) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fl || 'none') + '"' +
      (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.6) + '"' : '') + (ex || '') + '/>';
  }
  function RS(x, y, w, h, rx, op) { return R(x + 3, y + 3, w, h, rx, SH, '', 0, ' opacity="' + (op || '.28') + '"'); }
  function P(d, st, sw, fl, ex) {
    return '<path d="' + d + '" fill="' + (fl || 'none') + '"' +
      (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.8) + '"' : '') + (ex || '') + '/>';
  }
  function PG(pts, fl, st, sw, ex) {
    return '<polygon points="' + pts + '" fill="' + (fl || 'none') + '"' +
      (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.4) + '"' : '') + (ex || '') + '/>';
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
  function rv(x1, y1, x2, y2, r) { return C(x1, y1, r, MU) + C(x2, y1, r, MU) + C(x1, y2, r, MU) + C(x2, y2, r, MU); }
  function svg(id, lbl, body, h) {
    h = h || 196;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ' + h + '" role="img" aria-label="' + lbl + '">' +
      '<defs><pattern id="d-' + id + '" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="' + MU + '" opacity=".22"/></pattern></defs>' +
      '<style>path,line,rect,polygon{stroke-linecap:round;stroke-linejoin:round}.t{font:700 10.5px system-ui,-apple-system,sans-serif;fill:' + K + '}.s{font:600 9px system-ui,-apple-system,sans-serif;fill:' + MU + '}.m{font:700 10.5px ui-monospace,Menlo,Consolas,monospace;fill:' + K + '}.tc{text-anchor:middle}</style>' +
      R(0, 0, 360, h, 10, 'url(#d-' + id + ')') + body + '</svg>';
  }
  function pins(x, y, w, h, n, l) {
    var o = '', i, dx = w / (n + 1), dy = h / (n + 1); l = l || 6;
    for (i = 1; i <= n; i++) {
      var px = (x + dx * i).toFixed(1), py = (y + dy * i).toFixed(1);
      o += L(px, y - l, px, y, MU, 1.9) + L(px, y + h, px, y + h + l, MU, 1.9) + L(x - l, py, x, py, MU, 1.9) + L(x + w, py, x + w + l, py, MU, 1.9);
    }
    return o;
  }

  M['minh-switch-letter'] = function () {
    var bp = 'M40 44 C30 44 26 34 32 27 C30 18 40 12 50 15 C56 8 72 9 78 16 C88 14 97 22 95 31 C100 38 94 45 85 44 Z';
    var minh = L(18, 168, 122, 168, BD, 2) + '<g transform="translate(64,88)">' +
      P('M-7 54 L-12 79 M7 54 L12 79 M-16 79 H-9 M9 79 H16', K, 2.6) +
      P('M-9 20 H9 L12 56 H-12 Z', K, 1.6, G) + P('M-5 20 L0 26 L5 20', K, 1.5) + R(-5.5, 37, 11, 8, 2, GS, K, 1.2) +
      P('M-10 26 L-22 38 L-12 46 M10 26 L24 14 L15 -4', K, 2.3) + C(14, -5, 2.6, BG, K, 1.5) +
      C(0, 4, 14.5, BG, K, 2.2) + P('M-7 -3 Q-4 -5 -1.5 -2.5 M2.5 -4 Q5.5 -6.5 8 -3.5', K, 1.4) +
      C(-3.5, 2.5, 1.7, K) + C(5, 2, 1.7, K) + P('M-4 10 Q-1 8 2 10 Q4.5 11.5 6.5 9.5', K, 1.6) +
      P('M-14.5 -3 C-15 -18 15 -18 14.5 -3 Z', K, 1.7, G) + P('M-5 -14 L-4 -4 M4 -14 L3 -4', GS, 1.2, '', ' opacity=".7"') +
      R(-15.5, -6, 31, 5.8, 2.8, G, K, 1.5) + C(0, -17.5, 3.4, G, K, 1.4) + '</g>';
    function bulb(cx, cy, lit) {
      var rays = lit ? C(cx, cy, 19, YL, '', 0, ' opacity=".22"') +
        P('M' + cx + ' ' + (cy - 22) + ' v-4 M' + (cx - 17) + ' ' + (cy - 13) + ' l-3-2.5 M' + (cx + 17) + ' ' + (cy - 13) + ' l3-2.5 M' + (cx - 20) + ' ' + cy + ' h-4 M' + (cx + 20) + ' ' + cy + ' h4', YL, 2) : '';
      return rays +
        P('M' + (cx - 10) + ' ' + (cy + 3) + ' A11 11 0 1 1 ' + (cx + 10) + ' ' + (cy + 3) + ' Q' + (cx + 6) + ' ' + (cy + 8) + ' ' + (cx + 5) + ' ' + (cy + 13) + ' H' + (cx - 5) + ' Q' + (cx - 6) + ' ' + (cy + 8) + ' ' + (cx - 10) + ' ' + (cy + 3) + ' Z', lit ? AM : MU, 1.8, lit ? YL : BG, lit ? ' fill-opacity=".92"' : '') +
        P('M' + (cx - 3) + ' ' + (cy + 11) + ' L' + (cx - 2) + ' ' + (cy + 2) + ' L' + cx + ' ' + (cy + 5) + ' L' + (cx + 2) + ' ' + (cy + 2) + ' L' + (cx + 3) + ' ' + (cy + 11), lit ? '#FFF' : MU, 1.3) +
        R(cx - 5, cy + 13, 10, 5, 1.5, CD, K, 1.3) + L(cx - 3.5, cy + 19.5, cx + 3.5, cy + 19.5, MU, 1.6);
    }
    function sw(cx, cy, on) {
      var col = on ? G : MU;
      return L(cx, cy - 22, cx, cy - 4, on ? G : BD, 2, on ? '' : ' stroke-dasharray="3 2"') +
        R(cx - 22, cy - 2, 44, 52, 8, BG, on ? G : BD, 1.8) + R(cx - 14, cy + 5, 28, 38, 5, on ? GS : BG, col, 1.6) +
        (on
          ? R(cx - 12, cy + 7, 24, 17, 3.5, G) + L(cx - 4, cy + 15, cx + 4, cy + 15, GI, 2) + C(cx, cy + 34, 2.2, G, '', 0, ' opacity=".5"')
          : R(cx - 12, cy + 24, 24, 17, 3.5, CD, MU, 1.3) + C(cx, cy + 32.5, 3.2, 'none', MU, 1.5) + L(cx, cy + 12, cx, cy + 17, MU, 1.4, ' opacity=".45"')) +
        R(cx - 28, cy + 57, 56, 20, 10, on ? GS : BG, col, 1.5) + T(cx, cy + 70.5, on ? '1 · BẬT' : '0 · TẮT', 'm tc', 10.5, col);
    }
    return svg('ms', 'Minh gãi đầu thắc mắc làm sao biến công tắc bật tắt thành chữ A trước bảng 2 công tắc bóng đèn sáng 1 và tắt 0',
      P(bp, '', 0, SH, ' transform="translate(3,3)" opacity=".24"') + P(bp, G, 1.8, CD) +
      T(64, 34, '? → <tspan fill="' + G + '">A</tspan>', 'm tc', 14) + C(62, 54, 3.6, CD, G, 1.4) + C(58, 63, 2.2, CD, G, 1.3) + minh +
      RS(136, 18, 206, 152, 14) + R(136, 18, 206, 152, 14, CD, K, 1.9) + rv(146, 28, 332, 160, 2.2) +
      L(239, 30, 239, 158, BD, 1.2, D3) + bulb(189, 46, 1) + sw(189, 88, 1) + bulb(289, 46, 0) + sw(289, 88, 0) +
      T(64, 184, 'Minh · Thắc mắc', 't tc', 10) + T(239, 185, 'Mạch điện chỉ có 2 trạng thái Bật (1) / Tắt (0)', 's tc'));
  };

  M['analog-vs-digital'] = function () {
    function scope(x, title, sub, col, soft, tag, wave, dig) {
      var g = '';
      for (var gx = x + 32; gx <= x + 128; gx += 24) g += L(gx, 38, gx, 112, MU, .7, ' opacity=".22"');
      for (var gy = 54; gy <= 98; gy += 22) g += L(x + 12, gy, x + 144, gy, MU, .7, ' opacity=".22"');
      return R(x + 16, 156, 22, 6, 2.5, K, '', 0, ' opacity=".8"') + R(x + 118, 156, 22, 6, 2.5, K, '', 0, ' opacity=".8"') +
        RS(x, 16, 156, 140, 13, '.3') + R(x, 16, 156, 140, 13, CD, K, 1.9) +
        C(x + 16, 27, 3, col) + T(x + 25, 30, tag, 'm', 8.5, MU) + T(x + 144, 30, 'OSC', 's', 8, col, ' text-anchor="end"') +
        R(x + 10, 36, 136, 78, 7, BG, col, 1.6) + g + wave +
        C(x + 28, 135, 10, BG, K, 1.6) + L(x + 28, 135, x + (dig ? 34 : 23), 128, col, 2) +
        C(x + 56, 135, 8, BG, MU, 1.4) + L(x + 56, 135, x + 61, 130, K, 1.6) +
        R(x + 76, 129, 16, 11, 3, soft, col, 1.2) + R(x + 98, 129, 16, 11, 3, BG, BD, 1.2) +
        R(x + 120, 129, 22, 11, 5.5, soft, col, 1.3) + C(x + (dig ? 136 : 126), 134.5, 3, col) +
        T(x + 78, 177, title, 't tc', 11, col) + T(x + 78, 190, sub, 's tc', 9);
    }
    var aw = P('M26 75 C38 42 54 42 66 75 S94 108 106 75 S134 42 146 75 V112 H26 Z', '', 0, B, ' opacity=".14"') +
      P('M26 75 C38 42 54 42 66 75 S94 108 106 75 S134 42 146 75', B, 2.8) +
      C(46, 50, 2.6, B) + C(78, 95, 2.6, B) + C(126, 50, 2.6, B) + T(46, 45, '2.4V', 's tc', 7.5, B) + T(80, 108, '0.3V', 's tc', 7.5, B);
    var dw = P('M206 96 H214 V56 H244 V96 H274 V56 H304 V96 H330 V112 H206 Z', '', 0, G, ' opacity=".14"') +
      P('M206 96 H214 V56 H244 V96 H274 V56 H304 V96 H330', G, 2.8) +
      [[229, 56, '1', 48, G], [259, 96, '0', 109, K], [289, 56, '1', 48, G], [318, 96, '0', 109, K]].map(function (d) {
        return C(d[0], d[1], 4.6, G, '', 0, ' opacity=".28"') + C(d[0], d[1], 2.7, G) + T(d[0], d[3], d[2], 'm tc', 10, d[4]);
      }).join('');
    return svg('ad', 'Hai màn hình oscilloscope so sánh sóng sin liên tục Analog bên trái và xung vuông rời rạc Digital 1 và 0 bên phải',
      scope(14, 'Analog · Liên tục', 'Biến thiên mọi mức điện áp', B, BS, 'CH1 · SINE', aw, 0) +
      scope(190, 'Digital · Chỉ 0 và 1', 'Xung vuông dứt khoát 2 mức', G, GS, 'CH2 · LOGIC', dw, 1));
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
        sentV = 3; nomY = 102; curY = 102 + (-ns) * 28; err = ns < 0;
        note = err ? 'Lệch vùng → nhầm C thành B' : 'Khớp chuẩn ký tự C';
        sc = L(49, 46, 59, 46, MU, 1.3) + T(63, 49.5, '26V = Z', 'm', 9.2, MU) + T(76, 61.5, '⋮', 's', 9.5, MU) +
          L(49, 74, 59, 74, MU, 1.3) + T(63, 77.5, '4V = D', 'm', 9.6) +
          R(61, 93, 83, 18, 4.5, err ? BS : GS, err ? B : G, 1.2) + L(49, 102, 59, 102, err ? B : G, 1.9) + T(66, 105.5, '3V = C', 'm', 10, err ? B : G) +
          (err ? R(61, 121, 83, 18, 4.5, ES, E, 1.2) : '') + L(49, 130, 59, 130, err ? E : MU, err ? 1.9 : 1.3) + T(66, 133.5, '2V = B', 'm', 10, err ? E : K) +
          L(49, 158, 59, 158, MU, 1.3) + T(63, 161.5, '1V = A', 'm', 9.6);
      } else if (lv === 4) {
        sentV = 3.3; nomY = 82; curY = ns === 0 ? 82 : (ns === -0.5 ? 91 : 107); err = ns <= -1;
        note = err ? 'Lệch vùng → nhầm C thành B' : (ns < 0 ? 'Vẫn trong vùng 3,3V' : 'Khớp chuẩn mức 3,3V');
        sc = R(60, 38, 84, 24, 5, CD, BD, 1.1) + T(102, 53.5, '5,0V · D', 'm tc', 9.3, MU) +
          R(60, 70, 84, 24, 5, err ? BS : GS, err ? B : G, 1.5) + T(102, 85.5, '3,3V · C', 'm tc', 9.8, err ? B : G) +
          L(50, 98, 144, 98, MU, 1, D3 + ' opacity=".65"') +
          R(60, 102, 84, 24, 5, err ? ES : CD, err ? E : BD, err ? 1.5 : 1.1) + T(102, 117.5, '1,7V · B', 'm tc', 9.8, err ? E : K) +
          R(60, 134, 84, 24, 5, CD, BD, 1.1) + T(102, 149.5, '0,0V · A', 'm tc', 9.3, MU);
      } else {
        sentV = 5; nomY = 46; curY = ns === 0 ? 46 : (ns === -0.5 ? 58 : 71); err = false;
        note = ns < 0 ? 'Vẫn gọn trong vùng 1 (Bật)' : 'An toàn trong vùng 1 (Bật)';
        sc = R(60, 38, 84, 46, 6, GS, G, 1.7) + T(102, 58, '1 · BẬT', 'm tc', 11.5, G) + T(102, 73, '3,5V – 5,0V', 's tc', 8.3) +
          L(60, 88, 144, 88, MU, 1, D3 + ' opacity=".55"') + T(102, 105, 'Đệm an toàn 2,0V', 's tc', 8.3) +
          L(60, 117, 144, 117, MU, 1, D3 + ' opacity=".55"') +
          R(60, 122, 84, 42, 6, CD, BD, 1.4) + T(102, 141, '0 · TẮT', 'm tc', 11.5) + T(102, 155, '0V – 1,5V', 's tc', 8.3);
      }
      var recV = Math.max(0, sentV + ns), col = err ? E : G, soft = err ? ES : GS;
      var ghost = ns < 0 ? R(34, nomY, 10, Math.max(2, curY - nomY), 2, B, B, 1, ' fill-opacity=".28"' + D2) + PG('46,' + nomY + ' 55,' + (nomY - 4) + ' 55,' + (nomY + 4), B, '', 0, ' opacity=".4"') : '';
      var bolt = ns < 0
        ? R(161, 20, 42, 19, 9.5, ES, E, 1.4) + T(182, 32.5, fmtV(ns), 'm tc', 9, E) +
          PG('187,44 172,72 182,72 169,104 196,67 185,67 198,44', E, K, 1.3) + P('M166 96 l-5-3 M194 96 l5-3', AM, 1.6)
        : R(163, 74, 38, 19, 9.5, GS, G, 1.3) + T(182, 86.5, '0V', 'm tc', 9, G);
      var decoded = err
        ? T(276, 147, '<tspan fill="' + E + '" text-decoration="underline">B</tspan>AFE', 'm tc', 0, K, ' style="font-size:21px;letter-spacing:1.5px"')
        : T(276, 147, 'CAFE', 'm tc', 0, G, ' style="font-size:21px;letter-spacing:1.5px"');
      var mark = err ? C(230, 113, 7, E) + P('M227 110 l6 6 M233 110 l-6 6', '#FFF', 1.8) : C(230, 113, 7, G) + P('M226.5 113 l2.5 2.5 l4.5-5', GI, 1.9);

      return svg('vf', 'Đồng hồ điện áp ở ' + lv + ' mức, nhiễu ' + fmtV(ns) + ', nhận ' + fmtV(recV) + ', máy đọc ' + (err ? 'BAFE' : 'CAFE'),
        R(74, 7, 26, 10, 3, CD, K, 1.5) + T(87, 14.5, '+V', 'm tc', 8, B) +
        RS(14, 16, 146, 178, 14, '.3') + R(14, 16, 146, 178, 14, CD, K, 1.9) + rv(23, 25, 151, 185, 2) +
        R(24, 28, 126, 148, 8, BG, BD, 1.5) + R(33, 38, 12, 128, 6, CD, BD, 1.2) +
        R(34, curY, 10, Math.max(4, 166 - curY), 5, col, '', 0, ' opacity=".88"') + ghost + sc +
        PG('46,' + curY + ' 57,' + (curY - 5) + ' 57,' + (curY + 5), col, K, 1.2) + T(87, 188, 'Nhận: ' + fmtV(recV), 'm tc', 9.5, col) +
        P('M160 114 H202 M197 109 l6 5 l-6 5', col, 2.3) + bolt +
        P(rp, '', 0, SH, ' transform="translate(3,3)" opacity=".28"') + P(rp, K, 1.8, CD) +
        T(276, 36, 'HÓA ĐƠN MINH', 's tc', 8.2) + L(216, 42, 336, 42, MU, 1, D2) +
        T(276, 58, lv === 2 ? 'Gửi: 1 (Bật) · CAFE' : 'Gửi đi: CAFE', 't tc', 9.6, lv === 2 ? G : K) +
        T(276, 74, 'Mức gửi: ' + fmtV(sentV), 'm tc', 9.2, MU) + P('M276 81 V94 M272 90 l4 5 l4-5', col, 1.7) +
        R(214, 100, 124, 78, 9, soft, col, 1.8) + mark + T(242, 117, 'Máy đọc:', 't', 10, col) + decoded + T(276, 168, note, 's tc', 8.2, col), 206);
    }

    function fbInfo() {
      var sV = st.lv === 26 ? 3 : (st.lv === 4 ? 3.3 : 5), rV = Math.max(0, sV + st.ns);
      if (st.lv === 26) return st.ns < 0
        ? [1, 'Nhiễu ' + fmtV(st.ns) + ' kéo 3,0V xuống ' + fmtV(rV) + ' — lệch sang vùng B khiến CAFE thành BAFE.']
        : [0, 'Đang gửi 3,0V ở thang 26 mức (ổn định). Hãy bấm thử nhiễu -0,5V hoặc -1,0V bên trên.'];
      if (st.lv === 4) return st.ns <= -1
        ? [1, 'Ở thang 4 mức, nhiễu -1,0V kéo 3,3V xuống 2,3V — vẫn vượt ranh giới và đọc sai thành BAFE.']
        : [0, st.ns < 0 ? 'Ở thang 4 mức, nhiễu nhẹ -0,5V (còn 2,8V) chưa lệch vùng, hãy thử nhiễu mạnh -1,0V.' : 'Thang 4 mức rộng hơn 26 mức. Thử cả hai mức nhiễu để xem giới hạn.'];
      return [0, st.ns < 0
        ? 'Ở thang 2 mức (0 / 1), khoảng đệm rộng 2,0V: dù nhiễu ' + fmtV(st.ns) + ' kéo xuống ' + fmtV(rV) + ', máy vẫn đọc đúng là 1 (CAFE).'
        : 'Đang ở thang 2 mức (0 / 1) với khoảng đệm rộng 2,0V. Hãy thử nhiễu mạnh -1,0V để kiểm chứng.'];
    }

    function render() {
      if (st.lv === 26 && st.ns < 0) st.s1 = true;
      if (st.lv === 2 && st.ns <= -1) st.s2 = true;
      var fb = fbInfo();
      var mk = function (arr, a, cur) {
        return arr.map(function (o) {
          var on = cur === o[0], cl = on ? (' ' + (o[2] || 'is-active')) : '';
          return '<button type="button" class="im-pill' + cl + '" data-' + a + '="' + o[0] + '" aria-pressed="' + on + '">' + o[1] + '</button>';
        }).join('');
      };
      var fbCls = fb[0] ? ' is-err' : (st.lv === 2 && st.ns < 0 ? ' is-ok' : ' is-info');
      container.innerHTML = '<div class="im-wrap" data-model="voltage-fix"><div class="im-stage">' + buildSvg() + '</div><div class="im-controls">' +
        '<div class="im-ctrl-label">Bước 1 · Thử nhiễu dây dẫn</div><div class="im-pills" role="group" aria-label="Thử nhiễu dây dẫn">' + mk([[0, '0V (Ổn định)', 'is-good'], [-0.5, '⚡ -0,5V (Nhẹ)', 'is-danger'], [-1, '⚡ -1,0V (Mạnh)', 'is-danger']], 'ns', st.ns) + '</div>' +
        '<div class="im-ctrl-label">Bước 2 · Sửa số mức trên 1 dây</div><div class="im-pills" role="group" aria-label="Sửa số mức trên 1 dây">' + mk([[26, '26 mức (A–Z)'], [4, '4 mức'], [2, '2 mức (0 / 1)', 'is-good']], 'lv', st.lv) + '</div></div>' +
        '<div class="im-feedback' + fbCls + '" aria-live="polite">' + fb[1] + '</div><div class="im-checklist">' +
        '<div class="im-step' + (st.s1 ? ' is-done' : '') + '"><span>' + (st.s1 ? '✓' : '1.') + '</span><span>Gây nhiễu (-0,5V hoặc -1,0V) khi đang ở 26 mức để thấy chữ CAFE lỗi thành BAFE.</span></div>' +
        '<div class="im-step' + (st.s2 ? ' is-done' : '') + '"><span>' + (st.s2 ? '✓' : '2.') + '</span><span>Đổi xuống 2 mức (0 / 1) rồi thử nhiễu mạnh (-1,0V) xem máy còn đọc sai không.</span></div></div></div>';
      if (st.s1 && st.s2 && !st.done) { st.done = true; if (ctx && typeof ctx.onSolved === 'function') ctx.onSolved(); }
    }

    container.onclick = function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('button[data-ns],button[data-lv]') : null;
      if (!btn || !container.contains(btn)) return;
      if (btn.hasAttribute('data-ns')) st.ns = parseFloat(btn.getAttribute('data-ns'));
      if (btn.hasAttribute('data-lv')) st.lv = parseInt(btn.getAttribute('data-lv'), 10);
      render();
    };
    render();
  };

  M['bits-to-byte'] = function () {
    var bits = [0, 1, 0, 0, 0, 0, 0, 1], sws = '', pp = '';
    for (var i = 0; i < 8; i++) {
      var bx = 25.8 + i * 39.5, cx = (bx + 16).toFixed(1), on = bits[i] === 1;
      pp += L(cx, 84, cx, 90, MU, 2.2) + L(cx, 148, cx, 154, MU, 2.2);
      sws += R(bx.toFixed(1), 96, 32, 46, 6, on ? GS : BG, on ? G : BD, on ? 1.8 : 1.4) +
        (on ? C(cx, 103, 4.8, G, '', 0, ' opacity=".28"') : '') + C(cx, 103, 2.6, on ? G : BD) +
        R((bx + 6).toFixed(1), on ? 110 : 116, 20, 12, 3, on ? G : CD, on ? G : MU, 1.2) +
        T(cx, 138, bits[i], 'm tc', 11.5, on ? G : MU);
    }
    return svg('bb', 'Một công tắc đơn 1 Bit mở rộng xuống thanh mạch 8 công tắc phát sáng 01000001 thành 1 Byte bằng 8 Bit gồm 256 tổ hợp',
      RS(58, 12, 244, 46, 12, '.24') + R(58, 12, 244, 46, 12, CD, K, 1.7) +
      R(70, 19, 38, 32, 6, BG, G, 1.5) + R(75, 23, 28, 12, 3, G) + L(85, 29, 93, 29, GI, 1.8) + C(89, 43, 2.2, G) +
      T(122, 32, '<tspan fill="' + G + '">1 Bit</tspan> = 1 công tắc đơn', 't', 12) +
      T(122, 48, 'Chỉ có 2 kiểu: <tspan class="m" font-size="10">0</tspan> hoặc <tspan class="m" font-size="10" fill="' + G + '">1</tspan>', 's', 9.5) +
      P('M180 60 V80 M173 74 L180 82 L187 74', G, 2.4) + P('M144 62 Q90 70 38 84 M216 62 Q270 70 322 84', G, 1.5, '', ' stroke-dasharray="4 3" opacity=".7"') +
      R(192, 61, 34, 15, 7.5, GS, G, 1.2) + T(209, 71.5, '× 8', 'm tc', 9, G) + pp + RS(14, 90, 332, 58, 11) + R(14, 90, 332, 58, 11, CD, G, 1.8) + sws +
      P('M24 157 Q24 164 38 164 H170 Q180 164 180 171 Q180 164 190 164 H322 Q336 164 336 157', G, 2) +
      T(180, 187, '1 Byte = 8 Bit = 256 tổ hợp', 't tc', 11.5, G));
  };

  M['coding-schemes'] = function () {
    function tile(x, y, txt, col) {
      return R(x + 1.5, y + 2, 26, 28, 5, SH, '', 0, ' opacity=".24"') + R(x, y, 26, 28, 5, BG, col || BD, 1.4) + T(x + 13, y + 18.5, txt, 'm tc', 12, col || K);
    }
    return svg('cs', 'So sánh phong cách thẻ xếp lớp Brilliant giữa 1 thẻ gọn ASCII 8-bit 256 ký tự và chồng 3 thẻ xếp lớp Unicode 16-bit hơn 65000 ký tự',
      RS(16, 28, 134, 134, 13) + R(16, 28, 134, 134, 13, CD, B, 1.9) +
      P('M16 41 Q16 28 29 28 H137 Q150 28 150 41 V56 H16 Z', '', 0, BS) + L(16, 56, 150, 56, B, 1.2, ' opacity=".55"') +
      T(28, 46, 'ASCII', 't', 12.5, B) + R(98, 34, 42, 16, 8, BG, B, 1.2) + T(119, 45, '8-bit', 'm tc', 8.5, B) +
      T(83, 72, '256 ký tự', 'm tc', 10) + tile(26, 80, 'A', B) + tile(56, 80, 'B') + tile(86, 80, '0') + tile(116, 80, '?', B) +
      T(83, 130, 'Chữ cái tiếng Anh,', 's tc') + T(83, 143, 'số &amp; dấu câu cơ bản', 's tc') + T(83, 182, '1 thẻ gọn đơn', 's tc', 9.5) +
      L(166, 36, 166, 158, BD, 1.4, D3) + C(166, 96, 11, BG, BD, 1.4) + T(166, 99.5, 'vs', 's tc') +
      RS(204, 12, 138, 134, 13, '.22') + R(204, 12, 138, 134, 13, BS, B, 1.6) + T(328, 30, 'Ω', 'm tc', 10, B) +
      RS(193, 20, 138, 134, 13, '.26') + R(193, 20, 138, 134, 13, CD, G, 1.7) + T(319, 38, '한', 'm tc', 10, G) +
      RS(182, 29, 138, 134, 13, '.32') + R(182, 29, 138, 134, 13, GS, G, 2.1) +
      P('M182 42 Q182 29 195 29 H307 Q320 29 320 42 V56 H182 Z', '', 0, G, ' opacity=".16"') + L(182, 56, 320, 56, G, 1.2, ' opacity=".5"') +
      T(194, 47, 'Unicode', 't', 12.5, G) + R(262, 34, 49, 16, 8, BG, G, 1.3) + T(286.5, 45, '16-bit+', 'm tc', 8.2, G) +
      T(251, 72, '65.000+ ký tự', 'm tc', 10) + R(192, 80, 56, 32, 6, BG, G, 1.4) + T(220, 100, 'Cà phê', 't tc', 11.5, G) +
      R(254, 80, 56, 32, 6, BG, B, 1.4) + T(282, 101, 'あ · 漢', 't tc', 14, B) + R(192, 118, 56, 34, 6, BG, AM, 1.4) +
      '<g transform="translate(218,138)">' + P('M-8 -5 H6 V3 Q6 8 -1 8 Q-8 8 -8 3 Z', K, 1.4, CF) +
      P('M6 -3 h3.5 a3 3 0 0 1 0 6 H6', K, 1.4) + P('M-4 -9 q2-3 0-5 M1 -9 q2-3 0-5', AM, 1.3) + L(-10, 9.5, 8, 9.5, K, 1.4) + '</g>' +
      R(254, 118, 56, 34, 6, BG, G, 1.4) + '<g transform="translate(282,135)">' + C(0, 0, 10.5, BS, B, 1.5) +
      '<ellipse cx="0" cy="0" rx="5" ry="10.5" fill="none" stroke="' + B + '" stroke-width="1.1"/>' +
      L(-10, 0, 10, 0, B, 1.1) + P('M-8 -5 Q0 -3 8 -5 M-8 5 Q0 3 8 5', G, 1, '', ' opacity=".8"') + '</g>' +
      T(256, 182, 'Chồng thẻ toàn cầu &amp; biểu tượng', 't tc', 9.6, G));
  };

  M['keystroke-flow'] = function () {
    return svg('kf', 'Luồng nhấn phím cơ 3D chữ A tạo xung tín hiệu 0100 0001 qua chip RAM CPU có chân rồi hiện chữ A xanh rực trên màn hình có chân đế',
      P('M51 18 V47 M44 40 L51 49 L58 40', G, 2.8) + P('M35 54 l4 3 M67 54 l-4 3', AM, 1.8) +
      P('M21 119 L27 72 H81 L87 119 Q87 127 79 127 H29 Q21 127 21 119 Z', '', 0, SH, ' opacity=".32"') +
      P('M18 116 L24 68 Q25 62 31 62 H71 Q77 62 78 68 L84 116 Q84 124 76 124 H26 Q18 124 18 116 Z', K, 2, BG) +
      R(26, 65, 50, 42, 8, CD, K, 1.6) + P('M24 116 L30 107 M78 116 L72 107', BD, 1.3) + T(51, 94, 'A', 't tc', 24) +
      T(51, 154, '1. Nhấn phím', 't tc', 10) + T(51, 168, 'Phím cơ [A]', 's tc') +
      R(92, 64, 68, 22, 11, GS, G, 1.6) + T(126, 78.5, '0100 0001', 'm tc', 9.5, G) +
      P('M85 100 h8 v-10 h9 v10 h14 v-10 h9 v10 h10 v-10 h8 v10 h13 M152 95 l7 5 l-7 5', G, 2.2) +
      T(126, 154, '2. Tín hiệu', 't tc', 10, G) + T(126, 168, 'Mã 8-bit = 65', 's tc') +
      pins(172, 65, 56, 56, 4, 6) + PG('182,68 231,68 231,124 175,124 175,74', SH, '', 0, ' opacity=".3"') +
      PG('179,65 228,65 228,121 172,121 172,71', CD, K, 1.9) + PG('175,71 179,67 179,71', AM) +
      R(181, 74, 38, 38, 5, BS, B, 1.6) + T(200, 90, 'RAM', 'm tc', 9.5, B) + L(187, 94.5, 213, 94.5, B, 1, ' opacity=".5"') + T(200, 106, 'CPU', 'm tc', 9.5) +
      P('M236 93 H259 M253 88 L260 93 L253 98', G, 2.4) + T(200, 154, '3. Xử lý', 't tc', 10, B) + T(200, 168, 'Lưu &amp; giải mã', 's tc') +
      RS(266, 48, 80, 62, 8, '.3') + P('M299 110 H313 L316 125 H296 Z', K, 1.6, CD) + R(284, 124, 44, 6.5, 3, CD, K, 1.7) +
      R(266, 48, 80, 62, 8, CD, K, 2) + R(272, 54, 68, 46, 4, GS, G, 1.6) + P('M276 58 H286 L276 68 Z', '', 0, G, ' opacity=".22"') +
      C(306, 105, 1.7, G) + C(303, 78, 16, G, '', 0, ' opacity=".16"') + T(303, 88, 'A', 't tc', 30, G) + L(319, 66, 319, 88, G, 2) +
      T(306, 154, '4. Hiện chữ', 't tc', 10, G) + T(306, 168, 'Sáng rực chữ A', 's tc') +
      T(180, 187, 'Mọi chữ cái trên màn hình đều bắt đầu từ chuỗi 0 và 1', 's tc', 8.8));
  };
})();
