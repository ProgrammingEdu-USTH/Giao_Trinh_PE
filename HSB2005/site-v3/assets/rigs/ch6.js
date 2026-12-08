/* Tổng quan CNTT (HSB2005) v3 — Chương 6: Rigs isometric (Lập lịch HĐH, Khởi động/Phân loại, Chống phân mảnh) */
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

/* 1. Hero Isometric OS Scheduler, Virtual Memory & Sleep/Hibernate Rig */
R['ch6-scheduler-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { m: si ? 'hib' : 'multi', seen: { multi: true, vmem: si, sleep: si, hib: si }, done: si };
  var info = {
    multi: { ro: 'Đa nhiệm · Chia lát CPU cho 3 ứng dụng', d: 0.88, note: 'Hệ điều hành chia từng lát thời gian siêu ngắn của CPU để nhiều ứng dụng chạy đồng thời mượt mà.' },
    vmem: { ro: 'Bộ nhớ ảo · Mượn đĩa cứng làm RAM phụ', d: 0.62, note: 'Khi RAM đầy, hệ điều hành chuyển tạm phần ít dùng sang ổ cứng (Virtual memory) để không bị treo máy.' },
    sleep: { ro: 'Sleep · Giữ dữ liệu trên RAM (tốn ít điện)', d: 0.24, note: 'Chế độ Sleep lưu trạng thái đang mở trong RAM và hạ nguồn; bật lại rất nhanh nhưng vẫn cần điện nhẹ.' },
    hib: { ro: 'Hibernate · Lưu xuống ổ cứng rồi tắt hẳn điện', d: 0.05, note: 'Hibernate chép toàn bộ trạng thái RAM xuống ổ cứng rồi tắt nguồn hoàn toàn, không tốn pin.' }
  };
  function render() {
    var cur = info[st.m], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [150, 92, 50]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 42, -3, I.box(P, 2, 2, -6, 138, 80, 6, { tone: 'lo', halo: true, screws: true }));
    /* Left: 3 Task Blocks queued */
    [[14, 'APP 1'], [34, 'APP 2'], [54, 'APP 3']].forEach(function (t, i) {
      var act = st.m === 'multi' || (st.m === 'vmem' && i < 2);
      add(22, t[0] + 6, 8, I.box(P, 10, t[0], 0, 24, 15, act ? 14 : 7, { tone: act ? 'blue' : 'lo', topLabel: t[1], labelSize: 7.2 }));
    });
    /* Center: OS Scheduler Drum + Dial */
    add(68, 40, 14, I.box(P, 48, 22, 0, 38, 36, 20, { tone: st.m === 'hib' ? 'lo' : 'ok', bevel: 2, screws: true }));
    add(68, 40, 23, I.dial(P, 67, 40, 20.6, 12, cur.d, { tone: st.m === 'hib' ? 'mid' : 'ok', ticks: 10, label: 'OS' }));
    /* Right Top: RAM Slab */
    var ramOn = st.m !== 'hib';
    add(118, 22, 12, I.box(P, 102, 10, 0, 32, 24, 18, { tone: st.m === 'vmem' ? 'err' : (ramOn ? 'ok' : 'lo'), bevel: 1.5, topLabel: st.m === 'vmem' ? 'RAM ĐẦY' : 'RAM', labelSize: 7.4 }));
    /* Right Bottom: Disk / Swap Slab */
    var dskOn = st.m === 'vmem' || st.m === 'hib';
    add(118, 60, 10, I.box(P, 102, 48, 0, 32, 26, 16, { tone: dskOn ? 'blue' : 'mid', bevel: 1.5, topLabel: st.m === 'vmem' ? 'SWAP' : 'DISK', labelSize: 7.4 }));
    /* Wires */
    add(41, 40, 10, I.wire(P, [[34, 40, 9], [48, 40, 10]], { tone: st.m === 'multi' ? 'ok' : 'mid', flow: st.m === 'multi' }));
    add(94, 28, 10, I.wire(P, [[86, 34, 10], [102, 22, 10]], { tone: ramOn ? 'ok' : 'lo', flow: st.m === 'multi' || st.m === 'sleep' }));
    add(118, 42, 10, I.wire(P, [[118, 34, 10], [118, 48, 10]], { tone: dskOn ? 'blue' : 'lo', dashed: !dskOn, flow: dskOn }));

    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 17', title: 'Bộ điều phối HĐH & Bộ nhớ ảo', hint: 'Chuyển chế độ để xem HĐH quản lý CPU, RAM và nguồn',
      readout: cur.ro, svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' + grp('Chế độ hoạt động của HĐH', 'Chế độ HĐH', pills([['multi', 'Đa nhiệm'], ['vmem', 'RAM ảo'], ['sleep', 'Sleep'], ['hib', 'Hibernate', 'is-good']], 'm', st.m)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + (cnt >= 3 ? 'is-ok' : 'is-info') + '" aria-live="polite">' + cur.note + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 3, cnt + '/3', 'Thử ít nhất 3 chế độ điều phối và quản lý nguồn của HĐH.') + '</div>'
    });
    done(st, cnt >= 3, ctx);
  }
  bind(container, '[data-m]', function (el) { st.m = el.getAttribute('data-m'); st.seen[st.m] = true; render(); });
  render();
};

