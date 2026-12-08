/* Chương 10: Điện toán doanh nghiệp (ERP Hub, Decision Tower, Virtualization & Cloud Rack) */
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
   * 1. ch10-erp-hub: Hệ thống phòng ban Rời rạc (Silo) vs Tích hợp ERP
   * ===================================================================== */
  window.HSB_RIGS['ch10-erp-hub'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var DEPTS = [
      { id: 'hr', lbl: 'HRIS', x: -64, y: -26, desc: 'HRIS quản lý hồ sơ nhân sự, chấm công, lương thưởng và tuyển dụng.' },
      { id: 'fin', lbl: 'KẾ TOÁN', x: 34, y: -26, desc: 'Hệ thống Tài chính Kế toán theo dõi hóa đơn, sổ cái và dòng tiền.' },
      { id: 'mfg', lbl: 'CIM/MRP', x: -64, y: 12, desc: 'Sản xuất CIM/MRP điều phối nguyên vật liệu, máy móc và kiểm soát chất lượng.' },
      { id: 'sfa', lbl: 'SFA/MKT', x: 34, y: 12, desc: 'Kinh doanh SFA và Marketing quản lý khách hàng, báo giá và chiến dịch bán hàng.' }
    ];
    var st = {
      erp: false,
      dept: 'hr',
      seenSilo: true,
      seenErp: false,
      seenDepts: { hr: true },
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && st.seenErp && Object.keys(st.seenDepts).length >= 2) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 45, elevation: 31 });
      var P = P0.fit([[-94, -48, -6], [96, 52, 48]], 360, 218, 14);
      var items = [];
      addBase(items, ISO, P, -88, -44, 178, 90, 6.5);

      // Center ERP Shared Database Core
      items.push({
        d: P.depth(0, 0, 20) + 6,
        svg: ISO.cyl(P, 0, 0, 6.5, 19, 24, { tone: st.erp ? 'ok' : 'lo', knurl: 16, rings: 2, steps: 24, topLabel: st.erp ? 'ERP CORE' : 'RỜI RẠC', labelSize: 6.4 })
      });

      // 4 Departmental Station Modules
      for (var i = 0; i < DEPTS.length; i++) {
        var dp = DEPTS[i];
        var active = st.dept === dp.id;
        var tone = st.erp ? (active ? 'ok' : 'hi') : (active ? 'err' : 'mid');
        items.push({
          d: P.depth(dp.x + 15, dp.y + 11, 14) + 2,
          svg: ISO.box(P, dp.x, dp.y, 6.5, 32, 22, 13, { tone: tone, bevel: 1.2, topLabel: dp.lbl, labelSize: 6.4, data: { dept: dp.id }, cursor: true })
        });
        // Bus cable from each department to central ERP core
        var sx = dp.x + (dp.x < 0 ? 32 : 0);
        var sy = dp.y + 11;
        items.push({
          d: P.depth(sx / 2, sy / 2, 12) + 1,
          svg: ISO.wire(P, [[sx, sy, 12], [0, sy, 12], [0, 0, 12]], { tone: st.erp ? 'ok' : 'err', dashed: !st.erp, flow: st.erp, dotR: 1.9 })
        });
      }

      var sel = DEPTS[0];
      for (var k = 0; k < DEPTS.length; k++) if (DEPTS[k].id === st.dept) sel = DEPTS[k];

      var readout = st.erp ? ('ERP Đồng bộ: ' + sel.lbl + ' → 1 nguồn chuẩn') : ('Silo rời rạc: Dữ liệu trùng lặp giữa 4 phòng');
      var fbTxt = st.erp
        ? (sel.desc + ' Khi tích hợp ERP, mọi phòng ban dùng chung một kho dữ liệu duy nhất theo thời gian thực.')
        : (sel.desc + ' Ở mô hình rời rạc cũ, mỗi phòng giữ một tệp riêng nên dễ lệch số liệu. Hãy bật ERP để hợp nhất.');

      var dPills = '';
      for (var m = 0; m < DEPTS.length; m++) {
        var dm = DEPTS[m];
        dPills += '<button type="button" class="im-pill' + (st.dept === dm.id ? ' is-active' : '') + '" data-dept="' + dm.id + '">' + dm.lbl + '</button>';
      }
      var controls = '<div class="im-controls"><div class="im-pills">' +
        '<button type="button" class="im-pill' + (!st.erp ? ' is-danger' : '') + '" data-erp="0">Mô hình rời rạc (Silo)</button>' +
        '<button type="button" class="im-pill' + (st.erp ? ' is-good' : '') + '" data-erp="1">Bật tích hợp ERP</button>' +
      '</div><p class="im-ctrl-label">Chạm từng phòng ban để xem chức năng</p><div class="im-pills">' + dPills + '</div></div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 10.1',
        title: 'PHÒNG BAN · TRỤC TÍCH HỢP ERP',
        hint: 'Chuyển chế độ ERP và chạm từng phòng',
        readout: readout,
        viewBox: '0 0 360 218',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + (st.erp ? 'is-ok' : 'is-err') + '">' + ISO.esc(fbTxt) + '</div>'
      });

      var eBtns = container.querySelectorAll('[data-erp]');
      for (var a = 0; a < eBtns.length; a++) {
        eBtns[a].addEventListener('click', function () {
          st.erp = this.getAttribute('data-erp') === '1';
          if (st.erp) st.seenErp = true;
          checkDone();
          render();
        });
      }
      var dpBtns = container.querySelectorAll('[data-dept]');
      for (var b = 0; b < dpBtns.length; b++) {
        dpBtns[b].addEventListener('click', function () {
          st.dept = this.getAttribute('data-dept');
          st.seenDepts[st.dept] = true;
          checkDone();
          render();
        });
      }
    }

    render();
  };

  /* =====================================================================
   * 2. ch10-decision-rig: Tháp ra quyết định cơ khí TPS → MIS → DSS → EIS
   * ===================================================================== */
  window.HSB_RIGS['ch10-decision-rig'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var LVLS = [
      { id: 0, code: 'TPS', name: 'TPS (Giao dịch)', w: 112, d: 64, h: 12, z: 7, val: 0.2, desc: 'Tầng đáy ghi nhận giao dịch hằng ngày với khối lượng lớn: quét hóa đơn bán lẻ, xuất kho, chấm công.' },
      { id: 1, code: 'MIS', name: 'MIS (Báo cáo)', w: 86, d: 50, h: 12, z: 20, val: 0.48, desc: 'Tổng hợp dữ liệu từ TPS thành báo cáo định kỳ (doanh thu tuần/tháng) cho quản lý cấp trung.' },
      { id: 2, code: 'DSS', name: 'DSS (Phân tích)', w: 62, d: 38, h: 12, z: 33, val: 0.76, desc: 'Hỗ trợ quyết định bán cấu trúc bằng mô phỏng kịch bản giả định (What-If) và phân tích dữ liệu BI.' },
      { id: 3, code: 'EIS / ES', name: 'EIS & Hệ chuyên gia', w: 40, d: 26, h: 13, z: 46, val: 0.96, desc: 'Tầng đỉnh cung cấp góc nhìn chiến lược cho lãnh đạo và suy luận tri thức chuyên ngành (Expert System).' }
    ];
    var st = {
      lvl: 0,
      seen: { 0: true },
      solved: !!(ctx && ctx.solved)
    };

    function render() {
      var P0 = ISO.proj({ azimuth: 45, elevation: 29 });
      var P = P0.fit([[-94, -48, -6], [96, 52, 68]], 360, 222, 14);
      var items = [];
      addBase(items, ISO, P, -88, -44, 178, 90, 6.5);

      // 4 guide pillars around the tower
      var gpts = [[-64, -34], [48, -34], [-64, 32], [48, 32]];
      for (var gi = 0; gi < gpts.length; gi++) {
        items.push({ d: P.depth(gpts[gi][0], gpts[gi][1], 28), svg: ISO.cyl(P, gpts[gi][0], gpts[gi][1], 6.5, 2.4, 52, { tone: 'lo', steps: 12 }) });
      }

      // 4 Stepped Decision Plinths
      var cx = -8, cy = -1;
      for (var i = 0; i < LVLS.length; i++) {
        var lv = LVLS[i];
        var isCur = st.lvl === i;
        var tone = isCur ? 'ok' : (i < st.lvl ? 'blue' : 'hi');
        items.push({
          d: P.depth(cx, cy, lv.z + lv.h / 2) + i * 10,
          svg: ISO.box(P, cx - lv.w / 2, cy - lv.d / 2, lv.z, lv.w, lv.d, lv.h, { tone: tone, bevel: 1.4, groove: lv.h * 0.5, topLabel: lv.code, labelSize: 7, data: { lvl: i }, cursor: true })
        });
      }

      // Right Side: Abstraction Dial Gauge + Vertical Data Elevator Wire
      var cur = LVLS[st.lvl];
      items.push({ d: P.depth(68, 4, 16), svg: ISO.box(P, 52, -16, 6.5, 32, 40, 14, { tone: 'mid', bevel: 1.2, screws: true }) });
      items.push({ d: P.depth(68, 4, 23) + 14, svg: ISO.cyl(P, 68, 4, 20.5, 11, 4, { tone: 'hi', knurl: 12, steps: 20 }) });
      items.push({ d: P.depth(68, 4, 26) + 18, svg: ISO.dial(P, 68, 4, 24.8, 10, cur.val, { tone: 'ok', ticks: 8, label: 'STR' }) });
      items.push({ d: P.depth(42, 0, cur.z + 6) + 10, svg: ISO.wire(P, [[cx + cur.w / 2, 0, cur.z + 6], [52, 0, cur.z + 6], [52, 4, 21]], { tone: 'ok', flow: true, dotR: 1.8 }) });

      var pills = '';
      for (var k = 0; k < LVLS.length; k++) {
        var lk = LVLS[k];
        var cls = st.lvl === k ? ' is-good' : (st.seen[k] ? ' is-active' : '');
        pills += '<button type="button" class="im-pill' + cls + '" data-lvl="' + k + '">' + lk.name + '</button>';
      }
      var controls = '<div class="im-controls"><p class="im-ctrl-label">Chọn từng tầng tháp để theo dõi dòng dữ liệu chuyển hóa thành quyết định</p><div class="im-pills">' + pills + '</div></div>';
      var seenN = Object.keys(st.seen).length;
      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (seenN >= 3 ? ' is-done' : '') + '">' + (seenN >= 3 ? '✓' : '○') + ' Kiểm tra ít nhất 3/4 tầng quản trị TPS → MIS → DSS → EIS (' + seenN + '/4)</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 10.2',
        title: 'THÁP QUYẾT ĐỊNH TPS · MIS · DSS · EIS',
        hint: 'Chạm từng tầng tháp để nâng cấp dữ liệu',
        readout: cur.code + ' · Tầng ' + (st.lvl + 1) + '/4',
        viewBox: '0 0 360 222',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback is-ok">' + ISO.esc(cur.desc) + '</div>',
        checklistHtml: checklist
      });

      var btns = container.querySelectorAll('[data-lvl]');
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener('click', function () {
          var idx = parseInt(this.getAttribute('data-lvl'), 10);
          st.lvl = idx;
          st.seen[idx] = true;
          if (!st.solved && Object.keys(st.seen).length >= 3) {
            st.solved = true;
            if (ctx && ctx.onSolved) ctx.onSolved();
          }
          render();
        });
      }
    }

    render();
  };

  /* =====================================================================
   * 3. ch10-cloud-rack: HERO Tủ máy chủ Ảo hóa (4 VM), Data Warehouse & Cloud
   * ===================================================================== */
  window.HSB_RIGS['ch10-cloud-rack'] = function (container, ctx) {
    var ISO = (ctx && ctx.ISO) || window.ISO;
    var CLOUD = {
      iaas: { lbl: 'IaaS', desc: 'IaaS (Hạ tầng): nhà cung cấp lo máy chủ vật lý, mạng và lưu trữ ảo hóa; doanh nghiệp tự cài HĐH và ứng dụng.' },
      paas: { lbl: 'PaaS', desc: 'PaaS (Nền tảng): cung cấp sẵn hạ tầng lẫn môi trường chạy ứng dụng để lập trình viên tập trung viết mã.' },
      saas: { lbl: 'SaaS', desc: 'SaaS (Phần mềm): ứng dụng hoàn chỉnh chạy trực tiếp trên trình duyệt web, người dùng chỉ cần đăng nhập dùng ngay.' }
    };
    var st = {
      virt: false,      // false: 1 single OS wasting CPU, true: 4 isolated VMs
      cloud: 'iaas',    // iaas | paas | saas
      dw: false,        // Data warehouse funnel active
      seenVirt: false,
      seenDw: false,
      seenCloud: { iaas: true },
      solved: !!(ctx && ctx.solved)
    };

    function checkDone() {
      if (!st.solved && st.seenVirt && (st.seenDw || Object.keys(st.seenCloud).length >= 2)) {
        st.solved = true;
        if (ctx && ctx.onSolved) ctx.onSolved();
      }
    }

    function render() {
      var P0 = ISO.proj({ azimuth: 43, elevation: 30 });
      var P = P0.fit([[-104, -50, -8], [104, 52, 62]], 360, 228, 13);
      var items = [];
      addBase(items, ISO, P, -96, -44, 194, 92, 6.5);

      // --- LEFT: Physical 19" Server Chassis + Hypervisor + 4 Virtual Machines ---
      var rx = -84, ry = -32, rw = 90, rd = 60;
      // Physical hardware host base
      items.push({ d: P.depth(rx + rw / 2, ry + rd / 2, 11), svg: ISO.box(P, rx, ry, 6.5, rw, rd, 10, { tone: 'mid', bevel: 1.5, groove: 5, screws: true }) });
      // Back chassis rail wall
      items.push({ d: P.depth(rx + rw / 2, ry + 2, 28), svg: ISO.box(P, rx, ry, 16.5, rw, 5, 30, { tone: 'lo', screws: true }) });
      // Hypervisor virtualization bus slab
      items.push({ d: P.depth(rx + rw / 2, ry + rd / 2, 18.5) + 4, svg: ISO.box(P, rx + 4, ry + 8, 16.5, rw - 8, rd - 12, 4.5, { tone: st.virt ? 'blue' : 'lo', topLabel: st.virt ? 'HYPERVISOR' : '1 OS DUY NHẤT', labelSize: 6.4 }) });

      if (st.virt) {
        // 4 Independent Virtual Machine Blades standing cleanly on Hypervisor
        var vms = ['VM1 WEB', 'VM2 DB', 'VM3 APP', 'VM4 AI'];
        for (var vi = 0; vi < 4; vi++) {
          var vx = rx + 6 + vi * 20;
          items.push({
            d: P.depth(vx + 8, ry + 32, 32) + 12 + vi,
            svg: ISO.box(P, vx, ry + 12, 21, 17, 40, 24, { tone: 'ok', bevel: 1, groove: 12, topLabel: vms[vi], labelSize: 5.8, data: { act: 'virt' }, cursor: true })
          });
          // VM status LED cap
          items.push({ d: P.depth(vx + 8, ry + 48, 46) + 18, svg: ISO.box(P, vx + 4, ry + 44, 45, 9, 5, 2.2, { tone: 'lit' }) });
        }
      } else {
        // Legacy: 1 single OS occupying only left quarter, leaving 3 empty wasted slots
        items.push({
          d: P.depth(rx + 18, ry + 32, 30) + 12,
          svg: ISO.box(P, rx + 8, ry + 14, 21, 22, 38, 18, { tone: 'err', bevel: 1, topLabel: '1 APP', labelSize: 6.4, data: { act: 'virt' }, cursor: true })
        });
        // 3 Empty outline slots showing wasted hardware
        for (var ei = 1; ei < 4; ei++) {
          var ex = rx + 8 + ei * 20;
          items.push({ d: P.depth(ex + 8, ry + 32, 22) + 8, svg: ISO.flat(P, [[ex, ry + 14, 21.3], [ex + 16, ry + 14, 21.3], [ex + 16, ry + 50, 21.3], [ex, ry + 50, 21.3]], { tone: 'lo', opacity: 0.4 }) });
        }
      }

      // --- RIGHT: Data Warehouse Funnel + Cloud Stack + CPU Utilization Dial ---
      var wx = 26, wy = -32;
      // 3 Source cubes feeding Data Warehouse cylinder
      var srcs = [[wx, wy], [wx + 24, wy], [wx + 48, wy]];
      for (var si = 0; si < srcs.length; si++) {
        items.push({ d: P.depth(srcs[si][0] + 6, srcs[si][1] + 5, 13), svg: ISO.box(P, srcs[si][0], srcs[si][1], 6.5, 14, 12, 9, { tone: st.dw ? 'blue' : 'mid', topLabel: 'S' + (si + 1), labelSize: 6 }) });
        items.push({ d: P.depth(srcs[si][0] + 7, wy + 18, 13) + 2, svg: ISO.wire(P, [[srcs[si][0] + 7, wy + 12, 12], [wx + 31, wy + 28, 14]], { tone: st.dw ? 'ok' : 'lo', flow: st.dw, dotR: 1.7 }) });
      }
      // Data Warehouse Vault Cylinder
      items.push({ d: P.depth(wx + 31, wy + 34, 18) + 8, svg: ISO.cyl(P, wx + 31, wy + 34, 6.5, 18, 18, { tone: st.dw ? 'ok' : 'hi', knurl: 14, rings: 2, steps: 24, topLabel: 'WAREHOUSE', labelSize: 5.8, data: { act: 'dw' }, cursor: true }) });

      // Cloud Service Layer indicator stack (3 thin stacked plates at front-right)
      var cLvls = ['iaas', 'paas', 'saas'];
      for (var ci = 0; ci < 3; ci++) {
        var cid = cLvls[ci];
        var cz = 7 + ci * 6.5;
        var activeC = st.cloud === cid;
        items.push({ d: P.depth(78, 22, cz + 3) + 14 + ci, svg: ISO.box(P, 62, 10, cz, 28, 24, 5.2, { tone: activeC ? 'blue' : 'mid', topLabel: cid.toUpperCase(), labelSize: 6.2, data: { cloud: cid }, cursor: true }) });
      }

      // CPU Utilization Dial Gauge at center-front
      items.push({ d: P.depth(24, 24, 12) + 12, svg: ISO.cyl(P, 24, 24, 6.5, 12, 5, { tone: 'hi', knurl: 12, steps: 22 }) });
      items.push({ d: P.depth(24, 24, 15) + 16, svg: ISO.dial(P, 24, 24, 11.7, 10.8, st.virt ? 0.88 : 0.22, { tone: st.virt ? 'ok' : 'err', ticks: 10, label: 'CPU' }) });

      // Interconnect wire from Server Rack to Warehouse
      items.push({ d: P.depth(12, 0, 12) + 4, svg: ISO.wire(P, [[rx + rw, 0, 12], [wx + 13, 0, 12]], { tone: st.virt ? 'ok' : 'mid', flow: st.virt, dotR: 1.8 }) });

      var readout = (st.virt ? 'Ảo hóa: 4 VM · CPU 88%' : 'Chưa ảo hóa: 1 OS · CPU 22%') + ' · ' + CLOUD[st.cloud].lbl;
      var fbTxt = st.dw
        ? 'Data Warehouse gom dữ liệu lịch sử từ nhiều nguồn (S1, S2, S3) về một kho tập trung phục vụ phân tích kinh doanh.'
        : st.virt
        ? ('Ảo hóa (Virtualization) chia 1 máy chủ vật lý thành 4 máy ảo độc lập, đẩy hiệu suất CPU từ 22% lên 88%. ' + CLOUD[st.cloud].desc)
        : 'Chạy 1 hệ điều hành trên 1 máy chủ vật lý gây lãng phí hơn 75% tài nguyên CPU. Bật Ảo hóa để chia thành 4 VM.';

      var controls = '<div class="im-controls"><p class="im-ctrl-label">1. Bật ảo hóa máy chủ & gom kho dữ liệu</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (st.virt ? ' is-good' : ' is-danger') + '" data-act="virt">' + (st.virt ? 'Đang bật Ảo hóa (4 VM)' : 'Bật Ảo hóa (Chia 4 VM)') + '</button>' +
        '<button type="button" class="im-pill' + (st.dw ? ' is-good' : '') + '" data-act="dw">' + (st.dw ? 'Đã gom Data Warehouse' : 'Gom Data Warehouse') + '</button>' +
      '</div><p class="im-ctrl-label">2. So sánh mô hình dịch vụ đám mây</p><div class="im-pills">' +
        '<button type="button" class="im-pill' + (st.cloud === 'iaas' ? ' is-active' : '') + '" data-cloud="iaas">IaaS (Hạ tầng)</button>' +
        '<button type="button" class="im-pill' + (st.cloud === 'paas' ? ' is-active' : '') + '" data-cloud="paas">PaaS (Nền tảng)</button>' +
        '<button type="button" class="im-pill' + (st.cloud === 'saas' ? ' is-active' : '') + '" data-cloud="saas">SaaS (Ứng dụng)</button>' +
      '</div></div>';

      var checklist = '<div class="im-checklist">' +
        '<div class="im-step' + (st.seenVirt ? ' is-done' : '') + '">' + (st.seenVirt ? '✓' : '○') + ' Bật Ảo hóa chia 1 máy vật lý thành 4 máy ảo (VM)</div>' +
        '<div class="im-step' + (st.seenDw || Object.keys(st.seenCloud).length >= 2 ? ' is-done' : '') + '">' + (st.seenDw || Object.keys(st.seenCloud).length >= 2 ? '✓' : '○') + ' Thử gom Data Warehouse hoặc đổi tầng Cloud IaaS/PaaS/SaaS</div>' +
      '</div>';

      container.innerHTML = ISO.plate({
        fig: 'Fig 10.3',
        title: 'TỦ ẢO HÓA 4 VM · DATA WAREHOUSE · CLOUD',
        hint: 'Bật Ảo hóa và kiểm tra tầng Cloud',
        readout: readout,
        viewBox: '0 0 360 228',
        svg: ISO.sortPaint(items),
        controlsHtml: controls,
        feedbackHtml: '<div class="im-feedback ' + (st.virt ? 'is-ok' : 'is-info') + '">' + ISO.esc(fbTxt) + '</div>',
        checklistHtml: checklist
      });

      var aBtns = container.querySelectorAll('[data-act]');
      for (var a = 0; a < aBtns.length; a++) {
        aBtns[a].addEventListener('click', function () {
          var act = this.getAttribute('data-act');
          if (act === 'virt') { st.virt = !st.virt; st.seenVirt = true; }
          if (act === 'dw') { st.dw = !st.dw; st.seenDw = true; }
          checkDone();
          render();
        });
      }
      var cBtns = container.querySelectorAll('[data-cloud]');
      for (var c = 0; c < cBtns.length; c++) {
        cBtns[c].addEventListener('click', function () {
          st.cloud = this.getAttribute('data-cloud');
          st.seenCloud[st.cloud] = true;
          st.dw = false;
          checkDone();
          render();
        });
      }
    }

    render();
  };
})();
