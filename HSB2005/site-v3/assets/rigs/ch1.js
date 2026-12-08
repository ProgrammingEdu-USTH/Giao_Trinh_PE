/* Tổng quan CNTT (HSB2005) v3 — Chương 1: Rigs isometric (IPO, Mạng, Phân loại máy tính) */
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

/* 1. Hero Rig: Isometric IPO Machine (Data Hopper -> CPU Block -> Information Tray + Storage) */
R['ch1-ipo-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { s: si ? 'grade' : 'bill', ran: si, seen: { bill: si, temp: si, grade: si }, done: si };
  var data = {
    bill: { name: 'Hóa đơn', raw: '2 · 35k', out: 'Tổng 70k', dial: 0.72, note: 'Dữ liệu thô 2 và 35k đi qua bộ xử lý thành hóa đơn 70k có ý nghĩa.' },
    temp: { name: 'Cảm biến', raw: '37,8 · 38,5', out: 'Cảnh báo sốt', dial: 0.86, note: 'Con số nhiệt độ rời rạc sau xử lý trở thành thông tin cảnh báo.' },
    grade: { name: 'Điểm thi', raw: '8 · 9 · 7', out: 'TB 8,0 · Giỏi', dial: 0.92, note: 'Ba điểm thành phần qua tính toán trở thành xếp loại học lực.' }
  };

  function render() {
    var cur = data[st.s], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-10, -10, 0], [150, 95, 48]], 360, 212, 16);
    var items = [];
    function add(cx, cy, cz, s) { items.push({ d: P.depth(cx, cy, cz), svg: s }); }
    /* Heavy bench base with 4 corner feet & screws */
    add(70, 42, -3, I.box(P, 2, 2, -6, 138, 82, 6, { tone: 'lo', halo: true, groove: 3, screws: true }));
    [[6, 6], [130, 6], [6, 74], [130, 74]].forEach(function (f) { add(f[0], f[1], -8, I.box(P, f[0], f[1], -10, 8, 8, 4, { tone: 'lo' })); });
    /* Tick ruler along front edge */
    add(70, 82, 1, I.ticks(P, 14, 78, 0.5, 112, 20, { axis: 'x', size: 2.2, every: 5, tone: 'mid' }));
    /* Stage 1: Input Data Hopper (left) */
    add(22, 40, 12, I.box(P, 8, 22, 0, 28, 34, 22, { tone: st.ran ? 'blue' : 'hi', bevel: 2, screws: true, topLabel: 'INPUT', data: { run: 1 }, cursor: true }));
    add(22, 40, 28, I.box(P, 13, 28, 22, 18, 22, 8, { tone: 'lit', topLabel: cur.raw, labelSize: 7.4 }));
    /* Stage 2: Processor Chamber + Dial Gauge (center) */
    add(68, 38, 18, I.box(P, 48, 16, 0, 40, 44, 30, { tone: st.ran ? 'ok' : 'mid', bevel: 2.5, groove: 14, screws: true, data: { run: 1 }, cursor: true }));
    add(68, 38, 34, I.dial(P, 68, 38, 30.5, 13, st.ran ? cur.dial : 0.14, { tone: st.ran ? 'ok' : 'mid', ticks: 12, label: 'CPU' }));
    /* Storage cartridge slot at back of processor */
    add(68, 10, 10, I.box(P, 54, 4, 0, 28, 10, 18, { tone: st.ran ? 'blue' : 'lo', bevel: 1.5, topLabel: 'STORAGE', labelSize: 6.8 }));
    add(68, 15, 14, I.wire(P, [[68, 14, 14], [68, 18, 14]], { tone: st.ran ? 'blue' : 'mid' }));
    /* Stage 3: Output Information Tray (right) */
    add(118, 40, 12, I.box(P, 102, 22, 0, 32, 34, 18, { tone: st.ran ? 'ok' : 'hi', bevel: 2, screws: true, topLabel: 'OUTPUT', data: { run: 1 }, cursor: true }));
    if (st.ran) {
      add(118, 40, 24, I.box(P, 106, 26, 18, 24, 26, 9, { tone: 'ok', topLabel: cur.out, labelSize: 7.2 }));
    } else {
      add(118, 40, 20, I.flat(P, [[107, 27, 18.4], [129, 27, 18.4], [129, 51, 18.4], [107, 51, 18.4]], { tone: 'lo', opacity: 0.6 }));
    }
    /* Precision cables with terminal dots */
    add(42, 40, 14, I.wire(P, [[36, 39, 12], [48, 39, 12]], { tone: st.ran ? 'blue' : 'mid', flow: st.ran }));
    add(95, 40, 14, I.wire(P, [[88, 39, 12], [102, 39, 12]], { tone: st.ran ? 'ok' : 'mid', flow: st.ran }));

    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    var fb = st.ran ? ['is-ok', cur.note] : ['is-info', 'Chọn một mẫu dữ liệu thô rồi bấm "Chạy chu trình IPO" để xem máy biến đổi thành thông tin.'];
    container.innerHTML = I.plate({
      fig: 'Fig 01', title: 'Cỗ máy chu trình IPO', hint: 'Chạm nút hoặc khối CPU để nạp xử lý',
      readout: st.ran ? (cur.raw + ' → ' + cur.out) : 'Chờ nạp Data',
      svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' +
        grp('Chọn mẫu dữ liệu thô (Data)', 'Chọn dữ liệu mẫu', pills([['bill', 'Hóa đơn'], ['temp', 'Cảm biến'], ['grade', 'Điểm thi']], 's', st.s)) +
        '<button type="button" class="im-btn is-primary" data-run="1">▶ Chạy chu trình IPO</button></div>',
      feedbackHtml: '<div class="im-feedback ' + fb[0] + '" aria-live="polite">' + fb[1] + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 2, cnt + '/2', 'Chạy thử ít nhất 2 mẫu dữ liệu khác nhau để thấy Data biến thành Information.') + '</div>'
    });
    done(st, cnt >= 2, ctx);
  }
  bind(container, '[data-s],[data-run]', function (el) {
    if (el.hasAttribute('data-s')) { st.s = el.getAttribute('data-s'); st.ran = false; }
    if (el.hasAttribute('data-run')) { st.ran = true; st.seen[st.s] = true; }
    render();
  });
  render();
};

