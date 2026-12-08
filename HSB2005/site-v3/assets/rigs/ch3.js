/* Tổng quan CNTT (HSB2005) v3 — Chương 3: Rigs isometric (Nhập liệu, Đầu đọc Quang học/RFID, Đầu ra) */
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

/* 1. Isometric Input Console (Keyboard / Mouse & Trackball / Touchpad / Voice & Gamepad) */
R['ch3-input-console'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { d: si ? 'mic' : 'kbd', seen: { kbd: true, ptr: si, pad: si, mic: si }, done: si };
  var map = {
    kbd: { ro: 'Mã quét phím → Ký tự', sig: '0100 0001', note: 'Bàn phím cơ và phím công thái học (ergonomic) giảm mỏi cổ tay khi nhập văn bản liên tục.' },
    ptr: { ro: 'Tọa độ (X, Y) → Con trỏ', sig: 'X:420 Y:188', note: 'Chuột quang, trackball (lăn bi tại chỗ) và chuột cảm ứng điều khiển con trỏ trên màn hình.' },
    pad: { ro: 'Cảm ứng đa điểm → Lệnh', sig: 'TOUCH · 2PT', note: 'Touchpad, màn hình cảm ứng và bút stylus nhận diện trực tiếp vị trí chạm trên bề mặt.' },
    mic: { ro: 'Sóng âm → Tín hiệu số', sig: 'PCM 44kHz', note: 'Micro thu âm giọng nói và tay cầm chơi game chuyển động cơ học thành tín hiệu số cho CPU.' }
  };
  function render() {
    var cur = map[st.d], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [150, 92, 46]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 42, -3, I.box(P, 2, 2, -6, 138, 80, 6, { tone: 'lo', halo: true, screws: true }));
    /* Keyboard block (front-left) */
    add(36, 56, 6, I.box(P, 12, 42, 0, 48, 28, 8, { tone: st.d === 'kbd' ? 'ok' : 'mid', bevel: 1.5, topLabel: 'KEYBOARD', labelSize: 7.4, data: { d: 'kbd' }, cursor: true }));
    /* Mouse + Trackball cylinder (front-center) */
    add(82, 60, 7, I.box(P, 70, 48, 0, 20, 22, 9, { tone: st.d === 'ptr' ? 'ok' : 'hi', bevel: 1.5, data: { d: 'ptr' }, cursor: true }));
    add(80, 56, 11, I.cyl(P, 80, 56, 9, 4.5, 4, { tone: st.d === 'ptr' ? 'lit' : 'mid', topLabel: 'BI', labelSize: 6.5, data: { d: 'ptr' }, cursor: true }));
    /* Touchpad / Stylus tablet (back-left) */
    add(34, 22, 5, I.box(P, 12, 10, 0, 44, 24, 6, { tone: st.d === 'pad' ? 'ok' : 'mid', bevel: 2, topLabel: 'TOUCH', labelSize: 7.5, data: { d: 'pad' }, cursor: true }));
    /* Mic stand cylinder (back-center) */
    add(80, 22, 12, I.cyl(P, 80, 22, 0, 8, 22, { tone: st.d === 'mic' ? 'ok' : 'hi', rings: 2, knurl: 10, topLabel: 'MIC', labelSize: 7.2, data: { d: 'mic' }, cursor: true }));
    /* Signal Bus Receiver Box (right) */
    add(118, 42, 14, I.box(P, 102, 20, 0, 32, 44, 22, { tone: 'blue', bevel: 2, screws: true, topLabel: cur.sig, labelSize: 7.4 }));
    var src = st.d === 'kbd' ? [60, 56, 5] : (st.d === 'ptr' ? [90, 58, 6] : (st.d === 'pad' ? [56, 22, 4] : [88, 22, 10]));
    add(92, 42, 8, I.wire(P, [src, [102, 42, 10]], { tone: 'ok', flow: true }));

    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 08', title: 'Bàn điều khiển Thiết bị nhập', hint: 'Chạm từng thiết bị trên bàn để xem tín hiệu',
      readout: cur.ro, svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' + grp('Chọn thiết bị đầu vào', 'Thiết bị đầu vào', pills([['kbd', 'Bàn phím'], ['ptr', 'Chuột / Trackball'], ['pad', 'Cảm ứng'], ['mic', 'Giọng nói / Mic']], 'd', st.d)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + (cnt >= 3 ? 'is-ok' : 'is-info') + '" aria-live="polite">' + cur.note + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 3, cnt + '/3', 'Thử ít nhất 3 nhóm thiết bị nhập liệu trên bàn.') + '</div>'
    });
    done(st, cnt >= 3, ctx);
  }
  bind(container, '[data-d]', function (el) { st.d = el.getAttribute('data-d'); st.seen[st.d] = true; render(); });
  render();
};

