/* Chương 8: Bảo mật & Đạo đức số (Malware, Pin-Tumbler Firewall Lock, Crypto/UPS) */
(function () {
  'use strict';
  window.HSB_RIGS = window.HSB_RIGS || {};

  function addBench(items, ISO, P, x, y, w, d, h) {
    var cs = [[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + d - 12], [x + w - 12, y + d - 12]];
    for (var i = 0; i < cs.length; i++) {
      items.push({ d: -6000 + P.depth(cs[i][0], cs[i][1], -6), svg: ISO.cyl(P, cs[i][0], cs[i][1], -6, 6, 6, { tone: 'lo', steps: 16 }) });
    }
    items.push({ d: -4500, svg: ISO.box(P, x, y, 0, w, d, h, { tone: 'lo', bevel: 2.2, groove: h * 0.5, screws: true, halo: true }) });
    items.push({ d: -4200, svg: ISO.ticks(P, x + 16, y + d - 9, h, w - 32, 20, { axis: 'x', size: 2.2, every: 5, tone: 'mid' }) });
  }

  /* =====================================================================
   * 1. ch8-malware-rig: Bàn cách ly Mã độc & Cổng quét Antivirus
   * ===================================================================== */
  window.HSB_RIGS['ch8-malware-rig'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var MAL = {
      virus: { name: 'Virus', desc: 'Virus gắn vào tệp chương trình sạch và chỉ lây lan khi người dùng mở tệp đó.', target: 'app' },
      worm: { name: 'Worm (Sâu)', desc: 'Worm tự nhân bản liên tục qua đường mạng mà không cần tệp vật chủ hay thao tác mở tệp.', target: 'net' },
      trojan: { name: 'Trojan', desc: 'Trojan ngụy trang thành phần mềm hữu ích để lừa người dùng cài rồi mở cửa hậu (back door).', target: 'door' },
      rootkit: { name: 'Rootkit', desc: 'Rootkit ẩn sâu dưới tầng lõi hệ điều hành để che giấu sự hiện diện khỏi công cụ thông thường.', target: 'os' }
    };
    var st = {
      pick: 'virus',
      cleaned: false,
      seen: { virus: true, worm: false, trojan: false, rootkit: false },
      ranScan: false,
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      var cnt = (st.seen.virus ? 1 : 0) + (st.seen.worm ? 1 : 0) + (st.seen.trojan ? 1 : 0) + (st.seen.rootkit ? 1 : 0);
      if (!st.solved && cnt >= 2 && st.ranScan) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 45, elevation: 31 });
      var P = P0.fit([[-98, -48, -6], [98, 52, 54]], 360, 220, 14);
      var items = [];
      addBench(items, ISO, P, -92, -44, 184, 90, 6.5);

      var m = MAL[st.pick];
      var hit = function (t) { return !st.cleaned && m.target === t; };

      // Left: Host System Chassis (OS Kernel, App File, Network Port, Backdoor)
      items.push({ d: P.depth(-42, -6, 9), svg: ISO.box(P, -80, -34, 6.5, 76, 62, 5, { tone: hit('os') ? 'err' : 'mid', bevel: 1.5, screws: true }) });
      // OS Core block
      items.push({ d: P.depth(-60, -14, 15) + 4, svg: ISO.box(P, -72, -26, 11.5, 28, 22, 8, { tone: hit('os') ? 'err' : 'hi', topLabel: 'OS CORE', labelSize: 6.4 }) });
      // Host App File
      items.push({ d: P.depth(-24, -14, 15) + 4, svg: ISO.box(P, -36, -26, 11.5, 24, 22, 8, { tone: hit('app') ? 'err' : 'hi', topLabel: 'APP.EXE', labelSize: 6.4 }) });
      // Network NIC Port
      items.push({ d: P.depth(-60, 14, 15) + 4, svg: ISO.box(P, -72, 4, 11.5, 28, 18, 7, { tone: hit('net') ? 'err' : 'mid', topLabel: 'NET PORT', labelSize: 6.2 }) });
      // Backdoor Gate
      items.push({ d: P.depth(-24, 14, 15) + 4, svg: ISO.box(P, -36, 4, 11.5, 24, 18, 7, { tone: hit('door') ? 'err' : 'mid', topLabel: 'PORT 444', labelSize: 6.2 }) });

      // Malware payload block sitting on target (or moved into Quarantine Vault if cleaned)
      if (!st.cleaned) {
        var pos = { app: [-24, -15, 20], net: [-58, 13, 19], door: [-24, 13, 19], os: [-58, -15, 20] }[m.target];
        items.push({ d: P.depth(pos[0], pos[1], pos[2] + 4) + 18, svg: ISO.box(P, pos[0] - 6, pos[1] - 5, pos[2], 12, 10, 7, { tone: 'err', topLabel: 'MAL', labelSize: 6.2 }) });
        if (m.target === 'net') {
          items.push({ d: P.depth(-30, 34, 12) + 8, svg: ISO.wire(P, [[-58, 22, 14], [-58, 38, 10], [18, 38, 10]], { tone: 'err', flow: true, dotR: 2 }) });
        }
      }

      // Antivirus Scanner Gantry (Arch spanning the host bay)
      var gx = st.cleaned ? -22 : -76;
      items.push({ d: P.depth(gx, -34, 20) + 6, svg: ISO.box(P, gx - 3, -36, 11.5, 6, 5, 28, { tone: st.cleaned ? 'ok' : 'mid' }) });
      items.push({ d: P.depth(gx, 26, 20) + 14, svg: ISO.box(P, gx - 3, 25, 11.5, 6, 5, 28, { tone: st.cleaned ? 'ok' : 'mid' }) });
      items.push({ d: P.depth(gx, -4, 41) + 20, svg: ISO.box(P, gx - 3, -36, 38, 6, 66, 5, { tone: st.cleaned ? 'ok' : 'lit', topLabel: 'AV', labelSize: 6.5 }) });

      // Right: Quarantine Vault Box
      items.push({ d: P.depth(54, -4, 18), svg: ISO.box(P, 30, -26, 6.5, 48, 46, 24, { tone: st.cleaned ? 'ok' : 'mid', bevel: 1.5, groove: 12, screws: true, topLabel: st.cleaned ? 'CÁCH LY' : 'KÉT CÁCH LY', labelSize: 6.8 }) });
      items.push({ d: P.depth(54, 24, 14) + 12, svg: ISO.cyl(P, 54, 21, 14, 5, 4, { tone: st.cleaned ? 'ok' : 'hi', knurl: 10, steps: 16 }) });
      // Cable from Host Bay to Quarantine Vault
      items.push({ d: P.depth(12, 0, 10) + 4, svg: ISO.wire(P, [[-4, 0, 12], [30, 0, 12]], { tone: st.cleaned ? 'ok' : 'lo', flow: st.cleaned, dotR: 2 }) });

      var readout = st.cleaned ? ('Antivirus: Đã cách ly ' + m.name) : ('Phát hiện: ' + m.name);
      var controls = '<div class="im-controls"><p class="im-ctrl-label">Chọn mẫu mã độc để quan sát đường xâm nhập rồi quét cách ly</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (st.pick === 'virus' ? ' is-danger' : '') + '" data-mal="virus">Virus</button>' +
        '<button type="button" class="im-pill' + (st.pick === 'worm' ? ' is-danger' : '') + '" data-mal="worm">Worm</button>' +
        '<button type="button" class="im-pill' + (st.pick === 'trojan' ? ' is-danger' : '') + '" data-mal="trojan">Trojan</button>' +
        '<button type="button" class="im-pill' + (st.pick === 'rootkit' ? ' is-danger' : '') + '" data-mal="rootkit">Rootkit</button>' +
      '</div><button type="button" class="im-btn' + (st.cleaned ? ' is-primary' : '') + '" data-scan="1">' + (st.cleaned ? 'Đã cách ly an toàn (Chọn mẫu khác)' : 'Quét và cách ly bằng Antivirus') + '</button></div>';

      var fbTxt = st.cleaned ? ('Trình quét Antivirus đã cô lập ' + m.name + ' vào két cách ly (Quarantine), bảo vệ an toàn hệ thống.') : m.desc;

      container.innerHTML = ISO.plate({
        fig: 'Fig 8.1',
        title: 'MÃ ĐỘC · KÉT CÁCH LY ANTIVIRUS',
        hint: 'Chọn mẫu mã độc và bấm quét',
        readout: readout,
        viewBox: '0 0 360 220',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + (st.cleaned ? 'is-ok' : 'is-err') + '">' + ISO.esc(fbTxt) + '</div>'
      });

      var mBtns = container.querySelectorAll('[data-mal]');
      for (var i = 0; i < mBtns.length; i++) {
        mBtns[i].addEventListener('click', function () {
          st.pick = this.getAttribute('data-mal');
          st.seen[st.pick] = true;
          st.cleaned = false;
          checkDone();
          render();
        });
      }
      var sBtn = container.querySelector('[data-scan]');
      if (sBtn) sBtn.addEventListener('click', function () {
        st.cleaned = true;
        st.ranScan = true;
        checkDone();
        render();
      });
    }

    render();
  };

  /* =====================================================================
   * 2. ch8-firewall-lock: HERO Ổ khóa chốt bi (Pin-Tumbler Firewall Lock)
   * ===================================================================== */
  window.HSB_RIGS['ch8-firewall-lock'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var PINS = [
      { id: 'fw', short: 'Tường lửa', full: 'Chốt 1: Tường lửa (Firewall)', blocks: 'dos' },
      { id: 'av', short: 'Antivirus', full: 'Chốt 2: Antivirus / IDS', blocks: 'trojan' },
      { id: 'mfa', short: '2FA', full: 'Chốt 3: Xác thực 2 lớp (2FA)', blocks: 'spoof' },
      { id: 'wpa', short: 'Mã hóa', full: 'Chốt 4: Mã hóa WPA2 / TLS', blocks: 'sniff' }
    ];
    var PROBES = [
      { id: 'dos', label: 'Thử DoS/Botnet', need: 'fw', name: 'Gói tấn công DoS/Botnet' },
      { id: 'trojan', label: 'Thử Trojan', need: 'av', name: 'Gói chứa mã độc Trojan' },
      { id: 'spoof', label: 'Thử giả mạo', need: 'mfa', name: 'Đăng nhập giả mạo mật khẩu' },
      { id: 'legit', label: 'Gói hợp lệ', need: null, name: 'Gói người dùng hợp lệ' }
    ];

    var st = {
      pins: { fw: false, av: true, mfa: false, wpa: true },
      probe: 'dos',
      blockedCount: 0,
      blockedSet: {},
      testedLegit: false,
      solved: !!(ctx && ctx.solved)
    };

    function evalProbe() {
      var pr = PROBES[0];
      for (var i = 0; i < PROBES.length; i++) if (PROBES[i].id === st.probe) pr = PROBES[i];
      if (!pr.need) return { pr: pr, status: 'pass', stopIdx: 4 };
      var pIdx = 0;
      for (var j = 0; j < PINS.length; j++) if (PINS[j].id === pr.need) pIdx = j;
      if (st.pins[pr.need]) return { pr: pr, status: 'blocked', stopIdx: pIdx };
      return { pr: pr, status: 'breach', stopIdx: 4 };
    }

    function checkDone() {
      var ev = evalProbe();
      if (ev.status === 'blocked') st.blockedSet[ev.pr.id] = true;
      if (ev.status === 'pass') st.testedLegit = true;
      var blockedKeys = Object.keys(st.blockedSet).length;
      var allArmed = st.pins.fw && st.pins.av && st.pins.mfa && st.pins.wpa;
      if (!st.solved && (blockedKeys >= 2 || (allArmed && (blockedKeys >= 1 || st.testedLegit)))) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var ev = evalProbe();
      var armedCount = 0;
      for (var ai = 0; ai < PINS.length; ai++) if (st.pins[PINS[ai].id]) armedCount++;

      var P0 = ISO.proj({ azimuth: 42, elevation: 29 });
      var P = P0.fit([[-108, -50, -8], [108, 52, 62]], 360, 228, 13);
      var items = [];
      addBench(items, ISO, P, -100, -44, 200, 90, 7);

      // --- Cutaway Pin-Tumbler Lock Casing (Back wall + lower cylinder bed) ---
      var lx = -58, ly = -24, lw = 112, ld = 34;
      // Back lock housing spine (tall cutaway frame behind the 4 pins)
      items.push({ d: P.depth(lx + lw / 2, ly + 4, 28), svg: ISO.box(P, lx, ly, 7, lw, 10, 44, { tone: 'mid', bevel: 1.4, groove: 22, screws: true }) });
      // Lower lock plug barrel (cylinder plug sitting at z=7..21)
      items.push({ d: P.depth(lx + lw / 2, ly + 22, 13), svg: ISO.box(P, lx, ly + 10, 7, lw, 24, 14, { tone: 'hi', bevel: 1.2, groove: 7 }) });
      // Shear line brass strip along front face of plug
      items.push({ d: P.depth(lx + lw / 2, ly + 34, 21.5) + 4, svg: ISO.line(P, [lx, ly + 34, 21], [lx + lw, ly + 34, 21], { tone: 'lit', width: 1.4 }) });

      // Guide rails in front for incoming packet carriage
      items.push({ d: P.depth(0, 22, 9), svg: ISO.box(P, -92, 20, 7, 184, 4.5, 2.8, { tone: 'mid' }) });
      items.push({ d: P.depth(0, 32, 9), svg: ISO.box(P, -92, 31, 7, 184, 4.5, 2.8, { tone: 'mid' }) });

      // --- 4 Mechanical Pin-Tumbler Stacks (clickable!) ---
      var pinXs = [-42, -16, 10, 36];
      for (var pi = 0; pi < 4; pi++) {
        var pin = PINS[pi];
        var on = st.pins[pin.id];
        var px = pinXs[pi], py = ly + 22;
        var isHitPin = ev.status === 'blocked' && ev.stopIdx === pi;
        var pTone = isHitPin ? 'ok' : (on ? 'ok' : 'lo');
        var dropZ = on ? 18 : 30; // When ON (engaged), pin drops to shear line blocking bad packets

        // Chamber sleeve collar
        items.push({ d: P.depth(px, py, 36) + 2, svg: ISO.cyl(P, px, py, 26, 7.2, 22, { tone: 'lo', steps: 18, data: { pin: pin.id }, cursor: true }) });
        // Top cap screw + spring coil line
        items.push({ d: P.depth(px, py, 51) + 6, svg: ISO.cyl(P, px, py, 48, 7.6, 3.2, { tone: on ? 'ok' : 'mid', knurl: 10, steps: 18, data: { pin: pin.id }, cursor: true }) });
        items.push({ d: P.depth(px, py, 52) + 8, svg: ISO.screw(P, px, py, 51.3, 1.5) });
        // Spring wire connecting cap to driver pin
        items.push({ d: P.depth(px, py, 40) + 5, svg: ISO.wire(P, [[px, py, 48], [px - 2.5, py, 43], [px + 2.5, py, 38], [px, py, dropZ + 12]], { tone: on ? 'ok' : 'mid', ends: 'none', width: 1.1 }) });
        // Driver pin (upper cylinder)
        items.push({ d: P.depth(px, py, dropZ + 10) + 10, svg: ISO.cyl(P, px, py, dropZ + 4, 5.2, 9.5, { tone: pTone, rings: 1, steps: 18, data: { pin: pin.id }, cursor: true }) });
        // Key pin (lower engaged bolt sticking into packet path when ON)
        items.push({ d: P.depth(px, py, dropZ) + 12, svg: ISO.cyl(P, px, py, dropZ - 4, 4.6, 8, { tone: on ? 'lit' : 'mid', steps: 18, data: { pin: pin.id }, cursor: true }) });
        // Front barrier gate tab lowered onto rail when pin is ON
        if (on) {
          items.push({ d: P.depth(px, 24, 15) + 14, svg: ISO.box(P, px - 3, 17, 10, 6, 17, 8, { tone: isHitPin ? 'ok' : 'blue', data: { pin: pin.id }, cursor: true }) });
        }
        // Pin label on front rail
        items.push({ d: P.depth(px, 40, 8) + 2, svg: ISO.faceText(P, px, 40, 7.3, pin.short, { size: 6.8, tone: on ? 'ok' : 'mid' }) });
      }

      // --- Right Side: Protected Data Vault & Security Dial ---
      var vaultTone = ev.status === 'breach' ? 'err' : (ev.status === 'pass' ? 'ok' : 'hi');
      items.push({ d: P.depth(76, -6, 20), svg: ISO.box(P, 60, -24, 7, 32, 34, 28, { tone: vaultTone, bevel: 1.6, groove: 14, screws: true, topLabel: ev.status === 'breach' ? 'THỦNG' : 'DATA', labelSize: 7.2 }) });
      items.push({ d: P.depth(76, 26, 15) + 16, svg: ISO.cyl(P, 76, 26, 7, 11.5, 6, { tone: 'hi', knurl: 14, steps: 22 }) });
      items.push({ d: P.depth(76, 26, 19) + 20, svg: ISO.dial(P, 76, 26, 13.2, 10.5, armedCount / 4, { tone: armedCount === 4 ? 'ok' : (ev.status === 'breach' ? 'err' : 'blue'), ticks: 8, label: 'SEC' }) });

      // --- Incoming Packet Block on Rail ---
      var pktX = ev.status === 'blocked' ? (pinXs[ev.stopIdx] - 14) : 48;
      var pktTone = ev.status === 'pass' ? 'ok' : 'err';
      items.push({ d: P.depth(-84, 26, 13) + 4, svg: ISO.box(P, -92, 18, 9.8, 16, 16, 8, { tone: 'mid', topLabel: 'IN', labelSize: 6.5 }) });
      items.push({ d: P.depth(pktX, 26, 15) + 22, svg: ISO.box(P, pktX - 7, 20, 10, 14, 14, 10, { tone: pktTone, bevel: 1, topLabel: ev.status === 'pass' ? 'OK' : 'ATK', labelSize: 6.6 }) });
      // Signal trace wire from IN port to packet
      items.push({ d: P.depth((pktX - 76) / 2, 27, 12) + 10, svg: ISO.wire(P, [[-76, 27, 13], [pktX - 7, 27, 13]], { tone: pktTone, flow: true, dotR: 2 }) });

      var readout = ev.status === 'blocked'
        ? ('ĐÃ CHẶN tại ' + PINS[ev.stopIdx].short + ' (' + armedCount + '/4 chốt)')
        : ev.status === 'breach'
        ? ('CẢNH BÁO: LỌT KHO DỮ LIỆU (' + armedCount + '/4 chốt)')
        : ('GÓI HỢP LỆ VÀO KHO (' + armedCount + '/4 chốt)');

      var fbCls = ev.status === 'breach' ? 'is-err' : 'is-ok';
      var fbTxt = ev.status === 'blocked'
        ? (ev.pr.name + ' đã bị chặn đứng ngay tại ' + PINS[ev.stopIdx].full + ' trước khi chạm vào kho dữ liệu.')
        : ev.status === 'breach'
        ? (ev.pr.name + ' xuyên qua ổ khóa vì chốt bảo vệ tương ứng đang mở. Gạt chốt lên để chặn ngay.')
        : 'Gói tin hợp lệ vượt qua đầy đủ các chốt kiểm soát và truy cập kho dữ liệu an toàn.';

      var pinPills = '';
      for (var k = 0; k < PINS.length; k++) {
        var pk = PINS[k];
        pinPills += '<button type="button" class="im-pill' + (st.pins[pk.id] ? ' is-good' : '') + '" data-pin="' + pk.id + '">' + (st.pins[pk.id] ? '🔒 ' : '○ ') + pk.short + '</button>';
      }
      var probePills = '';
      for (var q = 0; q < PROBES.length; q++) {
        var pq = PROBES[q];
        var cls = st.probe === pq.id ? (pq.need ? ' is-danger' : ' is-active') : '';
        probePills += '<button type="button" class="im-pill' + cls + '" data-probe="' + pq.id + '">' + pq.label + '</button>';
      }

      var controls = '<div class="im-controls"><p class="im-ctrl-label">1. Gạt chốt bảo vệ (chạm chốt khóa hoặc nút)</p><div class="im-pills">' + pinPills + '</div>' +
        '<p class="im-ctrl-label">2. Gửi gói kiểm thử vào ổ khóa</p><div class="im-pills">' + probePills + '</div></div>';

      var blkN = Object.keys(st.blockedSet).length;
      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (blkN >= 2 ? ' is-done' : '') + '">' + (blkN >= 2 ? '✓' : '○') + ' Gạt chốt bảo vệ để chặn thành công ít nhất 2 loại tấn công (' + blkN + '/2)</div>' +
        '<div class="im-step' + (armedCount === 4 ? ' is-done' : '') + '">' + (armedCount === 4 ? '✓' : '○') + ' Kích hoạt đủ 4 chốt phòng thủ theo chiều sâu (' + armedCount + '/4)</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 8.2',
        title: 'Ổ KHÓA CHỐT BI · TƯỜNG LỬA 4 LỚP',
        hint: 'Gạt chốt bảo vệ và thử gửi gói tin',
        readout: readout,
        viewBox: '0 0 360 228',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + fbCls + '">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var pBtns = container.querySelectorAll('[data-pin]');
      for (var b = 0; b < pBtns.length; b++) {
        pBtns[b].addEventListener('click', function () {
          var id = this.getAttribute('data-pin');
          st.pins[id] = !st.pins[id];
          checkDone();
          render();
        });
      }
      var prBtns = container.querySelectorAll('[data-probe]');
      for (var c = 0; c < prBtns.length; c++) {
        prBtns[c].addEventListener('click', function () {
          st.probe = this.getAttribute('data-probe');
          checkDone();
          render();
        });
      }
    }

    render();
  };

  /* =====================================================================
   * 3. ch8-crypto-vault: Máy mã hóa, Chữ ký số và UPS/Backup
   * ===================================================================== */
  window.HSB_RIGS['ch8-crypto-vault'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var st = {
      encrypted: false,
      signed: false,
      powerCut: false,
      seen: { enc: false, sig: false, ups: false },
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && st.seen.enc && st.seen.sig && st.seen.ups) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 45, elevation: 30 });
      var P = P0.fit([[-96, -46, -6], [96, 50, 48]], 360, 218, 14);
      var items = [];
      addBench(items, ISO, P, -90, -42, 180, 86, 6.5);

      // Plaintext Input Tray
      items.push({ d: P.depth(-64, 6, 12), svg: ISO.box(P, -80, -10, 6.5, 32, 32, 9, { tone: 'hi', bevel: 1.2, topLabel: 'HSB2005', labelSize: 6.5 }) });

      // Central Cipher Rotor Chamber
      items.push({ d: P.depth(-12, -8, 18), svg: ISO.box(P, -34, -26, 6.5, 44, 40, 22, { tone: st.encrypted ? 'ok' : 'mid', bevel: 1.5, screws: true }) });
      items.push({ d: P.depth(-20, -6, 31) + 8, svg: ISO.cyl(P, -20, -6, 28.5, 8, 6, { tone: st.encrypted ? 'lit' : 'hi', knurl: 12, steps: 20 }) });
      items.push({ d: P.depth(-2, -6, 31) + 8, svg: ISO.cyl(P, -2, -6, 28.5, 8, 6, { tone: st.signed ? 'ok' : 'hi', knurl: 12, steps: 20 }) });
      items.push({ d: P.depth(-12, 20, 12) + 4, svg: ISO.box(P, -26, 16, 6.5, 28, 14, 7, { tone: st.encrypted ? 'ok' : 'lo', topLabel: st.encrypted ? '9F4A2C' : 'BẢN RÕ', labelSize: 6.6 }) });
      if (st.signed) {
        items.push({ d: P.depth(2, 23, 18) + 12, svg: ISO.cyl(P, 2, 23, 13.5, 5.5, 3.5, { tone: 'ok', topLabel: 'SIG', labelSize: 6 }) });
      }
      // Wire Plaintext -> Cipher -> Output
      items.push({ d: P.depth(-40, 6, 12) + 2, svg: ISO.wire(P, [[-48, 6, 11], [-34, 6, 11]], { tone: st.encrypted ? 'ok' : 'mid', flow: st.encrypted, dotR: 1.8 }) });

      // Right: UPS Battery Module + Backup Drive
      items.push({ d: P.depth(54, -12, 18), svg: ISO.box(P, 32, -30, 6.5, 46, 34, 24, { tone: st.powerCut ? 'ok' : 'mid', bevel: 1.4, groove: 12, screws: true, topLabel: 'UPS 100%', labelSize: 6.8 }) });
      items.push({ d: P.depth(54, 22, 13), svg: ISO.box(P, 34, 10, 6.5, 42, 24, 12, { tone: 'hi', bevel: 1, topLabel: 'BACKUP', labelSize: 6.6 }) });
      // Grid Power Cable (red dashed when power cut) + UPS Feed Wire (green when power cut)
      items.push({ d: P.depth(54, -36, 10), svg: ISO.wire(P, [[54, -40, 10], [54, -30, 14]], { tone: st.powerCut ? 'err' : 'blue', dashed: st.powerCut, flow: !st.powerCut, dotR: 2 }) });
      items.push({ d: P.depth(20, 10, 11) + 4, svg: ISO.wire(P, [[32, -6, 14], [20, -6, 14], [20, 20, 11], [34, 20, 11]], { tone: st.powerCut ? 'ok' : 'mid', flow: st.powerCut, dotR: 1.8 }) });

      var readout = st.powerCut ? 'Mất điện lưới · UPS giữ nguồn 100%'
        : (st.encrypted && st.signed) ? 'Mã hóa + Chữ ký số: Toàn vẹn'
        : st.encrypted ? 'Ciphertext: 9F4A2C (Đã mã hóa)'
        : st.signed ? 'Đã gắn Chữ ký số (Digital Signature)'
        : 'Chưa mã hóa · Nguồn điện lưới';

      var fbTxt = st.powerCut
        ? 'Khi mất điện đột ngột, bộ lưu điện UPS lập tức cấp pin dự phòng giúp lưu tệp và sao lưu (backup) an toàn trước khi tắt máy.'
        : st.signed && st.encrypted
        ? 'Mã hóa (Encryption) biến bản rõ thành bản mã khó đọc, còn Chữ ký số (Digital Signature) xác minh đúng danh tính người gửi.'
        : st.encrypted
        ? 'Bản rõ HSB2005 đã biến thành chuỗi mã hóa 9F4A2C nhờ khóa bí mật, ngăn kẻ nghe lén đọc trộm nội dung.'
        : 'Thử bật Mã hóa, gắn Chữ ký số và ngắt điện lưới để kiểm tra bộ lưu điện UPS.';

      var controls = '<div class="im-controls"><p class="im-ctrl-label">Kiểm tra bảo vệ dữ liệu và phần cứng</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (st.encrypted ? ' is-good' : '') + '" data-k="enc">' + (st.encrypted ? 'Đã mã hóa' : 'Bật mã hóa') + '</button>' +
        '<button type="button" class="im-pill' + (st.signed ? ' is-active' : '') + '" data-k="sig">' + (st.signed ? 'Đã ký số' : 'Gắn chữ ký số') + '</button>' +
        '<button type="button" class="im-pill' + (st.powerCut ? ' is-danger' : '') + '" data-k="ups">' + (st.powerCut ? 'Đang chạy pin UPS' : 'Ngắt điện thử UPS') + '</button>' +
      '</div></div>';

      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (st.seen.enc ? ' is-done' : '') + '">' + (st.seen.enc ? '✓' : '○') + ' Mã hóa bản rõ thành bản mã bằng khóa</div>' +
        '<div class="im-step' + (st.seen.sig ? ' is-done' : '') + '">' + (st.seen.sig ? '✓' : '○') + ' Xác thực nguồn gốc bằng Chữ ký số</div>' +
        '<div class="im-step' + (st.seen.ups ? ' is-done' : '') + '">' + (st.seen.ups ? '✓' : '○') + ' Ngắt điện lưới kiểm tra UPS bảo vệ bản sao lưu</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 8.3',
        title: 'MÃ HÓA · CHỮ KÝ SỐ · UPS BACKUP',
        hint: 'Thử đủ 3 tính năng bảo vệ bên dưới',
        readout: readout,
        viewBox: '0 0 360 218',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + ((st.encrypted || st.powerCut) ? 'is-ok' : 'is-info') + '">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var btns = container.querySelectorAll('[data-k]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          var k = this.getAttribute('data-k');
          if (k === 'enc') { st.encrypted = !st.encrypted; st.seen.enc = true; }
          if (k === 'sig') { st.signed = !st.signed; st.seen.sig = true; }
          if (k === 'ups') { st.powerCut = !st.powerCut; st.seen.ups = true; }
          checkDone();
          render();
        });
      }
    }

    render();
  };
})();
