/* Tổng quan CNTT (HSB2005) v3 — Chương 2: Rigs isometric (Thùng máy, Đồng hồ CPU, Điện áp, Tủ bộ nhớ) */
(function () {
'use strict';
var R = window.HSB_RIGS = window.HSB_RIGS || {};

function pills(arr, a, cur) {
  return arr.map(function (o) {
    var on = cur === o[0];
    return '<button type="button" class="im-pill' + (on ? ' ' + (o[2] || 'is-active') : '') + '" data-' + a + '="' + o[0] + '" aria-pressed="' + on + '">' + o[1] + '</button>';
  }).join('');
}
function grp(lbl, aria, h) { return '<div class="im-ctrl-label">' + lbl + '</div><div class="im-pills" role="group" aria-label="' + aria + '">' + h + '</div>'; }
function step(done, n, txt) { return '<div class="im-step' + (done ? ' is-done' : '') + '"><span>' + (done ? '✓' : n) + '</span><span>' + txt + '</span></div>'; }
function bind(el, sel, fn) { el.onclick = function (ev) { var t = ev.target && ev.target.closest ? ev.target.closest(sel) : null; if (t && el.contains(t)) fn(t); }; }
function done(st, ok, ctx) { if (ok && !st.done) { st.done = true; if (ctx && typeof ctx.onSolved === 'function') ctx.onSolved(); } }

/* 1. Hero Isometric Cutaway System Unit & Motherboard Workbench */
R['ch2-tower-bench'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { p: si ? 'port' : 'cpu', bus: 64, seen: { cpu: true, ram: si, slot: si, bus: si, port: si }, done: si };
  var info = {
    cpu: ['Bộ xử lý trung tâm (CPU)', 'Gắn trên socket của bo mạch chủ để giải mã và thực thi mọi lệnh.'],
    ram: ['Thanh nhớ chính (RAM)', 'Giữ chương trình và dữ liệu đang mở ngay gần CPU để truy cập tức thì.'],
    slot: ['Khe mở rộng (Expansion slot)', 'Cắm thêm card đồ họa, âm thanh hoặc mạng ngay trên bo mạch chủ.'],
    bus: ['Đường truyền Bus (' + st.bus + '-bit)', 'Kênh mạch in nối các linh kiện; Bus 64-bit chở gấp đôi dữ liệu mỗi nhịp so với 32-bit.'],
    port: ['Cổng kết nối ngoài (Port)', 'Cổng USB, HDMI nằm ở cạnh sau vỏ máy để cắm thiết bị ngoại vi Plug and Play.']
  };
  function render() {
    info.bus[0] = 'Đường truyền Bus (' + st.bus + '-bit)';
    var cur = info[st.p], P = I.proj({ azimuth: 42, elevation: 32 }).fit([[-10, -8, 0], [150, 96, 44]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    /* System Unit chassis base + motherboard PCB */
    add(70, 44, -4, I.box(P, 2, 2, -6, 138, 86, 6, { tone: 'lo', halo: true, screws: true }));
    add(70, 44, 2, I.box(P, 10, 10, 0, 114, 70, 4, { tone: 'mid', bevel: 2, screws: true }));
    /* CPU Socket + Die */
    add(44, 34, 10, I.box(P, 28, 20, 4, 30, 28, 9, { tone: st.p === 'cpu' ? 'ok' : 'hi', bevel: 2.5, screws: true, topLabel: 'CPU', data: { p: 'cpu' }, cursor: true }));
    /* 2 RAM DIMMs standing upright */
    add(90, 24, 12, I.box(P, 72, 16, 4, 38, 6, 14, { tone: st.p === 'ram' ? 'ok' : 'hi', topLabel: 'RAM', labelSize: 7.4, data: { p: 'ram' }, cursor: true }));
    add(90, 34, 12, I.box(P, 72, 26, 4, 38, 6, 14, { tone: st.p === 'ram' ? 'ok' : 'mid', data: { p: 'ram' }, cursor: true }));
    /* Expansion Slots + Card */
    add(46, 66, 10, I.box(P, 24, 58, 4, 44, 7, 11, { tone: st.p === 'slot' ? 'ok' : 'mid', topLabel: 'SLOT', labelSize: 7.2, data: { p: 'slot' }, cursor: true }));
    add(46, 74, 8, I.box(P, 24, 68, 4, 44, 5, 6, { tone: st.p === 'slot' ? 'blue' : 'lo', data: { p: 'slot' }, cursor: true }));
    /* Rear Ports Block (USB / HDMI) */
    add(126, 44, 12, I.box(P, 122, 24, 0, 14, 42, 18, { tone: st.p === 'port' ? 'ok' : 'hi', bevel: 1.5, topLabel: 'PORTS', labelSize: 7.2, data: { p: 'port' }, cursor: true }));
    /* Bus PCB Traces (2 traces for 32-bit, 4 traces for 64-bit) */
    var lanes = st.bus === 64 ? [44, 48, 52, 56] : [47, 53];
    lanes.forEach(function (ly) {
      add(82, ly, 6, I.wire(P, [[58, 36, 6], [70, ly, 5], [110, ly, 5], [122, ly, 6]], { tone: st.p === 'bus' ? 'ok' : 'blue', flow: st.p === 'bus' }));
    });
    /* Tick scale on front edge */
    add(70, 84, 1, I.ticks(P, 14, 82, 0.5, 110, 20, { axis: 'x', size: 2, every: 5, tone: 'mid' }));

    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 04', title: 'Bàn mổ Bo mạch chủ & Bus', hint: 'Chạm trực tiếp linh kiện trên bảng mạch',
      readout: cur[0], svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' +
        grp('Chọn thành phần trên bo mạch', 'Chọn bộ phận', pills([['cpu', 'CPU'], ['ram', 'RAM'], ['slot', 'Khe mở rộng'], ['bus', 'Bus'], ['port', 'Cổng ngoài']], 'p', st.p)) +
        (st.p === 'bus' ? grp('Độ rộng Bus', 'Độ rộng Bus', pills([[32, 'Bus 32-bit (2 làn)'], [64, 'Bus 64-bit (4 làn)', 'is-good']], 'b', st.bus)) : '') + '</div>',
      feedbackHtml: '<div class="im-feedback ' + (cnt >= 4 ? 'is-ok' : 'is-info') + '" aria-live="polite">' + cur[1] + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 4, cnt + '/4', 'Khám phá ít nhất 4 bộ phận chính trên bo mạch chủ.') + '</div>'
    });
    done(st, cnt >= 4, ctx);
  }
  bind(container, '[data-p],[data-b]', function (el) {
    if (el.hasAttribute('data-p')) { st.p = el.getAttribute('data-p'); st.seen[st.p] = true; }
    if (el.hasAttribute('data-b')) st.bus = parseInt(el.getAttribute('data-b'), 10);
    render();
  });
  render();
};

/* 2. Isometric CPU Clock, Multi-Core & Pipelining Test Rig */
R['ch2-clock-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { ghz: si ? 3 : 1, cr: si ? 4 : 1, pipe: si ? 1 : 0, chG: si, chC: si, done: si };
  function render() {
    var rate = st.ghz * st.cr * (st.pipe ? 2 : 1), heat = (st.ghz === 3 ? 34 : 14) + (st.cr === 4 ? 26 : 10) + (st.pipe ? 8 : 0) + 16;
    var P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [150, 92, 46]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 42, -3, I.box(P, 2, 2, -6, 138, 80, 6, { tone: 'lo', halo: true, screws: true }));
    /* System Clock Generator + Dial (left) */
    add(24, 42, 12, I.box(P, 10, 22, 0, 30, 40, 20, { tone: st.ghz === 3 ? 'ok' : 'mid', bevel: 2, screws: true }));
    add(24, 42, 22, I.dial(P, 25, 42, 20.6, 12, st.ghz === 3 ? 0.88 : 0.25, { tone: st.ghz === 3 ? 'ok' : 'blue', ticks: 12, label: st.ghz + 'GHz' }));
    /* Multi-core CPU die (center) */
    add(76, 42, 10, I.box(P, 52, 16, 0, 48, 52, 14, { tone: 'hi', bevel: 2, screws: true }));
    [[58, 22, 'C1', 1], [80, 22, 'C2', st.cr === 4], [58, 44, 'C3', st.cr === 4], [80, 44, 'C4', st.cr === 4]].forEach(function (c) {
      add(c[0] + 8, c[1] + 8, 18, I.box(P, c[0], c[1], 14, 16, 16, c[3] ? 8 : 3, { tone: c[3] ? 'ok' : 'lo', topLabel: c[3] ? c[2] : '', labelSize: 7.5 }));
    });
    /* Thermal gauge + Fan cylinder (right) */
    add(122, 28, 12, I.box(P, 110, 14, 0, 24, 24, 18, { tone: heat >= 75 ? 'err' : 'mid', bevel: 1.5 }));
    add(122, 28, 20, I.dial(P, 122, 26, 18.6, 9, Math.min(1, (heat - 20) / 80), { tone: heat >= 75 ? 'err' : 'ok', ticks: 10, label: heat + '°C' }));
    add(122, 58, 10, I.cyl(P, 122, 58, 0, 12, 14, { tone: heat >= 60 ? 'blue' : 'mid', rings: 2, knurl: 12, topLabel: 'FAN', labelSize: 7.2 }));
    add(46, 42, 10, I.wire(P, [[40, 42, 10], [52, 42, 10]], { tone: st.ghz === 3 ? 'ok' : 'blue', flow: true }));
    add(105, 42, 10, I.wire(P, [[100, 42, 10], [110, 28, 10]], { tone: heat >= 75 ? 'err' : 'mid' }));

    container.innerHTML = I.plate({
      fig: 'Fig 05', title: 'Đài thử Xung nhịp & Đa nhân', hint: 'Chỉnh GHz, số nhân và Pipelining',
      readout: rate + ' tỷ lệnh/s · ' + heat + '°C', svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' +
        grp('Xung nhịp (System Clock)', 'Xung nhịp', pills([[1, '1 GHz'], [3, '3 GHz', 'is-good']], 'g', st.ghz)) +
        grp('Nhân xử lý & Gối đầu', 'Nhân và Pipelining', pills([[1, '1 nhân'], [4, '4 nhân', 'is-good']], 'c', st.cr) + pills([[0, 'Tuần tự'], [1, 'Pipelining ×2', 'is-good']], 'p', st.pipe)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + (heat >= 75 ? 'is-err' : 'is-ok') + '" aria-live="polite">' +
        (heat >= 75 ? 'Tốc độ cao (3 GHz × 4 nhân) sinh nhiệt lớn (' + heat + '°C) nên cần tản nhiệt liên tục.' : 'GHz tăng số nhịp mỗi giây, đa nhân chạy song song và Pipelining gối đầu 4 bước chu kỳ máy.') + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(st.chG && st.chC, (st.chG && st.chC) ? '✓' : '1.', 'Thử đổi cả xung nhịp GHz lẫn số nhân xử lý.') + '</div>'
    });
    done(st, st.chG && st.chC, ctx);
  }
  bind(container, '[data-g],[data-c],[data-p]', function (el) {
    if (el.hasAttribute('data-g')) { st.ghz = parseInt(el.getAttribute('data-g'), 10); st.chG = true; }
    if (el.hasAttribute('data-c')) { st.cr = parseInt(el.getAttribute('data-c'), 10); st.chC = true; }
    if (el.hasAttribute('data-p')) st.pipe = parseInt(el.getAttribute('data-p'), 10);
    render();
  });
  render();
};

/* 3. Hero naive-fail Rig: Isometric Voltage Gauge Column (26 / 4 / 2 levels x Wire Noise) */
R['ch2-voltage-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { lv: si ? 2 : 26, ns: si ? -1 : 0, s1: si, s2: si, done: si };
  var fmtV = function (v) { return v.toFixed(1).replace('.', ',') + 'V'; };

  function render() {
    if (st.lv === 26 && st.ns < 0) st.s1 = true;
    if (st.lv === 2 && st.ns <= -1) st.s2 = true;
    var sentV = st.lv === 26 ? 3 : (st.lv === 4 ? 3.3 : 5), recV = Math.max(0, sentV + st.ns);
    var err = (st.lv === 26 && st.ns < 0) || (st.lv === 4 && st.ns <= -1);
    var col = err ? 'err' : 'ok', P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [150, 90, 56]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 42, -3, I.box(P, 2, 2, -6, 138, 78, 6, { tone: 'lo', halo: true, screws: true }));
    /* Left: Isometric Voltage Column (clickable to cycle 26 -> 4 -> 2) */
    add(28, 40, 20, I.box(P, 10, 18, 0, 36, 44, 40, { tone: 'mid', bevel: 2, screws: true, data: { tap: 'lv' }, cursor: true }));
    /* Inner active level pillar scaled by received voltage */
    var barH = Math.max(8, Math.round((recV / 5) * 32));
    add(28, 40, 26, I.box(P, 18, 28, 4, 18, 22, barH, { tone: col, topLabel: fmtV(recV), labelSize: 8.2, data: { tap: 'lv' }, cursor: true }));
    add(28, 64, 20, I.ticks(P, 12, 61, 4, 32, st.lv === 26 ? 15 : (st.lv === 4 ? 4 : 2), { axis: 'x', size: 2.2, every: 5, tone: col }));
    /* Center: Noise Injector Dial + Wire (clickable to cycle noise) */
    add(72, 40, 12, I.box(P, 58, 26, 0, 28, 28, 16, { tone: st.ns < 0 ? 'err' : 'hi', bevel: 1.5, data: { tap: 'ns' }, cursor: true }));
    add(72, 40, 20, I.dial(P, 72, 40, 16.5, 10, st.ns === 0 ? 0.08 : (st.ns === -0.5 ? 0.52 : 0.94), { tone: st.ns < 0 ? 'err' : 'ok', ticks: 8, label: st.ns < 0 ? fmtV(st.ns) : '0V' }));
    add(52, 40, 10, I.wire(P, [[46, 40, 10], [58, 40, 10]], { tone: col, flow: true }));
    add(92, 40, 10, I.wire(P, [[86, 40, 10], [98, 40, 10]], { tone: col, flow: true }));
    /* Right: Decoder Readout Console */
    add(118, 40, 16, I.box(P, 98, 18, 0, 36, 44, 24, { tone: col, bevel: 2, screws: true, topLabel: err ? 'BAFE' : 'CAFE', labelSize: 11.5 }));
    add(118, 56, 26, I.faceText(P, 116, 56, 24.8, err ? 'NHẦM C→B' : (st.lv === 2 ? 'ĐỆM 2,0V' : 'ĐỌC CHUẨN'), { size: 7.4, tone: col }));

    var fb = st.lv === 26
      ? (err ? ['is-err', 'Ở 26 mức, nhiễu ' + fmtV(st.ns) + ' kéo 3,0V xuống ' + fmtV(recV) + ', làm lệch sang chữ B (BAFE).'] : ['is-info', 'Đang ở thang 26 mức (ổn định). Bấm thử nhiễu -0,5V hoặc -1,0V để xem máy đọc lệch.'])
      : (st.lv === 4
        ? (err ? ['is-err', 'Ở 4 mức, nhiễu -1,0V vẫn đẩy 3,3V qua ngưỡng ranh giới khiến chữ CAFE sai thành BAFE.'] : ['is-info', '4 mức chịu được nhiễu nhẹ -0,5V, hãy thử nhiễu mạnh -1,0V.'])
        : [st.ns < 0 ? 'is-ok' : 'is-info', st.ns < 0 ? 'Ở 2 mức (0 và 1), vùng đệm rộng 2,0V: dù nhiễu ' + fmtV(st.ns) + ' tụt còn ' + fmtV(recV) + ', máy vẫn đọc đúng CAFE.' : 'Đang ở 2 mức (0 / 1) với khoảng đệm 2,0V. Thử nhiễu mạnh -1,0V để kiểm chứng.']);

    container.innerHTML = I.plate({
      fig: 'Fig 06', title: 'Trạm đo điện áp 26 → 2 mức', hint: 'Chạm đồng hồ hoặc nút bên dưới',
      readout: st.lv + ' mức · ' + fmtV(recV) + ' → ' + (err ? 'BAFE' : 'CAFE'),
      svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' +
        grp('Bước 1 · Gây nhiễu trên dây', 'Mức nhiễu', pills([[0, '0V (Ổn định)', 'is-good'], [-0.5, '-0,5V (Nhẹ)', 'is-danger'], [-1, '-1,0V (Mạnh)', 'is-danger']], 'ns', st.ns)) +
        grp('Bước 2 · Sửa số mức điện áp', 'Số mức', pills([[26, '26 mức (A–Z)'], [4, '4 mức'], [2, '2 mức (0 / 1)', 'is-good']], 'lv', st.lv)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + fb[0] + '" aria-live="polite">' + fb[1] + '</div>',
      checklistHtml: '<div class="im-checklist">' +
        step(st.s1, '1.', 'Gây nhiễu khi đang ở 26 mức để thấy chữ CAFE lỗi thành BAFE.') +
        step(st.s2, '2.', 'Đổi xuống 2 mức (0 / 1) và thử nhiễu mạnh (-1,0V).') + '</div>'
    });
    done(st, st.s1 && st.s2, ctx);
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

/* 4. Hero Isometric Memory Drawer Cabinet (Lesson 4: Cache / RAM / ROM / Flash + Power Cut Test) */
R['ch2-memory-cabinet'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { d: si ? 'ram' : 'cache', pwr: !si, testedPwr: si, seen: { cache: true, ram: si, rom: si, flash: si }, done: si };
  var drw = {
    cache: { nm: 'Cache L1/L2', spd: '1 ns', vol: true, d01: 0.96, note: 'Nhanh nhất, đặt sát nhân CPU để giữ lệnh dùng lặp lại; mất sạch khi ngắt điện.' },
    ram: { nm: 'RAM (Bộ nhớ chính)', spd: '10 ns', vol: true, d01: 0.78, note: 'Volatile: giữ hệ điều hành và ứng dụng đang chạy, xóa sạch ngay khi tắt nguồn.' },
    rom: { nm: 'ROM (Chỉ đọc)', spd: '80 ns', vol: false, d01: 0.48, note: 'Nonvolatile: lưu cố định lệnh khởi động BIOS từ nhà sản xuất, không mất khi tắt máy.' },
    flash: { nm: 'Flash / CMOS', spd: '200 ns', vol: false, d01: 0.3, note: 'Nonvolatile xóa ghi điện tử (USB, SSD) và CMOS nuôi bằng pin nhỏ giữ ngày giờ cấu hình.' }
  };

  function render() {
    var cur = drw[st.d], lost = !st.pwr && cur.vol;
    var P = I.proj({ azimuth: 40, elevation: 28 }).fit([[-10, -8, 0], [150, 96, 62]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 44, -3, I.box(P, 2, 2, -6, 138, 84, 6, { tone: 'lo', halo: true, screws: true }));
    /* Left: 4-Drawer Isometric Memory Cabinet (selected drawer slides out!) */
    var layers = [
      { id: 'flash', z: 2, h: 11, w: 62, lbl: 'FLASH · CMOS' },
      { id: 'rom', z: 14, h: 11, w: 58, lbl: 'ROM (BIOS)' },
      { id: 'ram', z: 26, h: 12, w: 54, lbl: 'RAM' },
      { id: 'cache', z: 39, h: 10, w: 46, lbl: 'CACHE' }
    ];
    add(40, 22, 24, I.box(P, 10, 8, 0, 68, 34, 52, { tone: 'mid', bevel: 2, screws: true }));
    layers.forEach(function (ly) {
      var act = st.d === ly.id, lLost = !st.pwr && drw[ly.id].vol;
      var pull = act ? 18 : 4;
      var tn = lLost ? 'err' : (act ? 'ok' : 'hi');
      add(40, 26 + pull, ly.z + ly.h / 2, I.box(P, 14, 14 + pull, ly.z, ly.w, 26, ly.h, { tone: tn, bevel: 1.4, topLabel: lLost ? 'TRỐNG' : ly.lbl, labelSize: 7.4, data: { d: ly.id }, cursor: true }));
    });
    /* Right: Speed Dial + Power Switch */
    add(114, 28, 12, I.box(P, 96, 12, 0, 36, 32, 20, { tone: 'hi', bevel: 1.8, screws: true }));
    add(114, 28, 22, I.dial(P, 114, 28, 20.6, 11, cur.d01, { tone: lost ? 'err' : 'ok', ticks: 10, label: cur.spd }));
    add(114, 64, 10, I.box(P, 98, 52, 0, 32, 26, 14, { tone: st.pwr ? 'ok' : 'err', bevel: 1.5, topLabel: st.pwr ? 'NGUỒN BẬT' : 'NGẮT ĐIỆN', labelSize: 7.2, data: { pw: 1 }, cursor: true }));
    add(86, 46, 12, I.wire(P, [[78, 36, 14], [96, 28, 12]], { tone: lost ? 'err' : 'ok', flow: st.pwr }));
    add(114, 48, 10, I.wire(P, [[114, 44, 10], [114, 52, 10]], { tone: st.pwr ? 'ok' : 'err' }));

    var fb = lost ? ['is-err', cur.nm + ' là bộ nhớ bay hơi (Volatile): vừa ngắt điện toàn bộ dữ liệu biến mất.']
      : (!st.pwr ? ['is-ok', cur.nm + ' là bộ nhớ không bay hơi (Nonvolatile): dữ liệu vẫn giữ nguyên khi tắt điện.'] : ['is-info', cur.note]);
    var ok = st.testedPwr && Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length >= 2;
    container.innerHTML = I.plate({
      fig: 'Fig 07', title: 'Tủ phân cấp Bộ nhớ máy tính', hint: 'Kéo từng ngăn kéo và thử nút Ngắt điện',
      readout: cur.nm + ' · ' + cur.spd + (lost ? ' · MẤT DỮ LIỆU' : ' · CÒN DỮ LIỆU'),
      svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' +
        grp('Kéo ngăn kéo bộ nhớ', 'Chọn loại bộ nhớ', pills([['cache', 'Cache'], ['ram', 'RAM'], ['rom', 'ROM'], ['flash', 'Flash / CMOS']], 'd', st.d)) +
        '<button type="button" class="im-pill ' + (st.pwr ? 'is-danger' : 'is-good') + '" data-pw="1" aria-pressed="' + (!st.pwr) + '">' + (st.pwr ? 'Ngắt nguồn điện (Thử Volatile)' : 'Bật lại nguồn điện') + '</button></div>',
      feedbackHtml: '<div class="im-feedback ' + fb[0] + '" aria-live="polite">' + fb[1] + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(ok, ok ? '✓' : '1.', 'Thử ngắt nguồn điện để phân biệt Volatile (RAM/Cache) và Nonvolatile (ROM/Flash).') + '</div>'
    });
    done(st, ok, ctx);
  }
  bind(container, '[data-d],[data-pw]', function (el) {
    if (el.hasAttribute('data-d')) { st.d = el.getAttribute('data-d'); st.seen[st.d] = true; }
    if (el.hasAttribute('data-pw')) { st.pwr = !st.pwr; st.testedPwr = true; }
    render();
  });
  render();
};
})();