/* 2. Hero Isometric Optical Scanner, Barcode Laser, MICR, RFID & Biometric Gantry Rig */
R['ch3-scanner-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { m: si ? 'rfid' : 'bar', scanned: si, seen: { bar: si, micr: si, rfid: si, bio: si }, done: si };
  var modes = {
    bar: { nm: 'Đầu đọc Mã vạch', card: '||||||', beam: 'err', d01: 0.75, ro: 'Laser phản xạ · Mã sản phẩm', note: 'Đầu đọc mã vạch dùng tia laser quét vạch đen trắng để nhận diện tức thì giá và mã hàng.' },
    micr: { nm: 'Đầu đọc MICR', card: 'SÉC 049', beam: 'blue', d01: 0.62, ro: 'Mực từ tính · Séc ngân hàng', note: 'MICR đọc chữ in bằng mực từ tính ở mép dưới tờ séc trong hệ thống ngân hàng.' },
    rfid: { nm: 'Đầu đọc RFID', card: 'TAG RF', beam: 'ok', d01: 0.96, ro: 'Sóng vô tuyến · Không cần tiếp xúc', note: 'RFID dùng sóng vô tuyến đọc thẻ qua khoảng cách mà không cần nhìn thẳng hay chạm sát.' },
    bio: { nm: 'Sinh trắc học', card: 'VÂN TAY', beam: 'ok', d01: 0.88, ro: 'Đặc điểm cơ thể · Xác thực danh tính', note: 'Máy quét vân tay, mống mắt hay khuôn mặt đối chiếu đặc điểm sinh học duy nhất của người dùng.' }
  };
  function render() {
    var cur = modes[st.m], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [150, 94, 58]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 42, -3, I.box(P, 2, 2, -6, 138, 82, 6, { tone: 'lo', halo: true, screws: true }));
    /* Conveyor rail bed */
    add(58, 42, 3, I.box(P, 12, 26, 0, 92, 34, 5, { tone: 'mid', groove: 2.5 }));
    add(58, 62, 6, I.ticks(P, 16, 58, 5.4, 84, 16, { axis: 'x', size: 2, every: 4, tone: 'mid' }));
    /* Overhead Gantry Arch (2 posts + bridge + optical/RF head) */
    add(54, 20, 20, I.box(P, 48, 16, 0, 10, 10, 40, { tone: 'hi', screws: true }));
    add(54, 66, 20, I.box(P, 48, 60, 0, 10, 10, 40, { tone: 'hi', screws: true }));
    add(54, 42, 42, I.box(P, 46, 16, 38, 14, 54, 8, { tone: st.scanned ? cur.beam : 'hi', bevel: 1.5, screws: true, topLabel: 'SCAN', labelSize: 7.4, data: { sc: 1 }, cursor: true }));
    /* Sample Card / Tag sliding under head */
    var cx = st.scanned ? 56 : 24;
    add(cx, 42, 10, I.box(P, cx - 12, 32, 5, 24, 20, 4, { tone: st.scanned ? 'ok' : 'lit', topLabel: cur.card, labelSize: 7.4, data: { sc: 1 }, cursor: true }));
    /* Active Laser / RF Beam lines from gantry head to card */
    if (st.scanned) {
      add(56, 42, 24, I.wire(P, [[53, 42, 38], [56, 42, 9]], { tone: cur.beam, flow: true }));
      if (st.m === 'rfid') add(56, 42, 24, I.cyl(P, 56, 42, 12, 13, 0, { tone: 'ok', rings: 2 }));
    }
    /* Right Telemetry Dial Console */
    add(122, 42, 14, I.box(P, 108, 22, 0, 28, 40, 22, { tone: st.scanned ? 'ok' : 'mid', bevel: 1.8, screws: true }));
    add(122, 42, 24, I.dial(P, 122, 42, 22.6, 11, st.scanned ? cur.d01 : 0.1, { tone: st.scanned ? 'ok' : 'mid', ticks: 10, label: st.scanned ? 'OK' : 'IDLE' }));
    add(82, 42, 12, I.wire(P, [[60, 42, 38], [108, 42, 16]], { tone: st.scanned ? 'ok' : 'mid', flow: st.scanned }));

    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 09', title: 'Cổng quét Quang học, MICR & RFID', hint: 'Chọn loại thẻ rồi bấm Quét qua đầu đọc',
      readout: st.scanned ? cur.ro : 'Chờ đưa thẻ qua cổng', svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' +
        grp('Chọn công nghệ nhận dạng', 'Công nghệ đầu đọc', pills([['bar', 'Mã vạch'], ['micr', 'Séc MICR'], ['rfid', 'Thẻ RFID', 'is-good'], ['bio', 'Sinh trắc học']], 'm', st.m)) +
        '<button type="button" class="im-btn is-primary" data-sc="1">▶ Đưa qua đầu đọc</button></div>',
      feedbackHtml: '<div class="im-feedback ' + (st.scanned ? 'is-ok' : 'is-info') + '" aria-live="polite">' + (st.scanned ? cur.note : 'Chọn loại thẻ bên trên rồi bấm nút để kích hoạt tia quét hoặc sóng vô tuyến.') + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 3, cnt + '/3', 'Quét thử ít nhất 3 công nghệ nhận dạng khác nhau.') + '</div>'
    });
    done(st, cnt >= 3, ctx);
  }
  bind(container, '[data-m],[data-sc]', function (el) {
    if (el.hasAttribute('data-m')) { st.m = el.getAttribute('data-m'); st.scanned = false; }
    if (el.hasAttribute('data-sc')) { st.scanned = true; st.seen[st.m] = true; }
    render();
  });
  render();
};