/* 2. Isometric OS Categories & Admin Account Gate (Stand-alone / Server / Embedded + Admin vs Standard) */
R['ch6-boot-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { os: si ? 'srv' : 'std', adm: si, seen: { std: true, srv: si, emb: si }, chA: si, done: si };
  var map = {
    std: { ro: 'Stand-alone OS · Windows / macOS / Linux', note: 'HĐH độc lập chạy hoàn chỉnh trên máy tính cá nhân và laptop hàng ngày.' },
    srv: { ro: 'Server OS · Windows Server / UNIX', note: 'HĐH máy chủ quản trị hàng trăm kết nối mạng, phân quyền tài khoản và dịch vụ tập trung.' },
    emb: { ro: 'Embedded OS · iOS / Android / Thiết bị', note: 'HĐH nhúng nằm sẵn trên chip ROM/Flash của điện thoại, máy bán hàng và thiết bị di động.' }
  };
  function render() {
    var cur = map[st.os], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [150, 90, 52]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 40, -3, I.box(P, 2, 2, -6, 138, 78, 6, { tone: 'lo', halo: true, screws: true }));
    /* 3 OS Tier Pillars */
    [['std', 14, 22, 'PC OS'], ['srv', 48, 36, 'SERVER'], ['emb', 82, 14, 'EMBED']].forEach(function (o) {
      var act = st.os === o[0];
      add(o[1] + 12, 40, o[2] / 2, I.box(P, o[1], 24, 0, 26, 32, o[2], { tone: act ? 'ok' : 'mid', bevel: 1.6, screws: act, topLabel: o[3], labelSize: 7.4, data: { o: o[0] }, cursor: true }));
    });
    /* Right: Account Permission Gate (Admin vs Standard User) */
    add(124, 40, 14, I.box(P, 112, 22, 0, 24, 36, 22, { tone: st.adm ? 'ok' : 'blue', bevel: 1.5, screws: true, topLabel: st.adm ? 'ADMIN' : 'USER', labelSize: 7.5, data: { a: 1 }, cursor: true }));
    add(124, 40, 26, I.cyl(P, 124, 40, 22, 6, st.adm ? 12 : 5, { tone: st.adm ? 'ok' : 'mid', rings: 1 }));
    add(108, 40, 10, I.wire(P, [[104, 40, 10], [112, 40, 10]], { tone: st.adm ? 'ok' : 'blue', flow: true }));

    var ok = st.chA && Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length >= 2;
    container.innerHTML = I.plate({
      fig: 'Fig 18', title: 'Phân loại HĐH & Cổng quyền Admin', hint: 'Chạm khối HĐH và đổi quyền tài khoản bên phải',
      readout: cur.ro + (st.adm ? ' · Quyền Admin' : ' · Quyền thường'), svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' +
        grp('Loại hệ điều hành', 'Phân loại HĐH', pills([['std', 'Độc lập (PC)'], ['srv', 'Máy chủ (Server)', 'is-good'], ['emb', 'Nhúng / Di động']], 'o', st.os)) +
        '<button type="button" class="im-pill ' + (st.adm ? 'is-good' : 'is-active') + '" data-a="1" aria-pressed="' + st.adm + '">' + (st.adm ? 'Đang dùng tài khoản Admin (Cài đặt hệ thống)' : 'Chuyển sang tài khoản Quản trị (Admin)') + '</button></div>',
      feedbackHtml: '<div class="im-feedback ' + (ok ? 'is-ok' : 'is-info') + '" aria-live="polite">' + (st.adm ? 'Tài khoản Quản trị (Administrator) có toàn quyền cài đặt phần mềm, đổi cấu hình và quản lý người dùng khác.' : cur.note) + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(ok, ok ? '✓' : '1.', 'So sánh ít nhất 2 nhóm HĐH và thử đổi quyền tài khoản Admin.') + '</div>'
    });
    done(st, ok, ctx);
  }
  bind(container, '[data-o],[data-a]', function (el) {
    if (el.hasAttribute('data-o')) { st.os = el.getAttribute('data-o'); st.seen[st.os] = true; }
    if (el.hasAttribute('data-a')) { st.adm = !st.adm; st.chA = true; }
    render();
  });
  render();
};

