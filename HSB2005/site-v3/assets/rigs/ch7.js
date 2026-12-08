/* Chương 7: Lưu trữ số (HDD/SSD, Đĩa quang/Băng từ/Thẻ, Cloud/RAID) */
(function () {
  'use strict';
  window.HSB_RIGS = window.HSB_RIGS || {};

  function addBase(items, ISO, P, x, y, w, d, h) {
    var r = 6;
    var corners = [
      [x + 12, y + 12], [x + w - 12, y + 12],
      [x + 12, y + d - 12], [x + w - 12, y + d - 12]
    ];
    for (var i = 0; i < corners.length; i++) {
      var c = corners[i];
      items.push({ d: -6000 + P.depth(c[0], c[1], -6), svg: ISO.cyl(P, c[0], c[1], -6, r, 6, { tone: 'lo', steps: 16 }) });
    }
    items.push({ d: -4500, svg: ISO.box(P, x, y, 0, w, d, h, { tone: 'lo', bevel: 2.2, groove: h * 0.5, screws: true, halo: true }) });
    items.push({ d: -4200, svg: ISO.ticks(P, x + 16, y + d - 9, h, w - 32, 20, { axis: 'x', size: 2.2, every: 5, tone: 'mid' }) });
    items.push({ d: -4150, svg: ISO.box(P, x + 12, y + 7, h, 36, 9, 1.4, { tone: 'mid', crease: false }) });
    items.push({ d: -4100, svg: ISO.line(P, [x + 16, y + 10.5, h + 1.4], [x + 42, y + 10.5, h + 1.4], { tone: 'lo' }) });
    items.push({ d: -4100, svg: ISO.line(P, [x + 16, y + 13.2, h + 1.4], [x + 34, y + 13.2, h + 1.4], { tone: 'faint' }) });
  }

  /* =====================================================================
   * 1. ch7-storage-rig: Cụm ổ đĩa từ HDD cơ khí vs mảng chip SSD Flash
   * ===================================================================== */
  window.HSB_RIGS['ch7-storage-rig'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var st = {
      mode: 'idle',      // idle | hdd-out | hdd-in | shock | ssd
      track: 0,          // 0 outer, 1 mid, 2 inner
      seenHdd: false,
      seenShock: false,
      seenSsd: false,
      solved: !!(ctx && ctx.solved)
    };

    function markSolved() {
      if (!st.solved && st.seenHdd && st.seenShock && st.seenSsd) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 44, elevation: 31 });
      var P = P0.fit([
        [-106, -54, -8], [106, -54, -8], [-106, 56, -8], [106, 56, -8],
        [-106, -54, 48], [106, 56, 48]
      ], 360, 224, 14);
      var items = [];
      addBase(items, ISO, P, -98, -48, 196, 98, 7);

      var isHdd = st.mode === 'hdd-out' || st.mode === 'hdd-in';
      var isShock = st.mode === 'shock';
      var isSsd = st.mode === 'ssd';

      // --- LEFT BAY: HDD Magnetic Platter Assembly ---
      var hx = -88, hy = -34, hw = 78, hd = 68;
      items.push({ d: P.depth(hx + hw / 2, hy + hd / 2, 8.5), svg: ISO.box(P, hx, hy, 7, hw, hd, 3.5, { tone: isShock ? 'err' : (isHdd ? 'blue' : 'mid'), bevel: 1.5, screws: true, data: { act: 'hdd-out' }, cursor: true }) });
      // Side walls of HDD enclosure (back rails so platter is visible in cutaway)
      items.push({ d: P.depth(hx + hw / 2, hy + 2, 16), svg: ISO.box(P, hx, hy, 10.5, hw, 4, 14, { tone: 'mid' }) });
      items.push({ d: P.depth(hx + 2, hy + hd / 2, 16), svg: ISO.box(P, hx, hy, 10.5, 4, hd, 14, { tone: 'mid' }) });
      items.push({ d: P.depth(hx + hw - 2, hy + 16, 15), svg: ISO.box(P, hx + hw - 4, hy + 4, 10.5, 4, 24, 12, { tone: 'lo' }) });

      // 3 stacked magnetic platters
      var pcx = hx + 35, pcy = hy + 30;
      var platterZ = [12, 16, 20];
      for (var pi = 0; pi < platterZ.length; pi++) {
        var pz = platterZ[pi];
        var pTone = (pi === 2 && isShock) ? 'err' : ((pi === 2 && isHdd) ? 'lit' : 'hi');
        items.push({ d: P.depth(pcx, pcy, pz + 1.2) + pi * 2, svg: ISO.cyl(P, pcx, pcy, pz, 26, 2.2, { tone: pTone, rings: 3, steps: 28, data: { act: 'hdd-in' }, cursor: true }) });
      }
      // Active track highlight ring on top platter
      var trackR = [22.5, 16.5, 11][st.track];
      var trPts = [];
      for (var ti = 0; ti <= 24; ti++) {
        var ta = (ti / 24) * Math.PI * 2;
        trPts.push([pcx + trackR * Math.cos(ta), pcy + trackR * Math.sin(ta), 22.4]);
      }
      items.push({ d: P.depth(pcx, pcy, 24) + 12, svg: ISO.wire(P, trPts, { tone: isShock ? 'err' : (isHdd ? 'ok' : 'mid'), ends: 'none', dashed: isShock, flow: isHdd, width: 1.4 }) });

      // Central spindle motor hub
      items.push({ d: P.depth(pcx, pcy, 25) + 16, svg: ISO.cyl(P, pcx, pcy, 22.2, 6.2, 4.5, { tone: 'mid', knurl: 12, steps: 20 }) });
      items.push({ d: P.depth(pcx, pcy, 27) + 18, svg: ISO.screw(P, pcx, pcy, 26.7, 1.8) });

      // Rotating Actuator Pivot + Mechanical Read/Write Arm
      var ax = hx + 64, ay = hy + 56;
      items.push({ d: P.depth(ax, ay, 18) + 10, svg: ISO.cyl(P, ax, ay, 10.5, 6.5, 13.5, { tone: isShock ? 'err' : 'mid', knurl: 12, steps: 20 }) });
      items.push({ d: P.depth(ax, ay, 24.5) + 14, svg: ISO.screw(P, ax, ay, 24.1, 1.6) });

      // Head coordinates over selected track
      var armAngles = [0.65, 0.92, 1.18];
      var aAng = armAngles[st.track] + (isShock ? 0.16 : 0);
      var tipX = pcx + trackR * Math.cos(aAng);
      var tipY = pcy + trackR * Math.sin(aAng);
      var midX = (ax + tipX) * 0.5 + 3;
      var midY = (ay + tipY) * 0.5 - 2;
      var armZ = isShock ? 22.5 : 24.8;
      var armTone = isShock ? 'err' : (isHdd ? 'lit' : 'hi');

      items.push({
        d: P.depth(midX, midY, armZ) + 25,
        svg: ISO.flat(P, [[ax - 2, ay - 1, armZ], [ax + 2, ay + 1, armZ], [tipX + 1.2, tipY + 1.2, armZ], [tipX - 1.2, tipY - 1.2, armZ]], { tone: armTone }) +
          ISO.line(P, [ax, ay, armZ + 0.3], [tipX, tipY, armZ + 0.3], { tone: armTone, width: 1.8 })
      });
      // Read/Write Head Slider
      items.push({ d: P.depth(tipX, tipY, armZ) + 28, svg: ISO.box(P, tipX - 2.6, tipY - 2.2, isShock ? 22.1 : 23.4, 5.2, 4.4, 2.2, { tone: isShock ? 'err' : (isHdd ? 'ok' : 'hi') }) });
      // HDD label plate
      items.push({ d: P.depth(hx + 24, hy + hd + 2, 10) + 2, svg: ISO.faceText(P, hx + 28, hy + hd + 5.5, 7.2, 'HDD 7200 RPM', { size: 7.4, tone: isShock ? 'err' : (isHdd ? 'blue' : 'mid') }) });

      // SATA cables from HDD to center controller bus
      items.push({ d: P.depth(-6, 18, 8) + 2, svg: ISO.wire(P, [[hx + hw, hy + 46, 11], [-2, hy + 46, 11], [-2, 34, 8]], { tone: isShock ? 'err' : (isHdd ? 'blue' : 'lo'), flow: isHdd, dotR: 2 }) });

      // --- RIGHT BAY: SSD NAND Flash Array (Zero moving parts) ---
      var sx = 18, sy = -34, sw = 72, sd = 68;
      items.push({ d: P.depth(sx + sw / 2, sy + sd / 2, 9), svg: ISO.box(P, sx, sy, 7, sw, sd, 3.8, { tone: isSsd ? 'ok' : 'mid', bevel: 1.8, screws: true, data: { act: 'ssd' }, cursor: true }) });
      // 4 NAND Flash IC packages
      var nands = [
        [sx + 8, sy + 8], [sx + 40, sy + 8],
        [sx + 8, sy + 36], [sx + 40, sy + 36]
      ];
      for (var ni = 0; ni < nands.length; ni++) {
        var nx = nands[ni][0], ny = nands[ni][1];
        items.push({ d: P.depth(nx + 12, ny + 10, 14) + 5, svg: ISO.box(P, nx, ny, 10.8, 24, 20, 4.6, { tone: isSsd ? 'ok' : 'hi', bevel: 1.2, topLabel: 'NAND', labelSize: 6.8, data: { act: 'ssd' }, cursor: true }) });
        // Copper traces from each NAND chip to center controller
        items.push({ d: P.depth(nx + 12, ny + 10, 11.2) + 2, svg: ISO.wire(P, [[nx + 12, ny + 10, 11], [sx + 36, sy + 32, 11]], { tone: isSsd ? 'ok' : 'lo', flow: isSsd, dotR: 1.7 }) });
      }
      // SSD Controller IC in center
      items.push({ d: P.depth(sx + 36, sy + 32, 16) + 12, svg: ISO.box(P, sx + 28, sy + 24, 11, 16, 16, 6.2, { tone: isSsd ? 'lit' : 'mid', bevel: 1, topLabel: 'CTRL', labelSize: 6.4 }) });
      // NVMe connector bus
      items.push({ d: P.depth(sx + 20, sy + sd - 2, 10) + 4, svg: ISO.box(P, sx + 14, sy + sd - 5, 10.8, 36, 4.5, 2.2, { tone: isSsd ? 'ok' : 'lo' }) });
      items.push({ d: P.depth(sx + 36, sy + sd + 4, 8) + 2, svg: ISO.faceText(P, sx + 38, sy + sd + 5.5, 7.2, 'SSD NAND FLASH', { size: 7.4, tone: isSsd ? 'ok' : 'mid' }) });
      // Wire from SSD to center gauge
      items.push({ d: P.depth(12, 22, 9) + 2, svg: ISO.wire(P, [[sx, sy + 46, 11], [8, sy + 46, 11], [8, 34, 8]], { tone: isSsd ? 'ok' : 'lo', flow: isSsd, dotR: 2 }) });

      // --- CENTER PEDESTAL: Access Latency Dial Gauge ---
      var dialVal = isSsd ? 0.06 : (isShock ? 1.0 : (isHdd ? (st.track === 0 ? 0.68 : 0.90) : 0.48));
      var dialTone = isSsd ? 'ok' : (isShock ? 'err' : (isHdd ? 'blue' : 'mid'));
      items.push({ d: P.depth(3, 24, 10) + 15, svg: ISO.box(P, -11, 12, 7, 28, 24, 6, { tone: 'mid', bevel: 1 }) });
      items.push({ d: P.depth(3, 24, 15) + 18, svg: ISO.cyl(P, 3, 24, 13, 11, 4, { tone: 'hi', knurl: 16, steps: 24 }) });
      items.push({ d: P.depth(3, 24, 18) + 22, svg: ISO.dial(P, 3, 24, 17.2, 10, dialVal, { tone: dialTone, ticks: 12, label: 'LAT' }) });

      var readout = isSsd ? 'SSD: 0.08 ms (0 cơ khí)'
        : isShock ? 'HDD: LỖI VA ĐẦU ĐỌC'
        : isHdd ? ('HDD Track ' + (st.track + 1) + ': ' + (st.track === 0 ? '6.2' : '11.4') + ' ms')
        : 'Sẵn sàng đo tốc độ';

      var fbCls = isSsd ? 'is-ok' : (isShock ? 'is-err' : 'is-info');
      var fbTxt = isSsd
        ? 'SSD dùng chip nhớ Flash bán dẫn, truy cập điện tử tức thì 0.08 ms, không có bộ phận chuyển động nên chịu sốc tốt.'
        : isShock
        ? 'Cần đọc HDD lơ lửng cách mặt đĩa vài nanomet. Rung lắc mạnh dễ gây va chạm đầu đọc (head crash) làm hỏng dữ liệu.'
        : isHdd
        ? 'HDD phải quay đĩa từ và xoay cần đọc cơ khí tới đúng track nên tốn 6 đến 12 ms mỗi lần tìm kiếm.'
        : 'Chọn thao tác bên dưới hoặc chạm trực tiếp vào đĩa HDD và chip SSD để so sánh cơ chế hoạt động.';

      var controls = '<div class="im-controls"><p class="im-ctrl-label">Chọn bài thử cơ khí HDD và điện tử SSD</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (st.mode === 'hdd-out' ? ' is-active' : '') + '" data-act="hdd-out">HDD: Track ngoài</button>' +
        '<button type="button" class="im-pill' + (st.mode === 'hdd-in' ? ' is-active' : '') + '" data-act="hdd-in">HDD: Track trong</button>' +
        '<button type="button" class="im-pill' + (isShock ? ' is-danger' : '') + '" data-act="shock">Thử rung lắc HDD</button>' +
        '<button type="button" class="im-pill' + (isSsd ? ' is-good' : '') + '" data-act="ssd">SSD: Đọc Flash</button>' +
      '</div></div>';

      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (st.seenHdd ? ' is-done' : '') + '">' + (st.seenHdd ? '✓' : '○') + ' Di chuyển cần đọc cơ khí trên đĩa từ HDD</div>' +
        '<div class="im-step' + (st.seenShock ? ' is-done' : '') + '">' + (st.seenShock ? '✓' : '○') + ' Thử rung lắc để thấy rủi ro cơ khí của HDD</div>' +
        '<div class="im-step' + (st.seenSsd ? ' is-done' : '') + '">' + (st.seenSsd ? '✓' : '○') + ' Đọc dữ liệu tức thì trên mảng chip SSD Flash</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 7.1',
        title: 'HDD ĐĨA TỪ · SSD FLASH',
        hint: 'Chạm đĩa, chip hoặc nút thử',
        readout: readout,
        viewBox: '0 0 360 224',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + fbCls + '">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var btns = container.querySelectorAll('[data-act]');
      for (var bi = 0; bi < btns.length; bi++) {
        btns[bi].addEventListener('click', function () {
          var act = this.getAttribute('data-act');
          st.mode = act;
          if (act === 'hdd-out') { st.track = 0; st.seenHdd = true; }
          if (act === 'hdd-in') { st.track = 2; st.seenHdd = true; }
          if (act === 'shock') { st.track = 1; st.seenShock = true; }
          if (act === 'ssd') { st.seenSsd = true; }
          markSolved();
          render();
        });
      }
    }

    render();
  };

  /* =====================================================================
   * 2. ch7-optical-tape-rig: Đĩa quang (pits/lands), Băng từ tuần tự, Smart Card
   * ===================================================================== */
  window.HSB_RIGS['ch7-optical-tape-rig'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var st = {
      tab: 'optical', // optical | tape | card
      tapePos: 1,     // 1..4 sequential blocks
      seen: { optical: false, tape: false, card: false },
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && st.seen.optical && st.seen.tape && st.seen.card) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 45, elevation: 30 });
      var P = P0.fit([[-98, -48, -6], [98, 52, 46]], 360, 218, 14);
      var items = [];
      addBase(items, ISO, P, -92, -44, 184, 90, 6.5);

      var tOpt = st.tab === 'optical';
      var tTape = st.tab === 'tape';
      var tCard = st.tab === 'card';

      // Station 1: Optical Disc + Pits/Lands + Laser Head
      var ox = -60, oy = -6;
      items.push({ d: P.depth(ox, oy, 10), svg: ISO.cyl(P, ox, oy, 6.5, 25, 3, { tone: tOpt ? 'blue' : 'mid', rings: 3, steps: 26, data: { tab: 'optical' }, cursor: true }) });
      items.push({ d: P.depth(ox, oy, 11) + 4, svg: ISO.cyl(P, ox, oy, 9.5, 5, 2, { tone: 'lo', steps: 16 }) });
      // Magnified pits & lands blocks along disc front edge
      var pitMap = [1, 0, 1, 1, 0];
      for (var pi = 0; pi < pitMap.length; pi++) {
        var ph = pitMap[pi] ? 3.2 : 1.0;
        items.push({ d: P.depth(ox - 16 + pi * 8, oy + 24, 9) + 6, svg: ISO.box(P, ox - 18 + pi * 7.2, oy + 22, 6.5, 5.5, 5, ph, { tone: tOpt ? (pitMap[pi] ? 'lit' : 'blue') : 'lo' }) });
      }
      // Overhead laser gantry + beam
      items.push({ d: P.depth(ox - 26, oy - 24, 22), svg: ISO.box(P, ox - 28, oy - 28, 6.5, 6, 6, 26, { tone: 'mid' }) });
      items.push({ d: P.depth(ox - 6, oy - 24, 30), svg: ISO.box(P, ox - 28, oy - 28, 29, 34, 6, 4, { tone: tOpt ? 'hi' : 'mid' }) });
      items.push({ d: P.depth(ox, oy - 16, 26) + 12, svg: ISO.cyl(P, ox, oy - 16, 23, 3.8, 6, { tone: tOpt ? 'lit' : 'mid', steps: 16 }) });
      items.push({ d: P.depth(ox, oy - 12, 18) + 14, svg: ISO.wire(P, [[ox, oy - 16, 23], [ox, oy - 10, 9.8]], { tone: tOpt ? 'err' : 'lo', flow: tOpt, dotR: 1.8 }) });
      items.push({ d: P.depth(ox, oy + 34, 7), svg: ISO.faceText(P, ox, oy + 34, 6.8, 'ĐĨA QUANG', { size: 7.2, tone: tOpt ? 'blue' : 'mid' }) });

      // Station 2: Magnetic Tape Twin Reels (Sequential Access)
      var tx = 4, ty = -6;
      items.push({ d: P.depth(tx, ty, 8), svg: ISO.box(P, tx - 26, ty - 26, 6.5, 52, 54, 4, { tone: tTape ? 'blue' : 'mid', bevel: 1.2, data: { tab: 'tape' }, cursor: true }) });
      items.push({ d: P.depth(tx - 11, ty - 10, 14) + 5, svg: ISO.cyl(P, tx - 11, ty - 10, 10.5, 11, 5.5, { tone: tTape ? 'hi' : 'mid', knurl: 10, rings: 1, steps: 20 }) });
      items.push({ d: P.depth(tx + 12, ty - 10, 14) + 5, svg: ISO.cyl(P, tx + 12, ty - 10, 10.5, 11, 5.5, { tone: tTape ? 'hi' : 'mid', knurl: 10, rings: 1, steps: 20 }) });
      // 4 sequential tape blocks B1..B4
      for (var bi = 1; bi <= 4; bi++) {
        var bx = tx - 22 + (bi - 1) * 11.5;
        var bTone = !tTape ? 'lo' : (bi === st.tapePos ? 'ok' : (bi < st.tapePos ? 'blue' : 'mid'));
        items.push({ d: P.depth(bx + 4, ty + 14, 13) + 10, svg: ISO.box(P, bx, ty + 11, 10.5, 9.5, 8, 4.2, { tone: bTone, topLabel: 'B' + bi, labelSize: 6.4 }) });
      }
      // Tape path wire connecting reels through read head
      items.push({ d: P.depth(tx, ty + 4, 15) + 8, svg: ISO.wire(P, [[tx - 11, ty + 1, 13], [tx - 18, ty + 14, 13], [tx + 18, ty + 14, 13], [tx + 12, ty + 1, 13]], { tone: tTape ? 'ok' : 'lo', flow: tTape, dotR: 1.6 }) });
      items.push({ d: P.depth(tx, ty + 34, 7), svg: ISO.faceText(P, tx, ty + 34, 6.8, 'BĂNG TỪ', { size: 7.2, tone: tTape ? 'ok' : 'mid' }) });

      // Station 3: Smart Card & RFID Reader
      var cx = 62, cy = -6;
      items.push({ d: P.depth(cx, cy, 12), svg: ISO.box(P, cx - 22, cy - 22, 6.5, 44, 46, 10, { tone: tCard ? 'ok' : 'mid', bevel: 1.5, screws: true, data: { tab: 'card' }, cursor: true }) });
      // Inserted Smart Card + chip pad
      items.push({ d: P.depth(cx, cy + 16, 14) + 8, svg: ISO.box(P, cx - 14, cy + 4, 13, 28, 26, 2.2, { tone: tCard ? 'lit' : 'hi', data: { tab: 'card' }, cursor: true }) });
      items.push({ d: P.depth(cx - 4, cy + 16, 16) + 12, svg: ISO.box(P, cx - 8, cy + 12, 15.2, 8, 7, 1.2, { tone: tCard ? 'ok' : 'mid' }) });
      // RFID wave arc wire
      items.push({ d: P.depth(cx, cy - 8, 22) + 14, svg: ISO.wire(P, [[cx - 10, cy - 10, 17], [cx, cy - 14, 24], [cx + 10, cy - 10, 17]], { tone: tCard ? 'ok' : 'lo', flow: tCard, dotR: 1.7 }) });
      items.push({ d: P.depth(cx, cy + 34, 7), svg: ISO.faceText(P, cx, cy + 34, 6.8, 'SMART/RFID', { size: 7.2, tone: tCard ? 'ok' : 'mid' }) });

      var readout = tOpt ? 'Đĩa quang: Laser đọc pits/lands'
        : tTape ? ('Băng từ: Tua tuần tự B1→B' + st.tapePos)
        : 'Smart Card: Chip vi xử lý + RFID';

      var fbTxt = tOpt
        ? 'Đĩa quang (CD/DVD/Blu-ray) dùng tia laser đọc độ phản xạ khác nhau từ vết lõm (pit) và vùng phẳng (land) trên mặt đĩa.'
        : tTape
        ? 'Băng từ truy cập tuần tự (sequential access): muốn tới khối B' + st.tapePos + ' phải tua lần lượt qua các khối đứng trước. Phù hợp sao lưu dài hạn.'
        : 'Smart card chứa chip vi xử lý bên trong để lưu và xử lý dữ liệu an toàn; thẻ RFID truyền dữ liệu không tiếp xúc qua sóng vô tuyến.';

      var controls = '<div class="im-controls"><p class="im-ctrl-label">Kiểm tra từng loại phương tiện lưu trữ</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (tOpt ? ' is-active' : '') + '" data-tab="optical">Đĩa quang (Laser)</button>' +
        '<button type="button" class="im-pill' + (tTape ? ' is-active' : '') + '" data-tab="tape">Băng từ (Tua B' + (st.tapePos < 4 ? st.tapePos + 1 : 1) + ')</button>' +
        '<button type="button" class="im-pill' + (tCard ? ' is-good' : '') + '" data-tab="card">Smart Card & RFID</button>' +
      '</div></div>';

      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (st.seen.optical ? ' is-done' : '') + '">' + (st.seen.optical ? '✓' : '○') + ' Soi tia laser đọc pits và lands trên đĩa quang</div>' +
        '<div class="im-step' + (st.seen.tape ? ' is-done' : '') + '">' + (st.seen.tape ? '✓' : '○') + ' Tua tuần tự qua các khối trên băng từ</div>' +
        '<div class="im-step' + (st.seen.card ? ' is-done' : '') + '">' + (st.seen.card ? '✓' : '○') + ' Kiểm tra chip Smart Card và sóng RFID</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 7.2',
        title: 'QUANG · BĂNG TỪ · THẺ CHIP',
        hint: 'Chạm từng trạm để kiểm tra',
        readout: readout,
        viewBox: '0 0 360 218',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + (tCard ? 'is-ok' : 'is-info') + '">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var els = container.querySelectorAll('[data-tab]');
      for (var i = 0; i < els.length; i++) {
        els[i].addEventListener('click', function () {
          var t = this.getAttribute('data-tab');
          if (t === 'tape') {
            st.tapePos = st.tab === 'tape' ? (st.tapePos % 4) + 1 : 3;
          }
          st.tab = t;
          st.seen[t] = true;
          checkDone();
          render();
        });
      }
    }

    st.seen.optical = true;
    render();
  };

  /* =====================================================================
   * 3. ch7-cloud-vault: Lưu trữ đám mây, Enterprise RAID và Microfilm
   * ===================================================================== */
  window.HSB_RIGS['ch7-cloud-vault'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var st = {
      mode: 'cloud', // cloud | raid-fail | microfilm
      seen: { cloud: true, 'raid-fail': false, microfilm: false },
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && st.seen.cloud && st.seen['raid-fail'] && st.seen.microfilm) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 45, elevation: 30 });
      var P = P0.fit([[-96, -48, -6], [96, 50, 56]], 360, 218, 14);
      var items = [];
      addBase(items, ISO, P, -90, -44, 180, 88, 6.5);

      var mCloud = st.mode === 'cloud';
      var mRaid = st.mode === 'raid-fail';
      var mMicro = st.mode === 'microfilm';

      // Left: User terminal
      items.push({ d: P.depth(-64, 14, 12), svg: ISO.box(P, -80, 0, 6.5, 32, 28, 6, { tone: 'hi', bevel: 1.2, topLabel: 'CLIENT', labelSize: 6.5 }) });
      items.push({ d: P.depth(-64, 2, 24), svg: ISO.box(P, -78, -2, 12.5, 28, 4, 18, { tone: mCloud ? 'blue' : 'mid' }) });

      // Center: 3 Enterprise RAID / Cloud Server Towers
      var towers = [-20, 6, 32];
      for (var ti = 0; ti < towers.length; ti++) {
        var tx = towers[ti];
        var failed = mRaid && ti === 1;
        var tTone = failed ? 'err' : ((mCloud || mRaid) ? 'ok' : 'mid');
        items.push({ d: P.depth(tx + 9, -12, 24), svg: ISO.box(P, tx, -28, 6.5, 19, 32, 38, { tone: tTone, bevel: 1.2, groove: 14, topLabel: 'R' + (ti + 1), labelSize: 7 }) });
        // Drive sled indicators on each tower
        items.push({ d: P.depth(tx + 9, 4, 34) + 5, svg: ISO.box(P, tx + 3, -4, 44.5, 13, 6, 2.5, { tone: failed ? 'err' : 'lit' }) });
        // Uplink bus wire from client to each healthy tower
        items.push({ d: P.depth(-20, 14, 9) + 2, svg: ISO.wire(P, [[-48, 14, 10], [tx + 9, 14, 10], [tx + 9, 4, 10]], { tone: failed ? 'err' : ((mCloud || mRaid) ? 'ok' : 'lo'), dashed: failed, flow: !failed && (mCloud || mRaid), dotR: 1.8 }) });
      }

      // Right: Microfilm Archival Vault Canister
      items.push({ d: P.depth(68, -6, 16), svg: ISO.box(P, 56, -24, 6.5, 28, 36, 18, { tone: mMicro ? 'ok' : 'mid', bevel: 1.5, screws: true }) });
      items.push({ d: P.depth(64, -8, 28) + 6, svg: ISO.cyl(P, 64, -10, 24.5, 6.5, 5, { tone: mMicro ? 'lit' : 'hi', knurl: 8, steps: 18 }) });
      items.push({ d: P.depth(76, 2, 28) + 6, svg: ISO.cyl(P, 76, 2, 24.5, 6.5, 5, { tone: mMicro ? 'lit' : 'hi', knurl: 8, steps: 18 }) });
      items.push({ d: P.depth(70, 20, 7), svg: ISO.faceText(P, 70, 22, 6.8, 'MICROFILM', { size: 6.8, tone: mMicro ? 'ok' : 'mid' }) });

      var readout = mCloud ? 'Cloud: Đồng bộ 3 cụm máy chủ'
        : mRaid ? 'RAID: R2 hỏng, R1 & R3 giữ 100% dữ liệu'
        : 'Microfilm: Lưu trữ chuẩn 100 năm';

      var fbTxt = mCloud
        ? 'Cloud storage lưu tệp trên máy chủ Internet, giúp truy cập từ mọi thiết bị và dễ mở rộng dung lượng theo nhu cầu.'
        : mRaid
        ? 'Hệ thống lưu trữ doanh nghiệp dùng RAID nhân bản dữ liệu qua nhiều ổ đĩa: khi 1 ổ hỏng (R2 đỏ), dữ liệu vẫn nguyên vẹn trên R1 và R3.'
        : 'Microfilm (cuộn phim vi ảnh) và microfiche có tuổi thọ hàng trăm năm, chi phí thấp, thường dùng trong thư viện và cơ quan lưu trữ.';

      var controls = '<div class="im-controls"><p class="im-ctrl-label">Chạy thử 3 kịch bản lưu trữ quy mô lớn</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (mCloud ? ' is-active' : '') + '" data-m="cloud">Đồng bộ Cloud</button>' +
        '<button type="button" class="im-pill' + (mRaid ? ' is-danger' : '') + '" data-m="raid-fail">Thử hỏng 1 ổ RAID</button>' +
        '<button type="button" class="im-pill' + (mMicro ? ' is-good' : '') + '" data-m="microfilm">Lưu Microfilm 100 năm</button>' +
      '</div></div>';

      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (st.seen.cloud ? ' is-done' : '') + '">' + (st.seen.cloud ? '✓' : '○') + ' Đồng bộ tệp lên cụm máy chủ Cloud</div>' +
        '<div class="im-step' + (st.seen['raid-fail'] ? ' is-done' : '') + '">' + (st.seen['raid-fail'] ? '✓' : '○') + ' Giả lập hỏng 1 ổ cứng trong tủ RAID</div>' +
        '<div class="im-step' + (st.seen.microfilm ? ' is-done' : '') + '">' + (st.seen.microfilm ? '✓' : '○') + ' Kiểm tra lưu trữ dài hạn bằng Microfilm</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 7.3',
        title: 'CLOUD · ENTERPRISE RAID · MICROFILM',
        hint: 'Chọn kịch bản kiểm thử bên dưới',
        readout: readout,
        viewBox: '0 0 360 218',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + (mRaid ? 'is-ok' : 'is-info') + '">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var btns = container.querySelectorAll('[data-m]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          var m = this.getAttribute('data-m');
          st.mode = m;
          st.seen[m] = true;
          checkDone();
          render();
        });
      }
    }

    render();
  };
})();