/* 3. Isometric Output Station (LCD Display / Photo Printer / Speaker / Projector) */
R['ch3-output-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { o: si ? 'prt' : 'lcd', seen: { lcd: true, prt: si, spk: si, prj: si }, done: si };
  var map = {
    lcd: { ro: 'Bản mềm (Soft copy) · Pixel', note: 'Màn hình LCD/OLED hiển thị văn bản, hình ảnh, video sắc nét theo độ phân giải điểm ảnh (pixel).' },
    prt: { ro: 'Bản cứng (Hard copy) · DPI', note: 'Máy in phun và máy in laser xuất thông tin lên giấy; độ nét đo bằng chấm trên inch (DPI).' },
    spk: { ro: 'Âm thanh số → Sóng âm', note: 'Loa và tai nghe biến dữ liệu số thành âm thanh, giọng nói và nhạc cho người nghe.' },
    prj: { ro: 'Chiếu màn lớn · Bảng tương tác', note: 'Máy chiếu và bảng trắng tương tác phóng to màn hình máy tính cho cả phòng học cùng theo dõi.' }
  };
  function render() {
    var cur = map[st.o], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [150, 92, 54]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 42, -3, I.box(P, 2, 2, -6, 138, 80, 6, { tone: 'lo', halo: true, screws: true }));
    /* LCD Monitor (back-left) */
    add(34, 24, 18, I.box(P, 14, 14, 6, 40, 10, 28, { tone: st.o === 'lcd' ? 'ok' : 'hi', bevel: 2, topLabel: 'LCD', labelSize: 8, data: { o: 'lcd' }, cursor: true }));
    add(34, 24, 3, I.box(P, 24, 14, 0, 20, 12, 6, { tone: 'mid' }));
    /* Printer with paper tray (front-left) */
    add(36, 62, 10, I.box(P, 14, 48, 0, 40, 26, 16, { tone: st.o === 'prt' ? 'ok' : 'mid', bevel: 1.5, groove: 8, topLabel: 'PRINTER', labelSize: 7.4, data: { o: 'prt' }, cursor: true }));
    add(36, 62, 20, I.box(P, 22, 54, 16, 24, 14, 6, { tone: st.o === 'prt' ? 'lit' : 'lo', topLabel: 'DPI', labelSize: 7.2, data: { o: 'prt' }, cursor: true }));
    /* Speaker Tower (back-right) */
    add(112, 24, 16, I.box(P, 98, 12, 0, 24, 22, 30, { tone: st.o === 'spk' ? 'ok' : 'hi', bevel: 1.5, topLabel: 'AUDIO', labelSize: 7.5, data: { o: 'spk' }, cursor: true }));
    add(110, 24, 32, I.cyl(P, 110, 23, 30, 7, 3, { tone: st.o === 'spk' ? 'ok' : 'mid', rings: 2, data: { o: 'spk' }, cursor: true }));
    /* Projector Unit + Lens (front-right) */
    add(110, 62, 9, I.box(P, 92, 48, 0, 34, 24, 14, { tone: st.o === 'prj' ? 'ok' : 'mid', bevel: 1.5, topLabel: 'PROJECTOR', labelSize: 6.8, data: { o: 'prj' }, cursor: true }));
    add(90, 60, 8, I.cyl(P, 88, 60, 4, 5.5, 6, { tone: st.o === 'prj' ? 'blue' : 'lo', rings: 1 }));
    /* Signal cable hub center */
    add(74, 42, 6, I.box(P, 64, 34, 0, 18, 16, 10, { tone: 'blue', topLabel: 'OUT', labelSize: 7.4 }));
    var dst = st.o === 'lcd' ? [54, 22, 10] : (st.o === 'prt' ? [54, 60, 8] : (st.o === 'spk' ? [98, 24, 10] : [92, 60, 8]));
    add(74, 42, 8, I.wire(P, [[73, 42, 8], dst], { tone: 'ok', flow: true }));

    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 10', title: 'Trạm thiết bị Đầu ra (Output)', hint: 'Chạm thiết bị đầu ra để so sánh bản mềm và bản cứng',
      readout: cur.ro, svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' + grp('Chọn thiết bị đầu ra', 'Thiết bị đầu ra', pills([['lcd', 'Màn hình'], ['prt', 'Máy in'], ['spk', 'Loa / Âm thanh'], ['prj', 'Máy chiếu']], 'o', st.o)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + (cnt >= 3 ? 'is-ok' : 'is-info') + '" aria-live="polite">' + cur.note + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 3, cnt + '/3', 'Khám phá ít nhất 3 loại thiết bị đầu ra.') + '</div>'
    });
    done(st, cnt >= 3, ctx);
  }
  bind(container, '[data-o]', function (el) { st.o = el.getAttribute('data-o'); st.seen[st.o] = true; render(); });
  render();
};
})();
