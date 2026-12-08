/* Chương 9: Cơ sở dữ liệu (Tủ phân cấp dữ liệu, Cổng xác thực, Truy vấn QBE) */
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
   * 1. ch9-db-cabinet: HERO Tủ ngăn kéo Phân cấp Dữ liệu isometric (6 tầng)
   * ===================================================================== */
  window.HSB_RIGS['ch9-db-cabinet'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var TIERS = [
      { id: 'bit', lbl: 'Bit', h: 7, sample: '0 hoặc 1', desc: 'Đơn vị dữ liệu nhỏ nhất mà máy tính biểu diễn được (1 bit).' },
      { id: 'byte', lbl: 'Byte', h: 8, sample: "'A' = 01000001", desc: 'Gồm 8 bit ghép lại tạo thành một ký tự đơn lẻ như chữ cái hoặc chữ số.' },
      { id: 'field', lbl: 'Field', h: 9, sample: 'HoTen: "Lan"', desc: 'Trường (cột) là tập hợp ký tự mô tả một thuộc tính cụ thể của đối tượng.' },
      { id: 'record', lbl: 'Record', h: 10, sample: 'SV01 | Lan | 9.0', desc: 'Bản ghi (hàng) gom các trường liên quan mô tả trọn vẹn một đối tượng.' },
      { id: 'file', lbl: 'File / Bảng', h: 11, sample: 'Bảng SinhVien (500 hàng)', desc: 'Tệp dữ liệu (bảng) tập hợp các bản ghi có cùng cấu trúc trường.' },
      { id: 'db', lbl: 'Database', h: 13, sample: 'CSDL Trường học (nhiều bảng)', desc: 'Cơ sở dữ liệu gom nhiều bảng liên kết có tổ chức để tra cứu nhanh và giảm trùng lặp.' }
    ];
    var st = {
      openIdx: 0,
      seen: { 0: true },
      gigo: false,
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && Object.keys(st.seen).length >= 4) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 43, elevation: 28 });
      var P = P0.fit([[-92, -52, -8], [98, 66, 86]], 360, 232, 13);
      var items = [];
      addBase(items, ISO, P, -86, -46, 174, 96, 6.5);

      // Cabinet outer shell frame (left, back, right posts around drawers)
      var cx = -50, cy = -30, cw = 84, cd = 46;
      // Back cabinet wall
      items.push({ d: P.depth(cx + cw / 2, cy - 2, 42), svg: ISO.box(P, cx - 4, cy - 5, 6.5, cw + 8, 5, 68, { tone: 'mid', bevel: 1.2, screws: true }) });
      // Left steel side frame
      items.push({ d: P.depth(cx - 2, cy + cd / 2, 42), svg: ISO.box(P, cx - 4, cy, 6.5, 4, cd, 68, { tone: 'mid' }) });
      // Right vertical pillar + scale ticks
      items.push({ d: P.depth(cx + cw + 2, cy + 4, 42), svg: ISO.box(P, cx + cw, cy, 6.5, 5, 8, 68, { tone: 'hi', screws: true }) });
      // Top cornice cap plate with screws
      items.push({ d: P.depth(cx + cw / 2, cy + cd / 2, 77) + 40, svg: ISO.box(P, cx - 5, cy - 6, 74.5, cw + 10, cd + 8, 4.5, { tone: 'hi', bevel: 1.5, screws: true, topLabel: 'PHÂN CẤP DỮ LIỆU', labelSize: 6.8 }) });

      // 6 Drawers stacked bottom (tier 5 Database) to top (tier 0 Bit)
      var curZ = 8;
      var zCenters = [];
      for (var ti = TIERS.length - 1; ti >= 0; ti--) {
        var tier = TIERS[ti];
        var isOpen = st.openIdx === ti;
        var dy = isOpen ? 24 : 0;
        var dh = tier.h - 1.2;
        var dTone = st.gigo && isOpen ? 'err' : (isOpen ? 'ok' : (st.seen[ti] ? 'blue' : 'hi'));
        var depthBias = isOpen ? 30 : 0;

        // Drawer carcass box
        items.push({
          d: P.depth(cx + cw / 2, cy + dy + cd / 2, curZ + dh / 2) + depthBias,
          svg: ISO.box(P, cx + 1, cy + dy, curZ, cw - 2, cd, dh, { tone: dTone, bevel: 1, groove: dh * 0.5, data: { tier: ti }, cursor: true })
        });
        // Contents block revealed inside drawer when pulled out
        if (isOpen) {
          var cols = Math.min(4, ti + 1);
          var bw = (cw - 14) / cols;
          for (var ci = 0; ci < cols; ci++) {
            items.push({
              d: P.depth(cx + 8 + ci * bw + bw / 2, cy + dy + cd - 12, curZ + dh + 1) + depthBias + 6,
              svg: ISO.box(P, cx + 6 + ci * bw, cy + dy + cd - 20, curZ + dh - 2, bw - 3, 15, 3.6, { tone: st.gigo ? 'err' : 'lit', data: { tier: ti }, cursor: true })
            });
          }
        }
        // Front handle bar + label plate on near face of drawer
        items.push({
          d: P.depth(cx + cw / 2, cy + dy + cd + 2.5, curZ + dh / 2) + depthBias + 10,
          svg: ISO.box(P, cx + cw / 2 - 12, cy + dy + cd, curZ + dh * 0.3, 24, 3.5, Math.max(2.4, dh * 0.35), { tone: isOpen ? 'lit' : 'mid', data: { tier: ti }, cursor: true })
        });
        // Tier label beside right frame
        zCenters[ti] = curZ + dh / 2;
        curZ += tier.h;
      }

      // Right Side: Data Integrity Gauge & Specimen Monitor
      var activeZ = zCenters[st.openIdx] || 20;
      items.push({ d: P.depth(58, -8, 16), svg: ISO.box(P, 42, -26, 6.5, 38, 42, 16, { tone: st.gigo ? 'err' : 'mid', bevel: 1.4, screws: true }) });
      items.push({ d: P.depth(61, -6, 25) + 12, svg: ISO.cyl(P, 61, -6, 22.5, 11.5, 4.5, { tone: 'hi', knurl: 14, steps: 22 }) });
      items.push({ d: P.depth(61, -6, 28) + 16, svg: ISO.dial(P, 61, -6, 27.2, 10.5, (st.openIdx + 1) / 6, { tone: st.gigo ? 'err' : 'ok', ticks: 6, label: 'LVL' }) });
      // Wire connecting active drawer height to side monitor
      items.push({ d: P.depth(40, -4, activeZ) + 8, svg: ISO.wire(P, [[cx + cw + 5, cy + 6, activeZ], [48, cy + 6, activeZ], [48, -6, 23]], { tone: st.gigo ? 'err' : 'ok', flow: true, dotR: 1.9 }) });
      items.push({ d: P.depth(61, 24, 8), svg: ISO.faceText(P, 61, 24, 7.2, st.gigo ? 'GIGO: LỖI' : 'TOÀN VẸN OK', { size: 7, tone: st.gigo ? 'err' : 'ok' }) });

      var cur = TIERS[st.openIdx];
      var readout = 'Tầng ' + (st.openIdx + 1) + '/6 · ' + cur.lbl + ': ' + cur.sample;
      var fbCls = st.gigo ? 'is-err' : 'is-ok';
      var fbTxt = st.gigo
        ? 'Nguyên lý GIGO (Garbage In, Garbage Out): nếu chỉ 1 Bit hay Field bị sai ở tầng dưới, toàn bộ Báo cáo và Database phía trên sẽ sai lệch.'
        : (cur.lbl + ': ' + cur.desc);

      var pills = '';
      for (var k = 0; k < TIERS.length; k++) {
        var tk = TIERS[k];
        var cls = st.openIdx === k ? ' is-good' : (st.seen[k] ? ' is-active' : '');
        pills += '<button type="button" class="im-pill' + cls + '" data-tier="' + k + '">' + (k + 1) + '. ' + tk.lbl + '</button>';
      }
      var controls = '<div class="im-controls"><p class="im-ctrl-label">Kéo từng ngăn kéo từ nhỏ nhất (Bit) tới lớn nhất (Database)</p><div class="im-pills">' + pills + '</div>' +
        '<button type="button" class="im-pill' + (st.gigo ? ' is-danger' : '') + '" data-gigo="1">' + (st.gigo ? 'Đang bật lỗi GIGO (Chạm để sửa sạch)' : 'Thử bơm dữ liệu rác (Nguyên lý GIGO)') + '</button></div>';

      var seenN = Object.keys(st.seen).length;
      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (seenN >= 4 ? ' is-done' : '') + '">' + (seenN >= 4 ? '✓' : '○') + ' Kéo xem ít nhất 4/6 tầng phân cấp dữ liệu (' + seenN + '/6)</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 9.1',
        title: 'TỦ NGĂN KÉO PHÂN CẤP DỮ LIỆU',
        hint: 'Chạm ngăn kéo hoặc nút 1 đến 6',
        readout: readout,
        viewBox: '0 0 360 232',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + fbCls + '">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var tBtns = container.querySelectorAll('[data-tier]');
      for (var b = 0; b < tBtns.length; b++) {
        tBtns[b].addEventListener('click', function () {
          var idx = parseInt(this.getAttribute('data-tier'), 10);
          st.openIdx = idx;
          st.seen[idx] = true;
          st.gigo = false;
          checkDone();
          render();
        });
      }
      var gBtn = container.querySelector('[data-gigo]');
      if (gBtn) gBtn.addEventListener('click', function () {
        st.gigo = !st.gigo;
        render();
      });
    }

    render();
  };

  /* =====================================================================
   * 2. ch9-validation-gate: HERO Cổng kiểm duyệt dữ liệu (Validation Check)
   * ===================================================================== */
  window.HSB_RIGS['ch9-validation-gate'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var CASES = [
      { id: 'range', btn: 'Điểm = 15', card: 'DIEM: 15', gate: 0, ok: false, rule: 'Range Check (Kiểm tra miền)', desc: 'Điểm 15 vượt quá miền hợp lệ 0 đến 10 nên chốt Range Check lập tức gạt sang khay loại.' },
      { id: 'alpha', btn: 'Tên = "An123"', card: 'TEN: An123', gate: 1, ok: false, rule: 'Alphabetic Check (Kiểm tra chữ)', desc: 'Trường Họ Tên chỉ chấp nhận chữ cái; ký tự số 123 bị cổng Alphabetic Check chặn lại.' },
      { id: 'pk', btn: 'Mã SV: trống', card: 'MASV: NULL', gate: 2, ok: false, rule: 'Completeness & Primary Key', desc: 'Khóa chính (Primary Key) không được để trống và phải duy nhất cho từng bản ghi.' },
      { id: 'valid', btn: 'SV04 | Lan | 9.0', card: 'SV04 · 9.0', gate: 3, ok: true, rule: 'Đạt chuẩn 4 phép kiểm tra', desc: 'Bản ghi đủ khóa chính, đúng kiểu chữ và đúng miền điểm 0 đến 10 nên lọt thẳng vào tủ CSDL xanh.' }
    ];
    var st = {
      cur: 'range',
      seen: { range: true },
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && st.seen.valid && Object.keys(st.seen).length >= 3) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var c = CASES[0];
      for (var i = 0; i < CASES.length; i++) if (CASES[i].id === st.cur) c = CASES[i];

      var P0 = ISO.proj({ azimuth: 43, elevation: 30 });
      var P = P0.fit([[-104, -50, -8], [106, 54, 54]], 360, 224, 13);
      var items = [];
      addBase(items, ISO, P, -96, -44, 194, 92, 6.5);

      // Conveyor track rails
      items.push({ d: P.depth(0, -4, 8), svg: ISO.box(P, -86, -14, 6.5, 146, 22, 3, { tone: 'mid', groove: 1.5 }) });

      // 3 Overhead Validation Caliper Gates along track
      var gates = [
        { x: -46, lbl: 'RANGE' },
        { x: -12, lbl: 'ALPHA' },
        { x: 22, lbl: 'KEY' }
      ];
      for (var gi = 0; gi < gates.length; gi++) {
        var gx = gates[gi].x;
        var isTrip = !c.ok && c.gate === gi;
        var isPass = c.ok || gi < c.gate;
        var gTone = isTrip ? 'err' : (isPass ? 'ok' : 'mid');
        // Back & front gate posts
        items.push({ d: P.depth(gx, -18, 22), svg: ISO.box(P, gx - 3, -20, 6.5, 6, 5, 30, { tone: 'mid' }) });
        items.push({ d: P.depth(gx, 10, 22) + 8, svg: ISO.box(P, gx - 3, 9, 6.5, 6, 5, 30, { tone: 'mid' }) });
        // Crossbar bridge
        items.push({ d: P.depth(gx, -4, 37) + 12, svg: ISO.box(P, gx - 4, -20, 34, 8, 34, 5, { tone: gTone, topLabel: gates[gi].lbl, labelSize: 6 }) });
        // Caliper drop bar (drops down red when blocking!)
        var barZ = isTrip ? 10 : 25;
        items.push({ d: P.depth(gx, -3, barZ + 4) + 14, svg: ISO.box(P, gx - 2, -13, barZ, 4, 20, 9, { tone: isTrip ? 'err' : (isPass ? 'ok' : 'hi') }) });
      }

      // Data Card moving on track (stops at tripped gate or enters green cabinet)
      var cardX = c.ok ? 46 : (gates[c.gate].x - 16);
      var cardY = c.ok ? -8 : (c.gate >= 0 ? 14 : -8);
      if (!c.ok) {
        // Deflection chute wire to red reject bin
        items.push({ d: P.depth(cardX, 24, 11) + 6, svg: ISO.wire(P, [[gates[c.gate].x - 8, -3, 12], [gates[c.gate].x - 8, 28, 12]], { tone: 'err', flow: true, dotR: 1.9 }) });
      }
      items.push({
        d: P.depth(cardX, cardY, 15) + 20,
        svg: ISO.box(P, cardX - 10, cardY - 6, 9.8, 22, 14, 7, { tone: c.ok ? 'ok' : 'err', bevel: 1, topLabel: c.card, labelSize: 6 })
      });

      // Red Reject Bin in front
      items.push({ d: P.depth(-12, 34, 12) + 12, svg: ISO.box(P, -56, 24, 6.5, 88, 18, 10, { tone: c.ok ? 'lo' : 'err', bevel: 1, topLabel: 'KHAY LOẠI BỎ (LỖI)', labelSize: 6.4 }) });

      // Right: Green Database Cabinet (Admitted records)
      items.push({ d: P.depth(74, -4, 22) + 6, svg: ISO.box(P, 58, -26, 6.5, 34, 44, 34, { tone: c.ok ? 'ok' : 'hi', bevel: 1.5, groove: 16, screws: true, topLabel: 'CSDL OK', labelSize: 7 }) });
      // Conveyor intake wire to DB
      items.push({ d: P.depth(42, -3, 11) + 4, svg: ISO.wire(P, [[-82, -3, 11], [58, -3, 11]], { tone: c.ok ? 'ok' : 'mid', flow: c.ok, dotR: 1.8 }) });

      var readout = (c.ok ? 'CHẤP NHẬN · ' : 'CHẶN LỖI · ') + c.rule;
      var pills = '';
      for (var k = 0; k < CASES.length; k++) {
        var ck = CASES[k];
        var cls = st.cur === ck.id ? (ck.ok ? ' is-good' : ' is-danger') : '';
        pills += '<button type="button" class="im-pill' + cls + '" data-case="' + ck.id + '">' + ck.btn + '</button>';
      }
      var controls = '<div class="im-controls"><p class="im-ctrl-label">Đưa từng bản ghi qua cổng kiểm duyệt (Validation Gate)</p><div class="im-pills">' + pills + '</div></div>';
      var seenN = Object.keys(st.seen).length;
      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (seenN >= 3 && st.seen.valid ? ' is-done' : '') + '">' + (seenN >= 3 && st.seen.valid ? '✓' : '○') + ' Thử ít nhất 2 bản ghi lỗi và 1 bản ghi hợp lệ (' + seenN + '/4)</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 9.2',
        title: 'CỔNG KIỂM DUYỆT DỮ LIỆU (VALIDATION)',
        hint: 'Chọn bản ghi thử để quan sát chốt chặn',
        readout: readout,
        viewBox: '0 0 360 224',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + (c.ok ? 'is-ok' : 'is-err') + '">' + ISO.esc(c.desc) + '</div>',
        checklistHtml: checklist
      });

      var btns = container.querySelectorAll('[data-case]');
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener('click', function () {
          st.cur = this.getAttribute('data-case');
          st.seen[st.cur] = true;
          checkDone();
          render();
        });
      }
    }

    render();
  };

  /* =====================================================================
   * 3. ch9-query-rig: Trạm truy vấn QBE, Báo cáo & Khôi phục DBA
   * ===================================================================== */
  window.HSB_RIGS['ch9-query-rig'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var st = {
      mode: 'all', // all | qbe | report | recover
      seen: { all: true, qbe: false, report: false, recover: false },
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && st.seen.qbe && st.seen.report && st.seen.recover) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 45, elevation: 30 });
      var P = P0.fit([[-94, -46, -6], [94, 50, 48]], 360, 214, 14);
      var items = [];
      addBase(items, ISO, P, -88, -42, 176, 86, 6.5);

      var rows = [
        { lbl: 'SV01 · 9.0', pass: true },
        { lbl: 'SV02 · 6.5', pass: false },
        { lbl: 'SV03 · 8.5', pass: true },
        { lbl: 'SV04 · 7.0', pass: false }
      ];
      // Left: Table Rack with 4 record plates
      items.push({ d: P.depth(-52, 0, 8), svg: ISO.box(P, -78, -32, 6.5, 56, 66, 4, { tone: 'mid', screws: true }) });
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        var lifted = (st.mode === 'qbe' || st.mode === 'report') && r.pass;
        var rz = lifted ? 18 : 10.5;
        var rTone = st.mode === 'recover' ? 'blue' : (lifted ? 'ok' : 'hi');
        items.push({
          d: P.depth(-50, -22 + i * 15, rz + 3) + (lifted ? 14 : 2),
          svg: ISO.box(P, -72, -28 + i * 15, rz, 44, 11, 4.5, { tone: rTone, topLabel: r.lbl, labelSize: 6.4 })
        });
      }

      // Center: QBE Sieve Module
      items.push({ d: P.depth(6, -12, 16), svg: ISO.box(P, -12, -28, 6.5, 36, 32, 18, { tone: st.mode === 'qbe' ? 'ok' : 'mid', bevel: 1.4, topLabel: 'QBE >=8', labelSize: 6.6 }) });
      items.push({ d: P.depth(-18, -10, 14) + 6, svg: ISO.wire(P, [[-28, -10, 14], [-12, -10, 14]], { tone: st.mode === 'qbe' || st.mode === 'report' ? 'ok' : 'lo', flow: st.mode === 'qbe' || st.mode === 'report', dotR: 1.8 }) });

      // Right: Report Tray + DBA Recovery Log Drum
      items.push({ d: P.depth(58, -16, 14), svg: ISO.box(P, 38, -32, 6.5, 42, 30, 14, { tone: st.mode === 'report' ? 'ok' : 'hi', bevel: 1.2, topLabel: st.mode === 'report' ? 'BÁO CÁO (2)' : 'REPORT', labelSize: 6.6 }) });
      items.push({ d: P.depth(31, -16, 14) + 6, svg: ISO.wire(P, [[24, -14, 14], [38, -14, 14]], { tone: st.mode === 'report' ? 'ok' : 'lo', flow: st.mode === 'report', dotR: 1.8 }) });

      // DBA Log Recovery Cylinder
      items.push({ d: P.depth(58, 22, 18) + 8, svg: ISO.cyl(P, 58, 22, 6.5, 14, 18, { tone: st.mode === 'recover' ? 'blue' : 'mid', knurl: 14, rings: 2, steps: 22, topLabel: 'DBA LOG', labelSize: 6.2 }) });
      items.push({ d: P.depth(12, 22, 10) + 4, svg: ISO.wire(P, [[44, 22, 12], [-22, 22, 12]], { tone: st.mode === 'recover' ? 'blue' : 'lo', flow: st.mode === 'recover', dotR: 1.8 }) });

      var readout = st.mode === 'qbe' ? 'QBE: Lọc được 2/4 bản ghi >= 8.0'
        : st.mode === 'report' ? 'Report Generator: Xuất 2 sinh viên giỏi'
        : st.mode === 'recover' ? 'DBA Recovery: Khôi phục từ Log an toàn'
        : 'DBMS: 4 bản ghi trong bảng SinhVien';

      var fbTxt = st.mode === 'qbe'
        ? 'QBE (Query by Example) cho phép người dùng nhập tiêu chí mẫu (Điểm >= 8.0) để DBMS tự trích đúng bản ghi cần tìm.'
        : st.mode === 'report'
        ? 'Trình tạo báo cáo (Report Generator) định dạng kết quả truy vấn thành bảng in hoặc tệp tổng hợp rõ ràng.'
        : st.mode === 'recover'
        ? 'Quản trị viên CSDL (DBA) dùng tệp nhật ký (Log) và bản sao lưu để khôi phục dữ liệu khi hệ thống gặp sự cố.'
        : 'Chọn chức năng DBMS bên dưới: Lọc QBE, Xuất Báo cáo và Khôi phục CSDL của DBA.';

      var controls = '<div class="im-controls"><p class="im-ctrl-label">Vận hành các công cụ cốt lõi của hệ quản trị DBMS</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (st.mode === 'qbe' ? ' is-good' : '') + '" data-m="qbe">Lọc QBE (Điểm >= 8)</button>' +
        '<button type="button" class="im-pill' + (st.mode === 'report' ? ' is-good' : '') + '" data-m="report">Xuất Báo cáo</button>' +
        '<button type="button" class="im-pill' + (st.mode === 'recover' ? ' is-active' : '') + '" data-m="recover">Khôi phục (DBA)</button>' +
      '</div></div>';

      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (st.seen.qbe ? ' is-done' : '') + '">' + (st.seen.qbe ? '✓' : '○') + ' Chạy truy vấn mẫu QBE lọc bản ghi</div>' +
        '<div class="im-step' + (st.seen.report ? ' is-done' : '') + '">' + (st.seen.report ? '✓' : '○') + ' Xuất kết quả ra khay Báo cáo</div>' +
        '<div class="im-step' + (st.seen.recover ? ' is-done' : '') + '">' + (st.seen.recover ? '✓' : '○') + ' Chạy công cụ khôi phục dữ liệu của DBA</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 9.3',
        title: 'DBMS · QBE · REPORT · DBA RECOVERY',
        hint: 'Chạm từng công cụ để vận hành',
        readout: readout,
        viewBox: '0 0 360 214',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + (st.mode === 'all' ? 'is-info' : 'is-ok') + '">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var btns = container.querySelectorAll('[data-m]');
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener('click', function () {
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
