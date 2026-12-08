/* Chương 11: Đổi cơ số (Trống số cơ khí đồng bộ DEC/BIN/OCT/HEX và Bộ gom nhóm 3-bit / 4-bit) */
(function () {
  'use strict';
  window.HSB_RIGS = window.HSB_RIGS || {};

  function addBase(items, ISO, P, x, y, w, d, h) {
    var cs = [[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + d - 12], [x + w - 12, y + d - 12]];
    for (var i = 0; i < cs.length; i++) {
      items.push({ d: -6000 + P.depth(cs[i][0], cs[i][1], -6), svg: ISO.cyl(P, cs[i][0], cs[i][1], -6, 6, 6, { tone: 'lo', steps: 16 }) });
    }
    items.push({ d: -4500, svg: ISO.box(P, x, y, 0, w, d, h, { tone: 'lo', bevel: 2.2, groove: h * 0.5, screws: true, halo: true }) });
    items.push({ d: -4200, svg: ISO.ticks(P, x + 16, y + d - 9, h, w - 32, 20, { axis: 'x', size: 2.2, every: 5, tone: 'mid' }) });
  }

  function pad(s, n) {
    while (s.length < n) s = '0' + s;
    return s;
  }

  /* =====================================================================
   * 1. ch11-base-drum: HERO Cỗ máy Trống số cơ khí đồng bộ 4 hệ DEC·BIN·OCT·HEX
   * ===================================================================== */
  window.HSB_RIGS['ch11-base-drum'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var st = {
      val: 42,
      seenVals: { 42: true },
      solved: !!(ctx && ctx.solved)
    };

    function setVal(v) {
      st.val = ((v % 256) + 256) % 256;
      st.seenVals[st.val] = true;
      if (!st.solved && Object.keys(st.seenVals).length >= 3) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
      render();
    }

    function render() {
      var decStr = pad(String(st.val), 3);
      var binStr = pad(st.val.toString(2), 8);
      var octStr = pad(st.val.toString(8), 3);
      var hexStr = pad(st.val.toString(16).toUpperCase(), 2);

      var P0 = ISO.proj({ azimuth: 43, elevation: 30 });
      var P = P0.fit([[-108, -50, -8], [108, 54, 54]], 360, 228, 13);
      var items = [];
      addBase(items, ISO, P, -100, -44, 200, 92, 6.5);

      // Master horizontal drive shaft linking all 4 number systems
      items.push({ d: P.depth(0, -18, 14) + 2, svg: ISO.wire(P, [[-86, -18, 14], [86, -18, 14]], { tone: 'mid', width: 2.2, dotR: 2.2 }) });
      items.push({ d: P.depth(0, 14, 12) + 2, svg: ISO.wire(P, [[-86, 14, 12], [86, 14, 12]], { tone: 'ok', flow: true, dotR: 2.0 }) });

      // --- AXLE 1 (Back-Left): DEC (Base 10) 3 Mechanical Drums ---
      items.push({ d: P.depth(-64, -22, 10), svg: ISO.box(P, -92, -36, 6.5, 56, 26, 5, { tone: 'mid', bevel: 1, screws: true }) });
      var decW = ['100', '10', '1'];
      for (var di = 0; di < 3; di++) {
        var dx = -80 + di * 16;
        var digit = decStr.charAt(di);
        var activeD = digit !== '0' || di === 2;
        items.push({ d: P.depth(dx, -23, 20) + 6, svg: ISO.cyl(P, dx, -23, 11.5, 6.8, 14, { tone: activeD ? 'blue' : 'hi', knurl: 10, steps: 18, topLabel: digit, labelSize: 7.6 }) });
        items.push({ d: P.depth(dx, -10, 12) + 4, svg: ISO.faceText(P, dx, -10, 12, decW[di], { size: 5.5, tone: 'mid' }) });
      }
      items.push({ d: P.depth(-64, -40, 8), svg: ISO.faceText(P, -64, -40, 7.2, 'DEC (10)', { size: 6.8, tone: 'blue' }) });

      // --- AXLE 2 (Back-Right): OCT (Base 8) 3 Drums (64, 8, 1) ---
      items.push({ d: P.depth(2, -22, 10), svg: ISO.box(P, -26, -36, 6.5, 56, 26, 5, { tone: 'mid', bevel: 1, screws: true }) });
      for (var oi = 0; oi < 3; oi++) {
        var ox = -14 + oi * 16;
        var od = octStr.charAt(oi);
        items.push({ d: P.depth(ox, -23, 20) + 6, svg: ISO.cyl(P, ox, -23, 11.5, 6.8, 14, { tone: od !== '0' ? 'hi' : 'mid', knurl: 8, steps: 18, topLabel: od, labelSize: 7.6 }) });
      }
      items.push({ d: P.depth(2, -40, 8), svg: ISO.faceText(P, 2, -40, 7.2, 'OCT (8)', { size: 6.8, tone: 'hi' }) });

      // --- AXLE 3 (Far-Right): HEX (Base 16) 2 Drums (16, 1) + Magnitude Dial ---
      items.push({ d: P.depth(64, -22, 10), svg: ISO.box(P, 40, -36, 6.5, 48, 26, 5, { tone: 'mid', bevel: 1, screws: true }) });
      for (var hi = 0; hi < 2; hi++) {
        var hx = 54 + hi * 20;
        var hd = hexStr.charAt(hi);
        items.push({ d: P.depth(hx, -23, 22) + 6, svg: ISO.cyl(P, hx, -23, 11.5, 8.2, 16, { tone: 'ok', knurl: 12, steps: 20, topLabel: hd, labelSize: 8.2 }) });
      }
      items.push({ d: P.depth(64, -40, 8), svg: ISO.faceText(P, 64, -40, 7.2, 'HEX (16)', { size: 6.8, tone: 'ok' }) });

      // --- AXLE 4 (Front Full Width): 8 Clickable Binary Weight Drums (128..1) ---
      items.push({ d: P.depth(-18, 16, 10), svg: ISO.box(P, -92, 2, 6.5, 146, 30, 5, { tone: 'mid', bevel: 1.2, screws: true }) });
      var weights = [128, 64, 32, 16, 8, 4, 2, 1];
      var sumParts = [];
      for (var bi = 0; bi < 8; bi++) {
        var bx = -82 + bi * 18;
        var bit = binStr.charAt(bi) === '1';
        if (bit) sumParts.push(String(weights[bi]));
        var bh = bit ? 16 : 7;
        items.push({
          d: P.depth(bx, 15, 12 + bh / 2) + 12,
          svg: ISO.cyl(P, bx, 15, 11.5, 6.5, bh, { tone: bit ? 'ok' : 'lo', knurl: 8, steps: 16, topLabel: bit ? '1' : '0', labelSize: 7.4, data: { bit: bi }, cursor: true })
        });
        items.push({ d: P.depth(bx, 29, 12) + 14, svg: ISO.faceText(P, bx, 29, 11.8, String(weights[bi]), { size: 5.8, tone: bit ? 'ok' : 'mid' }) });
      }

      // Right-Front: Value Ratio Dial (0..255)
      items.push({ d: P.depth(74, 18, 13) + 10, svg: ISO.cyl(P, 74, 18, 6.5, 13, 6, { tone: 'hi', knurl: 14, steps: 22 }) });
      items.push({ d: P.depth(74, 18, 16) + 14, svg: ISO.dial(P, 74, 18, 12.7, 11.8, st.val / 255, { tone: 'ok', ticks: 8, label: '255' }) });

      var sumText = sumParts.length ? sumParts.join(' + ') : '0';
      var readout = st.val + '₁₀ · ' + binStr + '₂ · ' + octStr + '₈ · ' + hexStr + '₁₆';
      var fbTxt = 'Trọng số nhị phân đang bật: ' + sumText + ' = ' + st.val + ' (hệ 10). Cùng một giá trị vật lý nhưng biểu diễn trên 4 trục: BIN ' + binStr + ', OCT ' + octStr + ', HEX ' + hexStr + '.';

      var controls = '<div class="im-controls"><p class="im-ctrl-label">Xoay trống số (hoặc chạm trực tiếp 8 trục bit trên hình)</p><div class="im-pills">' +
        '<button type="button" class="im-pill" data-delta="-1">-1</button>' +
        '<button type="button" class="im-pill is-active" data-delta="1">+1</button>' +
        '<button type="button" class="im-pill" data-delta="8">+8</button>' +
        '<button type="button" class="im-pill" data-delta="16">+16</button>' +
      '</div><p class="im-ctrl-label">Hoặc chọn nhanh số mẫu hay gặp</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (st.val === 10 ? ' is-good' : '') + '" data-set="10">10 (0A₁₆)</button>' +
        '<button type="button" class="im-pill' + (st.val === 42 ? ' is-good' : '') + '" data-set="42">42 (2A₁₆)</button>' +
        '<button type="button" class="im-pill' + (st.val === 173 ? ' is-good' : '') + '" data-set="173">173 (AD₁₆)</button>' +
        '<button type="button" class="im-pill' + (st.val === 255 ? ' is-good' : '') + '" data-set="255">255 (FF₁₆)</button>' +
      '</div></div>';

      var seenN = Object.keys(st.seenVals).length;
      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (seenN >= 3 ? ' is-done' : '') + '">' + (seenN >= 3 ? '✓' : '○') + ' Xoay và quan sát ít nhất 3 giá trị đồng bộ trên 4 hệ cơ số (' + Math.min(seenN, 3) + '/3)</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 11.1',
        title: 'TRỐNG SỐ CƠ KHÍ · DEC · BIN · OCT · HEX',
        hint: 'Chạm trục bit hoặc nút xoay trống',
        readout: readout,
        viewBox: '0 0 360 228',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback is-ok">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var dBtns = container.querySelectorAll('[data-delta]');
      for (var i = 0; i < dBtns.length; i++) {
        dBtns[i].addEventListener('click', function () {
          setVal(st.val + parseInt(this.getAttribute('data-delta'), 10));
        });
      }
      var sBtns = container.querySelectorAll('[data-set]');
      for (var j = 0; j < sBtns.length; j++) {
        sBtns[j].addEventListener('click', function () {
          setVal(parseInt(this.getAttribute('data-set'), 10));
        });
      }
      var bEls = container.querySelectorAll('[data-bit]');
      for (var k = 0; k < bEls.length; k++) {
        bEls[k].addEventListener('click', function () {
          var idx = parseInt(this.getAttribute('data-bit'), 10);
          var mask = 1 << (7 - idx);
          setVal(st.val ^ mask);
        });
      }
    }

    render();
  };

  /* =====================================================================
   * 2. ch11-group-rig: Bộ kẹp cơ khí gom 3 bit (OCT) và gom 4 bit (HEX)
   * ===================================================================== */
  window.HSB_RIGS['ch11-group-rig'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var st = {
      val: 182,         // 10110110_2 = 266_8 = B6_16
      mode: 3,          // 3 (Octal) or 4 (Hex)
      seen3: true,
      seen4: false,
      toggled: false,
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && st.seen3 && st.seen4 && st.toggled) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var bin = pad(st.val.toString(2), 8);
      var P0 = ISO.proj({ azimuth: 44, elevation: 31 });
      var P = P0.fit([[-104, -48, -6], [104, 52, 48]], 360, 220, 14);
      var items = [];
      addBase(items, ISO, P, -96, -42, 192, 86, 6.5);

      // Dual rail track holding 8 bit blocks
      items.push({ d: P.depth(0, -14, 9), svg: ISO.box(P, -86, -24, 6.5, 172, 22, 3.5, { tone: 'mid', groove: 1.5 }) });

      var isOct = st.mode === 3;
      // 8 clickable bit blocks b7..b0
      for (var i = 0; i < 8; i++) {
        var bx = -80 + i * 20;
        var bit = bin.charAt(i) === '1';
        var grpIdx = isOct ? (i < 2 ? 0 : (i < 5 ? 1 : 2)) : (i < 4 ? 0 : 1);
        var bTone = bit ? (grpIdx % 2 === 0 ? 'ok' : 'blue') : 'hi';
        items.push({
          d: P.depth(bx + 7, -13, 14) + 8,
          svg: ISO.box(P, bx, -20, 10, 15, 14, bit ? 11 : 5.5, { tone: bTone, bevel: 1, topLabel: bit ? '1' : '0', labelSize: 7.4, data: { bit: i }, cursor: true })
        });
      }

      // Mechanical Grouping Clamps + Output Digit Plates in front
      var groups = isOct
        ? [
            { x0: -82, x1: -44, bits: '0' + bin.slice(0, 2), digit: parseInt(bin.slice(0, 2), 2).toString(8), lbl: 'Nhóm 3 bit trái' },
            { x0: -41, x1: 16, bits: bin.slice(2, 5), digit: parseInt(bin.slice(2, 5), 2).toString(8), lbl: 'Nhóm 3 bit giữa' },
            { x0: 19, x1: 76, bits: bin.slice(5, 8), digit: parseInt(bin.slice(5, 8), 2).toString(8), lbl: 'Nhóm 3 bit phải' }
          ]
        : [
            { x0: -82, x1: -4, bits: bin.slice(0, 4), digit: parseInt(bin.slice(0, 4), 2).toString(16).toUpperCase(), lbl: '4 bit cao (8-4-2-1)' },
            { x0: -1, x1: 76, bits: bin.slice(4, 8), digit: parseInt(bin.slice(4, 8), 2).toString(16).toUpperCase(), lbl: '4 bit thấp (8-4-2-1)' }
          ];

      var outStr = '';
      for (var gi = 0; gi < groups.length; gi++) {
        var g = groups[gi];
        outStr += g.digit;
        var gTone = gi % 2 === 0 ? 'ok' : 'blue';
        var gxMid = (g.x0 + g.x1) / 2;
        // Clamp bridge frame spanning the grouped bits
        items.push({ d: P.depth(gxMid, -24, 24) + 12, svg: ISO.box(P, g.x0, -28, 22, g.x1 - g.x0, 5, 4, { tone: gTone, topLabel: g.bits, labelSize: 6.2 }) });
        // Wire from bit group down to output digit tray
        items.push({ d: P.depth(gxMid, 6, 12) + 4, svg: ISO.wire(P, [[gxMid, -6, 12], [gxMid, 16, 12]], { tone: gTone, flow: true, dotR: 1.9 }) });
        // Output digit block
        items.push({ d: P.depth(gxMid, 24, 14) + 14, svg: ISO.box(P, gxMid - 15, 16, 6.5, 30, 18, 12, { tone: gTone, bevel: 1.2, topLabel: g.digit, labelSize: 8.6 }) });
      }

      var readout = isOct
        ? ('Gom 3 bit: ' + bin.slice(0, 2) + ' ' + bin.slice(2, 5) + ' ' + bin.slice(5, 8) + '₂ = ' + outStr + '₈')
        : ('Gom 4 bit: ' + bin.slice(0, 4) + ' ' + bin.slice(4, 8) + '₂ = ' + outStr + '₁₆');

      var fbTxt = isOct
        ? ('Mỗi 3 bit nhị phân ứng đúng 1 chữ số Bát phân (vì 2³ = 8, trọng số 4-2-1). Ghép từ phải sang trái: ' + groups[0].bits + '=' + groups[0].digit + ', ' + groups[1].bits + '=' + groups[1].digit + ', ' + groups[2].bits + '=' + groups[2].digit + ' → ' + outStr + '₈.')
        : ('Mỗi 4 bit nhị phân ứng đúng 1 chữ số Thập lục phân (vì 2⁴ = 16, trọng số 8-4-2-1). Ghép thành 2 cụm: ' + groups[0].bits + '=' + groups[0].digit + ', ' + groups[1].bits + '=' + groups[1].digit + ' → ' + outStr + '₁₆.');

      var controls = '<div class="im-controls"><div class="im-pills">' +
        '<button type="button" class="im-pill' + (isOct ? ' is-good' : '') + '" data-mode="3">Kẹp gom 3 bit → OCT (8)</button>' +
        '<button type="button" class="im-pill' + (!isOct ? ' is-active' : '') + '" data-mode="4">Kẹp gom 4 bit → HEX (16)</button>' +
      '</div><p class="im-ctrl-label">Chạm từng bit để đổi 0 ↔ 1 và xem kết quả gom nhóm tức thì</p><div class="im-pills">' +
        '<button type="button" class="im-pill" data-bit="0">b7:' + bin[0] + '</button>' +
        '<button type="button" class="im-pill" data-bit="2">b5:' + bin[2] + '</button>' +
        '<button type="button" class="im-pill" data-bit="4">b3:' + bin[4] + '</button>' +
        '<button type="button" class="im-pill" data-bit="7">b0:' + bin[7] + '</button>' +
      '</div></div>';

      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (st.seen3 && st.seen4 ? ' is-done' : '') + '">' + (st.seen3 && st.seen4 ? '✓' : '○') + ' So sánh kẹp gom 3 bit (OCT) và gom 4 bit (HEX)</div>' +
        '<div class="im-step' + (st.toggled ? ' is-done' : '') + '">' + (st.toggled ? '✓' : '○') + ' Đổi thử ít nhất 1 bit 0 ↔ 1 để quan sát chữ số thay đổi</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 11.2',
        title: 'BỘ KẸP GOM 3 BIT (OCT) · 4 BIT (HEX)',
        hint: 'Đổi kẹp 3/4 bit và chạm khối bit',
        readout: readout,
        viewBox: '0 0 360 220',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback is-ok">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var mBtns = container.querySelectorAll('[data-mode]');
      for (var m = 0; m < mBtns.length; m++) {
        mBtns[m].addEventListener('click', function () {
          st.mode = parseInt(this.getAttribute('data-mode'), 10);
          if (st.mode === 3) st.seen3 = true;
          if (st.mode === 4) st.seen4 = true;
          checkDone();
          render();
        });
      }
      var bBtns = container.querySelectorAll('[data-bit]');
      for (var b = 0; b < bBtns.length; b++) {
        bBtns[b].addEventListener('click', function () {
          var idx = parseInt(this.getAttribute('data-bit'), 10);
          st.val = st.val ^ (1 << (7 - idx));
          st.toggled = true;
          checkDone();
          render();
        });
      }
    }

    render();
  };
})();
