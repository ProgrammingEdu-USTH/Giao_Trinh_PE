/* Tổng quan CNTT (HSB2005) v3 — Chương 5: Rigs isometric (Chuỗi truyền thông, Switch/Tô-pô, Gói tin giao thức) */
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

/* 1. Isometric 5-Element Digital Communication Bench (Sender -> Modem -> Channel -> Receiver + Services) */
R['ch5-comm-chain'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { svc: si ? 'vid' : 'sms', ch: si ? 'fiber' : 'air', sent: si, seen: { sms: si, mms: si, vid: si }, done: si };
  var svcs = {
    sms: { nm: 'SMS', ro: 'Tin nhắn văn bản ngắn', d: 0.35, note: 'SMS gửi thông điệp văn bản ngắn giữa các thiết bị qua kênh truyền và thiết bị liên lạc.' },
    mms: { nm: 'MMS / Groupware', ro: 'Ảnh · Âm thanh · Cộng tác nhóm', d: 0.68, note: 'MMS gửi kèm ảnh, video; còn groupware giúp cả nhóm chia sẻ lịch, tệp và dự án trực tuyến.' },
    vid: { nm: 'Hội nghị video', ro: 'Hình ảnh + Thoại thời gian thực', d: 0.94, note: 'Video conferencing truyền đồng thời hình ảnh và âm thanh trực tiếp qua mạng băng thông rộng.' }
  };
  function render() {
    var cur = svcs[st.svc], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [150, 88, 44]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 40, -3, I.box(P, 2, 2, -6, 138, 76, 6, { tone: 'lo', halo: true, screws: true }));
    /* 1. Sending device */
    add(20, 40, 10, I.box(P, 8, 24, 0, 24, 32, 18, { tone: st.sent ? 'blue' : 'hi', bevel: 1.5, topLabel: 'GỬI', labelSize: 8, data: { go: 1 }, cursor: true }));
    /* 2. Sending Comm Device (Modem/NIC) */
    add(46, 40, 8, I.box(P, 38, 28, 0, 14, 24, 12, { tone: st.sent ? 'ok' : 'mid', topLabel: 'TX', labelSize: 7.4 }));
    /* 3. Transmission Channel Bridge */
    add(71, 40, 8, I.box(P, 58, 24, 0, 26, 32, 10, { tone: st.ch === 'fiber' ? 'ok' : 'blue', bevel: 1.5, topLabel: st.ch === 'fiber' ? 'FIBER' : 'WIRELESS', labelSize: 6.8 }));
    /* 4. Receiving Comm Device */
    add(96, 40, 8, I.box(P, 90, 28, 0, 14, 24, 12, { tone: st.sent ? 'ok' : 'mid', topLabel: 'RX', labelSize: 7.4 }));
    /* 5. Receiving Device + Dial */
    add(122, 40, 12, I.box(P, 110, 22, 0, 26, 36, 20, { tone: st.sent ? 'ok' : 'hi', bevel: 1.5, screws: true, topLabel: st.sent ? cur.nm : 'NHẬN', labelSize: 7.6 }));
    add(71, 14, 6, I.dial(P, 71, 13, 0.6, 10, st.sent ? cur.d : 0.1, { tone: st.sent ? 'ok' : 'mid', ticks: 8, label: 'BW' }));
    /* Wires linking the 5 elements */
    add(35, 40, 8, I.wire(P, [[32, 40, 8], [38, 40, 8]], { tone: st.sent ? 'ok' : 'mid', flow: st.sent }));
    add(55, 40, 8, I.wire(P, [[52, 40, 8], [58, 40, 8]], { tone: st.sent ? 'ok' : 'mid', flow: st.sent }));
    add(87, 40, 8, I.wire(P, [[84, 40, 8], [90, 40, 8]], { tone: st.sent ? 'ok' : 'mid', flow: st.sent }));
    add(107, 40, 8, I.wire(P, [[104, 40, 8], [110, 40, 8]], { tone: st.sent ? 'ok' : 'mid', flow: st.sent }));

    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 14', title: 'Chuỗi 5 thành phần Truyền thông số', hint: 'Chọn dịch vụ, kênh truyền rồi bấm Truyền tin',
      readout: st.sent ? (cur.nm + ' · ' + (st.ch === 'fiber' ? 'Cáp quang' : 'Không dây')) : 'Chờ phát tín hiệu',
      svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' +
        grp('Dịch vụ & Kênh truyền', 'Dịch vụ truyền thông', pills([['sms', 'SMS'], ['mms', 'MMS'], ['vid', 'Hội nghị video', 'is-good']], 'sv', st.svc) + pills([['air', 'Không dây'], ['fiber', 'Cáp quang', 'is-good']], 'ch', st.ch)) +
        '<button type="button" class="im-btn is-primary" data-go="1">▶ Phát tín hiệu</button></div>',
      feedbackHtml: '<div class="im-feedback ' + (st.sent ? 'is-ok' : 'is-info') + '" aria-live="polite">' + (st.sent ? cur.note : 'Một hệ truyền thông số luôn cần thiết bị gửi, thiết bị liên lạc, kênh truyền và thiết bị nhận.') + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 2, cnt + '/2', 'Phát thử ít nhất 2 dịch vụ truyền thông qua chuỗi 5 thành phần.') + '</div>'
    });
    done(st, cnt >= 2, ctx);
  }
  bind(container, '[data-sv],[data-ch],[data-go]', function (el) {
    if (el.hasAttribute('data-sv')) { st.svc = el.getAttribute('data-sv'); st.sent = false; }
    if (el.hasAttribute('data-ch')) st.ch = el.getAttribute('data-ch');
    if (el.hasAttribute('data-go')) { st.sent = true; st.seen[st.svc] = true; }
    render();
  });
  render();
};