/* 3. Hero naive-fail Isometric Disk Defragmenter & System Utility Rig */
R['ch6-defrag-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { defrag: si, util: 'def', testedSlow: si, done: si };
  var utils = {
    def: ['Chống phân mảnh (Defragmenter)', 'Gom các mảnh tệp nằm rải rác về liền kề nhau để đầu đọc tìm tệp nhanh hơn nhiều lần.'],
    uni: ['Gỡ cài đặt (Uninstaller)', 'Xóa sạch tệp ứng dụng và các mục hệ thống liên quan khi không còn dùng nữa.'],
    fw: ['Tường lửa cá nhân (Firewall)', 'Lọc và chặn các kết nối mạng trái phép đi vào hoặc thoát ra khỏi máy tính.']
  };

  function render() {
    var clean = st.defrag, seek = clean ? '6 ms' : '24 ms', d01 = clean ? 0.22 : 0.92;
    var P = I.proj({ azimuth: 42, elevation: 32 }).fit([[-8, -8, 0], [150, 92, 44]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 42, -3, I.box(P, 2, 2, -6, 138, 80, 6, { tone: 'lo', halo: true, screws: true }));
    /* Left-Center: Isometric Disk Sector Grid (8 sectors scattered vs contiguous) */
    add(50, 42, 4, I.box(P, 10, 14, 0, 82, 56, 6, { tone: 'mid', bevel: 1.5, screws: true }));
    var order = clean
      ? ['ok', 'ok', 'ok', 'blue', 'blue', 'blue', 'lo', 'lo']
      : ['ok', 'lo', 'blue', 'ok', 'err', 'blue', 'ok', 'blue'];
    var lbls = clean
      ? ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', '', '']
      : ['A1', '', 'B1', 'A2', 'X', 'B2', 'A3', 'B3'];
    order.forEach(function (tn, idx) {
      var col = idx % 4, row = Math.floor(idx / 4);
      var bx = 16 + col * 18, by = 22 + row * 22;
      add(bx + 7, by + 8, 10, I.box(P, bx, by, 6, 15, 17, tn === 'lo' ? 2 : 9, { tone: tn, topLabel: lbls[idx], labelSize: 7 }));
    });
    /* Read path wire jumping around when fragmented vs smooth straight line when defragged */
    var path3d = clean ? [[23, 30, 16], [59, 30, 16]] : [[23, 30, 16], [77, 30, 16], [59, 52, 16], [23, 52, 16]];
    add(50, 42, 18, I.wire(P, path3d, { tone: clean ? 'ok' : 'err', flow: true }));
    /* Right: Seek-Time Dial Console */
    add(118, 42, 14, I.box(P, 102, 20, 0, 32, 44, 20, { tone: clean ? 'ok' : 'err', bevel: 1.8, screws: true }));
    add(118, 42, 23, I.dial(P, 118, 42, 20.6, 12, d01, { tone: clean ? 'ok' : 'err', ticks: 10, label: seek }));

    var fb = st.util !== 'def' ? ['is-info', utils[st.util][1]]
      : (clean ? ['is-ok', 'Sau khi chạy Disk Defragmenter, các mảnh A1–A3 và B1–B3 nằm liền kề, thời gian tìm đọc giảm từ 24 ms xuống 6 ms.']
        : ['is-err', 'Tệp A và B bị chia mảnh nằm rải rác trên đĩa khiến đầu đọc phải nhảy liên tục (24 ms). Hãy bấm Chống phân mảnh.']);

    container.innerHTML = I.plate({
      fig: 'Fig 19', title: 'Đĩa phân mảnh & Tiện ích hệ thống', hint: 'Chạy chống phân mảnh để gom các khối tệp liền kề',
      readout: (clean ? 'Liền kề · ' : 'Phân mảnh · ') + 'Đọc ' + seek, svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' +
        grp('Hành động trên ổ đĩa', 'Tiện ích chống phân mảnh',
          '<button type="button" class="im-pill' + (!clean ? ' is-danger' : '') + '" data-df="0" aria-pressed="' + (!clean) + '">Trạng thái phân mảnh (24 ms)</button>' +
          '<button type="button" class="im-pill' + (clean ? ' is-good' : '') + '" data-df="1" aria-pressed="' + clean + '">Sửa: Chống phân mảnh (6 ms)</button>') +
        grp('Xem nhanh tiện ích khác', 'Tiện ích hệ thống', pills([['def', 'Defragmenter'], ['uni', 'Uninstaller'], ['fw', 'Firewall']], 'u', st.util)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + fb[0] + '" aria-live="polite">' + fb[1] + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(clean, clean ? '✓' : '1.', 'Bấm Sửa: Chống phân mảnh để gom các khối tệp về liền kề nhau.') + '</div>'
    });
    done(st, clean, ctx);
  }
  bind(container, '[data-df],[data-u]', function (el) {
    if (el.hasAttribute('data-df')) { st.defrag = el.getAttribute('data-df') === '1'; st.util = 'def'; }
    if (el.hasAttribute('data-u')) st.util = el.getAttribute('data-u');
    render();
  });
  render();
};
})();
