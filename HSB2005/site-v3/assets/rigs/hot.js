/* Hot Topics: AI/ML/DL, Zero Trust vs Perimeter, IoT/Edge/Blockchain/Green IT */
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

  /* =====================================================================
   * 1. hot-ai-stack: Mâm xoay đồng tâm AI → ML → Deep Learning & Ứng dụng
   * ===================================================================== */
  window.HSB_RIGS['hot-ai-stack'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var LAYERS = {
      ai: { lbl: 'AI (Trí tuệ nhân tạo)', desc: 'Lớp bao trùm lớn nhất: mọi hệ thống mô phỏng trí tuệ con người, gồm ANI chuyên biệt (hiện nay) và AGI tổng quát (tương lai).' },
      ml: { lbl: 'Machine Learning (Học máy)', desc: 'Nhánh con của AI: thuật toán tự học quy luật từ dữ liệu mẫu thay vì phải lập trình thủ công từng điều kiện.' },
      dl: { lbl: 'Deep Learning (Học sâu)', desc: 'Lõi của Học máy: mạng nơ-ron nhân tạo nhiều lớp xử lý tốt ảnh, âm thanh và ngôn ngữ tự nhiên khối lượng lớn.' }
    };
    var APPS = {
      nlp: { lbl: 'NLP', desc: 'Xử lý ngôn ngữ tự nhiên (NLP): giúp máy hiểu, dịch thuật và trò chuyện bằng ngôn ngữ con người.' },
      cv: { lbl: 'Thị giác (CV)', desc: 'Thị giác máy tính (Computer Vision): nhận diện khuôn mặt, biển báo giao thông và chẩn đoán hình ảnh y khoa.' },
      robo: { lbl: 'Robotics', desc: 'Robotics kết hợp cảm biến, AI và cơ cấu cơ khí để tự động hóa sản xuất, kho vận và phẫu thuật.' }
    };
    var st = {
      layer: 'ai',
      app: 'nlp',
      seenL: { ai: true },
      seenA: { nlp: true },
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && Object.keys(st.seenL).length >= 2 && Object.keys(st.seenA).length >= 2) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 45, elevation: 31 });
      var P = P0.fit([[-98, -48, -6], [98, 52, 50]], 360, 218, 14);
      var items = [];
      addBase(items, ISO, P, -92, -44, 184, 90, 6.5);

      // Left-Center: 3 Concentric Stepped Turntable Drums (AI -> ML -> DL)
      var cx = -28, cy = 0;
      items.push({ d: P.depth(cx, cy, 10) + 2, svg: ISO.cyl(P, cx, cy, 6.5, 40, 8, { tone: st.layer === 'ai' ? 'blue' : 'mid', knurl: 20, rings: 1, steps: 28, data: { layer: 'ai' }, cursor: true }) });
      items.push({ d: P.depth(cx, cy, 19) + 10, svg: ISO.cyl(P, cx, cy, 14.5, 27, 9, { tone: st.layer === 'ml' ? 'blue' : 'hi', knurl: 16, steps: 24, data: { layer: 'ml' }, cursor: true }) });
      items.push({ d: P.depth(cx, cy, 29) + 18, svg: ISO.cyl(P, cx, cy, 23.5, 14, 10, { tone: st.layer === 'dl' ? 'ok' : 'lit', knurl: 12, steps: 20, topLabel: 'DL', labelSize: 7.4, data: { layer: 'dl' }, cursor: true }) });
      items.push({ d: P.depth(cx - 28, cy + 28, 15) + 12, svg: ISO.faceText(P, cx - 28, cy + 28, 15, 'AI', { size: 7, tone: st.layer === 'ai' ? 'blue' : 'mid' }) });
      items.push({ d: P.depth(cx - 17, cy + 16, 24) + 16, svg: ISO.faceText(P, cx - 17, cy + 16, 24, 'ML', { size: 7, tone: st.layer === 'ml' ? 'blue' : 'hi' }) });

      // Right: 3 Application Output Modules wired to the turntable
      var appPos = [
        { id: 'nlp', y: -28, lbl: 'NLP' },
        { id: 'cv', y: -2, lbl: 'VISION' },
        { id: 'robo', y: 24, lbl: 'ROBOT' }
      ];
      for (var i = 0; i < appPos.length; i++) {
        var ap = appPos[i];
        var isA = st.app === ap.id;
        items.push({
          d: P.depth(58, ap.y, 14) + 8,
          svg: ISO.box(P, 38, ap.y - 10, 6.5, 42, 20, 14, { tone: isA ? 'ok' : 'hi', bevel: 1.2, topLabel: ap.lbl, labelSize: 6.8, data: { app: ap.id }, cursor: true })
        });
        items.push({
          d: P.depth(24, ap.y, 13) + 4,
          svg: ISO.wire(P, [[cx + 32, ap.y * 0.4, 14], [24, ap.y, 14], [38, ap.y, 14]], { tone: isA ? 'ok' : 'lo', flow: isA, dotR: 1.8 })
        });
      }

      var readout = LAYERS[st.layer].lbl + ' → ' + APPS[st.app].lbl;
      var fbTxt = LAYERS[st.layer].desc + ' Ứng dụng đang chọn: ' + APPS[st.app].desc;

      var controls = '<div class="im-controls"><p class="im-ctrl-label">1. Chọn tầng công nghệ lồng nhau (AI ⊃ ML ⊃ DL)</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (st.layer === 'ai' ? ' is-active' : '') + '" data-layer="ai">AI (Bao trùm)</button>' +
        '<button type="button" class="im-pill' + (st.layer === 'ml' ? ' is-active' : '') + '" data-layer="ml">Machine Learning</button>' +
        '<button type="button" class="im-pill' + (st.layer === 'dl' ? ' is-good' : '') + '" data-layer="dl">Deep Learning</button>' +
      '</div><p class="im-ctrl-label">2. Chọn đầu ra ứng dụng thực tế</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (st.app === 'nlp' ? ' is-good' : '') + '" data-app="nlp">NLP (Ngôn ngữ)</button>' +
        '<button type="button" class="im-pill' + (st.app === 'cv' ? ' is-good' : '') + '" data-app="cv">Thị giác (CV)</button>' +
        '<button type="button" class="im-pill' + (st.app === 'robo' ? ' is-good' : '') + '" data-app="robo">Robotics</button>' +
      '</div></div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 12.1',
        title: 'MÂM XOAY ĐỒNG TÂM AI · ML · DEEP LEARNING',
        hint: 'Chạm từng vòng tầng và khối ứng dụng',
        readout: readout,
        viewBox: '0 0 360 218',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback is-ok">' + ISO.esc(fbTxt) + '</div>'
      });

      var lBtns = container.querySelectorAll('[data-layer]');
      for (var a = 0; a < lBtns.length; a++) {
        lBtns[a].addEventListener('click', function () {
          st.layer = this.getAttribute('data-layer');
          st.seenL[st.layer] = true;
          checkDone();
          render();
        });
      }
      var aBtns = container.querySelectorAll('[data-app]');
      for (var b = 0; b < aBtns.length; b++) {
        aBtns[b].addEventListener('click', function () {
          st.app = this.getAttribute('data-app');
          st.seenA[st.app] = true;
          checkDone();
          render();
        });
      }
    }

    render();
  };

  /* =====================================================================
   * 2. hot-zerotrust-gate: HERO Cổng kiểm soát Zero Trust vs Tường thành cũ
   * ===================================================================== */
  window.HSB_RIGS['hot-zerotrust-gate'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var PROBES = [
      { id: 'ransom', lbl: 'Ransomware (Di chuyển ngang)', stopGate: 1, safe: false, name: 'Ransomware từ máy bị nhiễm' },
      { id: 'priv', lbl: 'Tài khoản vượt quyền', stopGate: 2, safe: false, name: 'Truy cập trái phép vượt thẩm quyền' },
      { id: 'ok', lbl: 'Người dùng hợp lệ', stopGate: 3, safe: true, name: 'Yêu cầu hợp lệ đã xác minh' }
    ];
    var st = {
      zt: false,         // false: Legacy Perimeter Wall, true: Zero Trust
      probe: 'ransom',
      seenPeri: true,
      seenZtBlock: false,
      seenValid: false,
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && st.seenPeri && st.seenZtBlock) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var pr = PROBES[0];
      for (var i = 0; i < PROBES.length; i++) if (PROBES[i].id === st.probe) pr = PROBES[i];

      var blocked = st.zt && !pr.safe;
      var breach = !st.zt && !pr.safe;

      var P0 = ISO.proj({ azimuth: 42, elevation: 29 });
      var P = P0.fit([[-106, -50, -8], [108, 54, 56]], 360, 226, 13);
      var items = [];
      addBase(items, ISO, P, -98, -44, 196, 92, 6.5);

      // Corridor track rails along center
      items.push({ d: P.depth(0, 0, 8), svg: ISO.box(P, -90, -10, 6.5, 148, 22, 3, { tone: 'mid', groove: 1.5 }) });

      // 3 Sequential Checkpoint Gates: Gate 0 (Outer Perimeter / MFA), Gate 1 (Device Health / IDS), Gate 2 (Least Privilege)
      var gates = [
        { x: -56, lbl: 'MFA', activeInPeri: true },
        { x: -16, lbl: 'THIẾT BỊ', activeInPeri: false },
        { x: 24, lbl: 'QUYỀN', activeInPeri: false }
      ];
      for (var gi = 0; gi < gates.length; gi++) {
        var g = gates[gi];
        var armed = st.zt || g.activeInPeri;
        var isStop = blocked && pr.stopGate === gi;
        var gTone = isStop ? 'ok' : (armed ? 'blue' : 'lo');
        // Back & front gate stanchions
        items.push({ d: P.depth(g.x, -16, 20), svg: ISO.box(P, g.x - 3, -18, 6.5, 6, 5, 30, { tone: armed ? 'mid' : 'lo' }) });
        items.push({ d: P.depth(g.x, 14, 20) + 8, svg: ISO.box(P, g.x - 3, 12, 6.5, 6, 5, 30, { tone: armed ? 'mid' : 'lo' }) });
        // Overhead gate bridge
        items.push({ d: P.depth(g.x, -1, 37) + 12, svg: ISO.box(P, g.x - 4, -18, 34, 8, 35, 5, { tone: gTone, topLabel: g.lbl, labelSize: 6 }) });
        // Barrier arm: lowered across track when armed & blocking, lifted high when disabled in Perimeter mode
        if (armed) {
          var bz = isStop ? 10 : 25;
          items.push({ d: P.depth(g.x, 0, bz + 4) + 14, svg: ISO.box(P, g.x - 2, -10, bz, 4, 22, 8, { tone: isStop ? 'ok' : 'blue' }) });
        } else {
          // Open gap indicator in legacy perimeter model
          items.push({ d: P.depth(g.x, 22, 8), svg: ISO.faceText(P, g.x, 22, 7.2, 'MỞ TỰ DO', { size: 5.8, tone: 'err' }) });
        }
      }

      // Packet / Actor block moving through corridor
      var px = blocked ? (gates[pr.stopGate].x - 16) : 48;
      var pTone = pr.safe ? 'ok' : 'err';
      items.push({ d: P.depth(-84, 1, 13) + 4, svg: ISO.box(P, -92, -7, 9.5, 14, 16, 8, { tone: 'mid', topLabel: 'IN', labelSize: 6.2 }) });
      items.push({ d: P.depth(px, 1, 15) + 20, svg: ISO.box(P, px - 7, -6, 9.8, 14, 14, 10, { tone: pTone, bevel: 1, topLabel: pr.safe ? 'OK' : 'ATK', labelSize: 6.5 }) });
      // Path wire from IN to current packet position
      items.push({ d: P.depth((px - 78) / 2, 1, 11) + 6, svg: ISO.wire(P, [[-78, 1, 12], [px - 7, 1, 12]], { tone: pTone, flow: true, dotR: 1.9 }) });

      // Right Side: Core Data Vault + Security Dial
      items.push({
        d: P.depth(76, -8, 22) + 6,
        svg: ISO.box(P, 58, -28, 6.5, 34, 38, 32, { tone: breach ? 'err' : (pr.safe ? 'ok' : 'hi'), bevel: 1.6, groove: 16, screws: true, topLabel: breach ? 'BỊ LÂY' : 'CSDL LÕI', labelSize: 6.8 })
      });
      items.push({ d: P.depth(76, 26, 13) + 14, svg: ISO.cyl(P, 76, 26, 6.5, 11.5, 5, { tone: 'hi', knurl: 12, steps: 20 }) });
      items.push({ d: P.depth(76, 26, 16) + 18, svg: ISO.dial(P, 76, 26, 11.7, 10.5, st.zt ? 0.94 : 0.28, { tone: st.zt ? 'ok' : 'err', ticks: 8, label: 'ZT' }) });

      var readout = st.zt
        ? (blocked ? ('ZERO TRUST: Chặn tại Trạm ' + (pr.stopGate + 1)) : 'ZERO TRUST: Đủ 3/3 trạm xác minh')
        : (breach ? 'TƯỜNG THÀNH CŨ: Lọt sâu vào lõi' : 'Tường thành cũ: Chỉ kiểm tra 1 cửa ngoài');

      var fbCls = breach ? 'is-err' : 'is-ok';
      var fbTxt = breach
        ? (pr.name + ' vượt qua cửa ngoài rồi đi tự do vào CSDL lõi vì mô hình tường thành cũ tin mặc định mạng nội bộ. Bật Zero Trust để chặn.')
        : blocked
        ? ('Zero Trust (Không tin mặc định, luôn xác minh) lập tức chặn ' + pr.name + ' ngay tại Trạm ' + (pr.stopGate + 1) + ' (' + gates[pr.stopGate].lbl + '), không cho lây lan ngang.')
        : 'Yêu cầu hợp lệ vượt qua đủ 3 chốt MFA, kiểm tra thiết bị và quyền tối thiểu để truy cập CSDL lõi an toàn.';

      var controls = '<div class="im-controls"><p class="im-ctrl-label">1. Chọn kiến trúc an ninh</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (!st.zt ? ' is-danger' : '') + '" data-zt="0">Tường thành cũ (1 cửa)</button>' +
        '<button type="button" class="im-pill' + (st.zt ? ' is-good' : '') + '" data-zt="1">Bật Zero Trust (3 trạm)</button>' +
      '</div><p class="im-ctrl-label">2. Chạy thử gói xâm nhập / hợp lệ</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (st.probe === 'ransom' ? ' is-danger' : '') + '" data-pr="ransom">Ransomware</button>' +
        '<button type="button" class="im-pill' + (st.probe === 'priv' ? ' is-danger' : '') + '" data-pr="priv">Vượt quyền</button>' +
        '<button type="button" class="im-pill' + (st.probe === 'ok' ? ' is-active' : '') + '" data-pr="ok">Người dùng hợp lệ</button>' +
      '</div></div>';

      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (st.seenPeri ? ' is-done' : '') + '">' + (st.seenPeri ? '✓' : '○') + ' Quan sát lỗ hổng di chuyển ngang của mô hình Tường thành cũ</div>' +
        '<div class="im-step' + (st.seenZtBlock ? ' is-done' : '') + '">' + (st.seenZtBlock ? '✓' : '○') + ' Bật Zero Trust để chặn đứng gói xâm nhập tại trạm nội bộ</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 12.2',
        title: 'CỔNG ZERO TRUST · XÁC MINH MỌI TRẠM',
        hint: 'So sánh Tường thành cũ và Zero Trust',
        readout: readout,
        viewBox: '0 0 360 226',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + fbCls + '">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var zBtns = container.querySelectorAll('[data-zt]');
      for (var a = 0; a < zBtns.length; a++) {
        zBtns[a].addEventListener('click', function () {
          st.zt = this.getAttribute('data-zt') === '1';
          if (!st.zt) st.seenPeri = true;
          if (st.zt && st.probe !== 'ok') st.seenZtBlock = true;
          checkDone();
          render();
        });
      }
      var pBtns = container.querySelectorAll('[data-pr]');
      for (var b = 0; b < pBtns.length; b++) {
        pBtns[b].addEventListener('click', function () {
          st.probe = this.getAttribute('data-pr');
          if (st.zt && st.probe !== 'ok') st.seenZtBlock = true;
          if (st.probe === 'ok') st.seenValid = true;
          checkDone();
          render();
        });
      }
    }

    render();
  };

  /* =====================================================================
   * 3. hot-iot-edge-rig: Cảm biến IoT → Edge (2ms) → Blockchain & Green IT
   * ===================================================================== */
  window.HSB_RIGS['hot-iot-edge-rig'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var st = {
      mode: 'edge',  // edge | tamper | green
      seen: { edge: true, tamper: false, green: false },
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && st.seen.edge && st.seen.tamper && st.seen.green) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 44, elevation: 30 });
      var P = P0.fit([[-98, -48, -6], [98, 52, 48]], 360, 220, 14);
      var items = [];
      addBase(items, ISO, P, -92, -44, 184, 90, 6.5);

      var mEdge = st.mode === 'edge';
      var mTamper = st.mode === 'tamper';
      var mGreen = st.mode === 'green';

      // Left: 3 IoT Sensor Pods (Temp, Vibration, Power)
      var pods = [
        { y: -26, lbl: 'T°' },
        { y: 0, lbl: 'HZ' },
        { y: 26, lbl: 'KW' }
      ];
      for (var i = 0; i < pods.length; i++) {
        var py = pods[i].y;
        items.push({ d: P.depth(-72, py, 12), svg: ISO.cyl(P, -72, py, 6.5, 9.5, 11, { tone: mEdge ? 'ok' : 'hi', knurl: 10, steps: 18, topLabel: pods[i].lbl, labelSize: 6.5 }) });
        items.push({ d: P.depth(-46, py * 0.5, 12) + 2, svg: ISO.wire(P, [[-62, py, 12], [-30, 0, 12]], { tone: mEdge ? 'ok' : 'blue', flow: mEdge || mGreen, dotR: 1.7 }) });
      }

      // Center: Edge Computing Gateway + Digital Twin mini model
      items.push({ d: P.depth(-12, 0, 16) + 6, svg: ISO.box(P, -30, -18, 6.5, 36, 36, 18, { tone: mEdge || mGreen ? 'ok' : 'mid', bevel: 1.4, screws: true, topLabel: 'EDGE 2ms', labelSize: 6.6 }) });
      items.push({ d: P.depth(-12, 0, 28) + 12, svg: ISO.box(P, -22, -10, 24.5, 20, 20, 7, { tone: 'blue', topLabel: 'TWIN', labelSize: 6.2 }) });

      // Right-Back: 3-Block Chained Blockchain Ledger
      var bx0 = 24;
      for (var bi = 0; bi < 3; bi++) {
        var bx = bx0 + bi * 21;
        var bad = mTamper && bi >= 1;
        var bTone = mTamper ? (bi === 0 ? 'err' : 'err') : 'hi';
        items.push({ d: P.depth(bx + 8, -22, 14) + 8, svg: ISO.box(P, bx, -32, 6.5, 16, 20, 14, { tone: bTone, bevel: 1, topLabel: 'B' + (bi + 1), labelSize: 6.5 }) });
        if (bi < 2) {
          items.push({ d: P.depth(bx + 18, -22, 13) + 6, svg: ISO.wire(P, [[bx + 16, -22, 13], [bx + 21, -22, 13]], { tone: bad || mTamper ? 'err' : 'ok', dashed: mTamper, dotR: 1.6 }) });
        }
      }
      // Wire Edge -> Blockchain
      items.push({ d: P.depth(15, -16, 13) + 4, svg: ISO.wire(P, [[6, -8, 14], [24, -22, 14]], { tone: mTamper ? 'err' : 'blue', flow: !mTamper, dotR: 1.8 }) });

      // Right-Front: Green IT Energy Dial Gauge
      items.push({ d: P.depth(54, 18, 12) + 10, svg: ISO.box(P, 34, 2, 6.5, 42, 32, 8, { tone: mGreen ? 'ok' : 'mid', bevel: 1.2, screws: true }) });
      items.push({ d: P.depth(55, 18, 17) + 14, svg: ISO.cyl(P, 55, 18, 14.5, 11.5, 4, { tone: 'hi', knurl: 12, steps: 20 }) });
      items.push({ d: P.depth(55, 18, 20) + 18, svg: ISO.dial(P, 55, 18, 18.7, 10.5, mGreen ? 0.30 : 0.84, { tone: mGreen ? 'ok' : 'err', ticks: 8, label: 'PWR' }) });

      var readout = mEdge ? 'IoT → Edge: Độ trễ 2 ms · Digital Twin đồng bộ'
        : mTamper ? 'Blockchain: Phát hiện sửa B1 làm gãy mã băm'
        : 'Green IT: Giảm tiêu thụ điện 84% → 30%';

      var fbCls = mTamper ? 'is-err' : 'is-ok';
      var fbTxt = mEdge
        ? 'Điện toán biên (Edge Computing) xử lý dữ liệu cảm biến IoT ngay gần nguồn (2 ms) và cập nhật bản sao số Digital Twin tức thì.'
        : mTamper
        ? 'Trong Blockchain, mỗi khối chứa mã băm của khối trước. Sửa lén khối B1 lập tức làm gãy dây liên kết sang B2 và B3 nên bị phát hiện ngay.'
        : 'CNTT xanh (Green IT) tối ưu năng lượng máy chủ, ảo hóa và tái chế thiết bị để cắt giảm điện năng và khí thải carbon.';

      var controls = '<div class="im-controls"><p class="im-ctrl-label">Chạy thử 3 trụ cột Công nghiệp 4.0 & CNTT xanh</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (mEdge ? ' is-good' : '') + '" data-m="edge">IoT → Edge (2 ms)</button>' +
        '<button type="button" class="im-pill' + (mTamper ? ' is-danger' : '') + '" data-m="tamper">Thử sửa Blockchain</button>' +
        '<button type="button" class="im-pill' + (mGreen ? ' is-good' : '') + '" data-m="green">Bật chế độ Green IT</button>' +
      '</div></div>';

      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (st.seen.edge ? ' is-done' : '') + '">' + (st.seen.edge ? '✓' : '○') + ' Xử lý tín hiệu IoT tức thì tại trạm Edge & Digital Twin</div>' +
        '<div class="im-step' + (st.seen.tamper ? ' is-done' : '') + '">' + (st.seen.tamper ? '✓' : '○') + ' Thử sửa khối B1 để thấy tính bất biến của Blockchain</div>' +
        '<div class="im-step' + (st.seen.green ? ' is-done' : '') + '">' + (st.seen.green ? '✓' : '○') + ' Bật chế độ Green IT giảm tải điện năng trên đồng hồ</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 12.3',
        title: 'IOT · EDGE · BLOCKCHAIN · GREEN IT',
        hint: 'Chạm từng kịch bản 4.0 bên dưới',
        readout: readout,
        viewBox: '0 0 360 220',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + fbCls + '">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var btns = container.querySelectorAll('[data-m]');
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener('click', function () {
          st.mode = this.getAttribute('data-m');
          st.seen[st.mode] = true;
          checkDone();
          render();
        });
      }
    }

    render();
  };
})();