/* 2. Hero Isometric Network Topology & Switch Gantry (Star / Bus / Ring + Live Fault Injection!) */
R['ch5-switch-gantry'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { tp: si ? 'star' : 'bus', cut: si, seen: { bus: true, ring: si, star: si }, testedCut: si, done: si };
  var info = {
    bus: { ro: 'Bus · 1 cáp trục chung', okMsg: 'Tô-pô Bus nối mọi máy vào 1 cáp trục duy nhất, đơn giản và ít dây.', cutMsg: 'Đứt cáp trục chính khiến tín hiệu mất liên kết hàng loạt ở nhánh sau.' },
    ring: { ro: 'Ring · Vòng khép kín 1 chiều', okMsg: 'Tô-pô Ring truyền tín hiệu theo vòng tròn qua từng trạm kế tiếp nhau.', cutMsg: 'Một điểm trên vòng bị ngắt có thể làm gián đoạn chuỗi truyền kế tiếp.' },
    star: { ro: 'Star · Switch trung tâm (LAN chuẩn)', okMsg: 'Tô-pô Star nối mỗi máy riêng về Switch trung tâm; đứt 1 dây nhánh không ảnh hưởng các máy khác.', cutMsg: 'Đứt dây nhánh PC1 chỉ ngắt riêng PC1; các máy PC2, PC3, PC4 vẫn hoạt động bình thường qua Switch.' }
  };

  function render() {
    var cur = info[st.tp], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [150, 94, 46]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 42, -3, I.box(P, 2, 2, -6, 138, 82, 6, { tone: 'lo', halo: true, screws: true }));
    var pts = [[20, 18, 'PC1'], [118, 18, 'PC2'], [20, 66, 'PC3'], [118, 66, 'PC4']];
    if (st.tp === 'star') {
      /* Central Switch Gantry */
      add(70, 42, 14, I.box(P, 54, 28, 0, 32, 28, 22, { tone: 'ok', bevel: 2, screws: true, topLabel: 'SWITCH', labelSize: 7.4 }));
      pts.forEach(function (n, idx) {
        var dead = st.cut && idx === 0;
        add(n[0], n[1], 10, I.box(P, n[0] - 10, n[1] - 9, 0, 20, 18, 14, { tone: dead ? 'err' : 'blue', bevel: 1.4, topLabel: n[2], labelSize: 7.5 }));
        add((n[0] + 70) / 2, (n[1] + 42) / 2, 8, I.wire(P, [[n[0], n[1], 8], [70, 42, 10]], { tone: dead ? 'err' : 'ok', dashed: dead, flow: !dead }));
      });
    } else if (st.tp === 'bus') {
      /* Central Bus Backbone Cable */
      add(70, 42, 4, I.box(P, 16, 38, 0, 108, 8, 6, { tone: st.cut ? 'err' : 'blue', topLabel: st.cut ? 'ĐỨT TRỤC' : 'BUS CHUNG', labelSize: 7 }));
      pts.forEach(function (n, idx) {
        var dead = st.cut && (idx === 1 || idx === 3);
        add(n[0], n[1], 10, I.box(P, n[0] - 10, n[1] - 9, 0, 20, 18, 14, { tone: dead ? 'err' : 'hi', bevel: 1.4, topLabel: n[2], labelSize: 7.5 }));
        add(n[0], (n[1] + 42) / 2, 6, I.wire(P, [[n[0], n[1], 7], [n[0], 42, 5]], { tone: dead ? 'err' : 'ok', dashed: dead, flow: !dead }));
      });
    } else {
      /* Ring Closed Loop */
      pts.forEach(function (n, idx) {
        var dead = st.cut && idx >= 1;
        add(n[0], n[1], 10, I.box(P, n[0] - 10, n[1] - 9, 0, 20, 18, 14, { tone: dead ? 'err' : 'blue', bevel: 1.4, topLabel: n[2], labelSize: 7.5 }));
      });
      var edges = [[0, 1], [1, 3], [3, 2], [2, 0]];
      edges.forEach(function (e, i) {
        var a = pts[e[0]], b = pts[e[1]], dead = st.cut && i === 0;
        add((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 8, I.wire(P, [[a[0], a[1], 8], [b[0], b[1], 8]], { tone: dead ? 'err' : 'ok', dashed: dead, flow: !st.cut }));
      });
      add(70, 42, 4, I.dial(P, 70, 42, 1, 13, st.cut ? 0.1 : 0.9, { tone: st.cut ? 'err' : 'ok', ticks: 8, label: 'RING' }));
    }

    var ok = st.testedCut && st.seen.star && (st.seen.bus || st.seen.ring);
    var fbCls = st.cut ? (st.tp === 'star' ? 'is-ok' : 'is-err') : 'is-info';
    container.innerHTML = I.plate({
      fig: 'Fig 15', title: 'Bàn thử Tô-pô mạng & Đứt dây', hint: 'Đổi cấu trúc mạng rồi thử cắt 1 dây cáp',
      readout: cur.ro + (st.cut ? (st.tp === 'star' ? ' · 3/4 sống' : ' · Gián đoạn') : ' · 4/4 online'),
      svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' +
        grp('Chọn tô-pô mạng', 'Tô-pô mạng', pills([['bus', 'Bus'], ['ring', 'Ring'], ['star', 'Star (Switch)', 'is-good']], 'tp', st.tp)) +
        '<button type="button" class="im-pill ' + (st.cut ? 'is-danger' : 'is-active') + '" data-cut="1" aria-pressed="' + st.cut + '">' + (st.cut ? 'Đang cắt thử 1 dây (Bấm nối lại)' : 'Thử cắt 1 đoạn dây cáp') + '</button></div>',
      feedbackHtml: '<div class="im-feedback ' + fbCls + '" aria-live="polite">' + (st.cut ? cur.cutMsg : cur.okMsg) + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(ok, ok ? '✓' : '1.', 'So sánh Star với Bus hoặc Ring khi bấm thử cắt 1 đoạn dây cáp.') + '</div>'
    });
    done(st, ok, ctx);
  }
  bind(container, '[data-tp],[data-cut]', function (el) {
    if (el.hasAttribute('data-tp')) { st.tp = el.getAttribute('data-tp'); st.seen[st.tp] = true; }
    if (el.hasAttribute('data-cut')) { st.cut = !st.cut; st.testedCut = true; }
    render();
  });
  render();
};