/* 2. Isometric Network & Internet Bench (Offline vs LAN Resource Share vs Internet/WWW) */
R['ch1-net-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { m: si ? 'www' : 'off', seen: { off: true, lan: si, www: si }, done: si };
  var info = {
    off: ['is-info', 'Ở chế độ độc lập (Offline), mỗi máy chỉ dùng tệp và máy in cắm riêng của mình.', 'OFFLINE · 0 liên kết', 0.08],
    lan: ['is-ok', 'Khi nối mạng nội bộ (Online), nhiều máy tính cùng chia sẻ chung 1 máy in và kho dữ liệu.', 'ONLINE · Chia sẻ LAN', 0.55],
    www: ['is-ok', 'Kết nối Internet mở quyền truy cập World Wide Web (hàng tỷ trang tài liệu công khai toàn cầu).', 'INTERNET + WWW', 0.94]
  };
  function render() {
    var on = st.m !== 'off', web = st.m === 'www', P = I.proj({ azimuth: 44, elevation: 30 }).fit([[-8, -8, 0], [148, 92, 46]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(68, 42, -3, I.box(P, 2, 2, -6, 134, 80, 6, { tone: 'lo', halo: true, screws: true }));
    /* Central Router/Switch */
    add(66, 40, 12, I.box(P, 54, 28, 0, 26, 26, 16, { tone: on ? 'ok' : 'mid', bevel: 2, screws: true, topLabel: 'HUB' }));
    add(66, 40, 21, I.dial(P, 67, 41, 16.5, 9, info[st.m][3], { tone: on ? 'ok' : 'mid', ticks: 8 }));
    /* 2 Workstation terminals (front-left & back-left) */
    add(20, 20, 10, I.box(P, 10, 10, 0, 22, 20, 16, { tone: on ? 'blue' : 'hi', bevel: 1.5, topLabel: 'PC 1', labelSize: 8 }));
    add(20, 62, 10, I.box(P, 10, 52, 0, 22, 20, 16, { tone: on ? 'blue' : 'hi', bevel: 1.5, topLabel: 'PC 2', labelSize: 8 }));
    /* Shared Printer (back-right) */
    add(114, 20, 10, I.box(P, 102, 10, 0, 24, 20, 15, { tone: on ? 'ok' : 'lo', bevel: 1.5, topLabel: 'IN CHUNG', labelSize: 7.2 }));
    /* Web Cloud Tower (front-right) */
    add(114, 62, 16, I.box(P, 102, 50, 0, 26, 24, 28, { tone: web ? 'ok' : 'lo', bevel: 2, groove: 14, screws: true, topLabel: 'WWW', labelSize: 8.5 }));
    /* Cables with terminal dots */
    add(42, 28, 10, I.wire(P, [[32, 20, 8], [54, 34, 8]], { tone: on ? 'blue' : 'lo', dashed: !on, flow: on }));
    add(42, 52, 10, I.wire(P, [[32, 60, 8], [54, 46, 8]], { tone: on ? 'blue' : 'lo', dashed: !on, flow: on }));
    add(90, 28, 10, I.wire(P, [[80, 34, 8], [102, 20, 8]], { tone: on ? 'ok' : 'lo', dashed: !on, flow: on }));
    add(90, 52, 10, I.wire(P, [[80, 46, 10], [102, 60, 14]], { tone: web ? 'ok' : 'lo', dashed: !web, flow: web }));

    var ok = st.seen.lan && st.seen.www;
    container.innerHTML = I.plate({
      fig: 'Fig 02', title: 'Trạm kết nối Mạng & Web', hint: 'Bật chế độ mạng để nối dây chia sẻ',
      readout: info[st.m][2], svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' + grp('Trạng thái kết nối', 'Chọn trạng thái mạng', pills([['off', 'Độc lập (Offline)'], ['lan', 'Nối mạng chia sẻ', 'is-good'], ['www', 'Internet + Web', 'is-good']], 'm', st.m)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + info[st.m][0] + '" aria-live="polite">' + info[st.m][1] + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(ok, ok ? '✓' : '1.', 'Thử cả hai chế độ Nối mạng chia sẻ và Internet + Web.') + '</div>'
    });
    done(st, ok, ctx);
  }
  bind(container, '[data-m]', function (el) { st.m = el.getAttribute('data-m'); st.seen[st.m] = true; render(); });
  render();
};

/* 3. Isometric Computer Scale Bench (Embedded -> PC -> Server/Mainframe -> Supercomputer) */
R['ch1-scale-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { t: si ? 'super' : 'emb', seen: { emb: true, pc: si, srv: si, super: si }, done: si };
  var map = {
    emb: { lbl: 'Máy tính nhúng', ro: '1 tác vụ · Gắn trong thiết bị', d: 0.12, fb: 'Máy tính nhúng nằm gọn trong lò vi sóng, ô tô hay máy giặt để làm đúng 1 việc chuyên biệt.' },
    pc: { lbl: 'Máy tính cá nhân', ro: '1 người dùng · Đa năng', d: 0.36, fb: 'PC và laptop tự thực hiện trọn vẹn nhập, xử lý, xuất và lưu trữ cho 1 người dùng.' },
    srv: { lbl: 'Server / Mainframe', ro: 'Hàng nghìn người cùng lúc', d: 0.72, fb: 'Máy chủ và mainframe phục vụ hàng trăm đến hàng nghìn kết nối giao dịch đồng thời.' },
    super: { lbl: 'Siêu máy tính', ro: 'Tỷ tỷ phép tính / giây', d: 0.98, fb: 'Supercomputer mạnh nhất, chuyên mô phỏng thời tiết, khí động lực và vật lý hạt nhân.' }
  };
  function render() {
    var cur = map[st.t], P = I.proj({ azimuth: 42, elevation: 28 }).fit([[-8, -8, 0], [156, 88, 60]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(74, 40, -3, I.box(P, 2, 2, -6, 144, 76, 6, { tone: 'lo', halo: true, screws: true }));
    add(74, 74, 1, I.ticks(P, 12, 72, 0.5, 122, 24, { axis: 'x', size: 2.2, every: 6, tone: 'mid' }));
    /* 4 physical scaled silhouettes clickable on SVG */
    add(20, 40, 4, I.box(P, 12, 32, 0, 14, 14, 6, { tone: st.t === 'emb' ? 'ok' : 'mid', bevel: 1, topLabel: 'IC', labelSize: 7.5, data: { t: 'emb' }, cursor: true }));
    add(50, 40, 10, I.box(P, 38, 28, 0, 22, 20, 16, { tone: st.t === 'pc' ? 'ok' : 'mid', bevel: 1.5, topLabel: 'PC', labelSize: 8.5, data: { t: 'pc' }, cursor: true }));
    add(84, 38, 22, I.box(P, 72, 22, 0, 24, 28, 34, { tone: st.t === 'srv' ? 'ok' : 'hi', bevel: 2, groove: 17, screws: true, topLabel: 'MAIN', labelSize: 7.8, data: { t: 'srv' }, cursor: true }));
    /* Supercomputer 3-rack cluster */
    [108, 122, 136].forEach(function (rx, idx) {
      add(rx, 36, 28, I.box(P, rx - 5, 18, 0, 11, 32, 46, { tone: st.t === 'super' ? 'ok' : 'hi', groove: 23, topLabel: idx === 1 ? 'SUPER' : '', labelSize: 7, data: { t: 'super' }, cursor: true }));
    });
    add(22, 14, 2, I.dial(P, 24, 15, 0.6, 10, cur.d, { tone: 'ok', ticks: 10, label: 'PWR' }));
    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 03', title: 'Thước đo quy mô máy tính', hint: 'Chạm trực tiếp từng khối máy hoặc nút chọn',
      readout: cur.ro, svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' + grp('Chọn cấp độ máy tính', 'Phân loại máy tính', pills([['emb', 'Nhúng'], ['pc', 'Cá nhân'], ['srv', 'Mainframe'], ['super', 'Siêu máy tính', 'is-good']], 't', st.t)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + (cnt >= 3 ? 'is-ok' : 'is-info') + '" aria-live="polite">' + cur.fb + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 3, cnt + '/3', 'So sánh ít nhất 3 cấp độ máy tính trên bệ đo.') + '</div>'
    });
    done(st, cnt >= 3, ctx);
  }
  bind(container, '[data-t]', function (el) { st.t = el.getAttribute('data-t'); st.seen[st.t] = true; render(); });
  render();
};
})();