/* 3. Isometric Network Protocol & Packet Router Bench (TCP/IP / Ethernet / Wi-Fi / Token Ring) */
R['ch5-packet-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { p: si ? 'wifi' : 'tcp', seen: { tcp: true, eth: si, tok: si, wifi: si }, done: si };
  var map = {
    tcp: { ro: 'TCP/IP · Chia gói tin (Packets)', d: 0.9, note: 'TCP/IP cắt dữ liệu thành các gói nhỏ (packet), định tuyến độc lập qua Internet rồi ghép lại ở đích.' },
    eth: { ro: 'Ethernet · Cạnh tranh đường truyền', d: 0.78, note: 'Ethernet là chuẩn LAN có dây phổ biến nhất: máy chờ đường rảnh mới phát và xử lý nếu đụng độ.' },
    tok: { ro: 'Token Ring · Chuyển thẻ bài', d: 0.52, note: 'Token Ring luân chuyển 1 tín hiệu thẻ bài (token) quanh vòng; chỉ máy cầm thẻ mới được truyền dữ liệu.' },
    wifi: { ro: 'Wi-Fi / WiMAX / IrDA · Không dây', d: 0.85, note: 'Wi-Fi (802.11) phủ sóng không dây cục bộ, WiMAX phủ diện rộng, còn IrDA dùng tia hồng ngoại thẳng hướng.' }
  };
  function render() {
    var cur = map[st.p], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [150, 90, 48]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 40, -3, I.box(P, 2, 2, -6, 138, 78, 6, { tone: 'lo', halo: true, screws: true }));
    /* Source & Dest */
    add(20, 40, 12, I.box(P, 8, 24, 0, 24, 32, 20, { tone: 'blue', bevel: 1.5, topLabel: 'SRC', labelSize: 8 }));
    add(122, 40, 12, I.box(P, 110, 24, 0, 24, 32, 20, { tone: 'ok', bevel: 1.5, topLabel: 'DST', labelSize: 8 }));
    /* Center Protocol Mechanism */
    if (st.p === 'tcp') {
      [20, 40, 60].forEach(function (py, i) {
        add(71, py, 10, I.box(P, 60, py - 7, 4, 22, 14, 10, { tone: 'ok', topLabel: 'PKT ' + (i + 1), labelSize: 7.2 }));
        add(46, py, 8, I.wire(P, [[32, 40, 10], [60, py, 9]], { tone: 'blue', flow: true }));
        add(96, py, 8, I.wire(P, [[82, py, 9], [110, 40, 10]], { tone: 'ok', flow: true }));
      });
    } else if (st.p === 'wifi') {
      add(71, 40, 14, I.cyl(P, 71, 40, 0, 14, 18, { tone: 'ok', rings: 3, topLabel: '802.11', labelSize: 7.2 }));
      add(50, 40, 14, I.wire(P, [[32, 40, 12], [57, 40, 14]], { tone: 'ok', dashed: true, flow: true }));
      add(94, 40, 14, I.wire(P, [[85, 40, 14], [110, 40, 12]], { tone: 'ok', dashed: true, flow: true }));
    } else {
      add(71, 40, 14, I.box(P, 54, 24, 0, 34, 32, 18, { tone: 'hi', bevel: 1.8, screws: true }));
      add(71, 40, 22, I.dial(P, 71, 40, 18.6, 11, cur.d, { tone: 'ok', ticks: 10, label: st.p === 'eth' ? 'ETH' : 'TOKEN' }));
      add(44, 40, 10, I.wire(P, [[32, 40, 10], [54, 40, 10]], { tone: 'blue', flow: true }));
      add(98, 40, 10, I.wire(P, [[88, 40, 10], [110, 40, 10]], { tone: 'ok', flow: true }));
    }
    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 16', title: 'Bộ định tuyến & Giao thức mạng', hint: 'Đổi chuẩn giao thức để xem cách đóng gói dữ liệu',
      readout: cur.ro, svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' + grp('Chọn chuẩn giao thức', 'Giao thức mạng', pills([['tcp', 'TCP/IP', 'is-good'], ['eth', 'Ethernet'], ['tok', 'Token Ring'], ['wifi', 'Wi-Fi / IrDA']], 'p', st.p)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + (cnt >= 3 ? 'is-ok' : 'is-info') + '" aria-live="polite">' + cur.note + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 3, cnt + '/3', 'Thử ít nhất 3 chuẩn giao thức truyền tin.') + '</div>'
    });
    done(st, cnt >= 3, ctx);
  }
  bind(container, '[data-p]', function (el) { st.p = el.getAttribute('data-p'); st.seen[st.p] = true; render(); });
  render();
};
})();
