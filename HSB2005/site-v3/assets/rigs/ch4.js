/* Tổng quan CNTT (HSB2005) v3 — Chương 4: Rigs isometric (Khóa bản quyền, Tháp ứng dụng, Truyền thông) */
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

/* 1. Hero Isometric Pin-Tumbler Software License Lock (Freeware / Shareware / Open-source / Proprietary) */
R['ch4-license-lock'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { k: si ? 'oss' : 'free', seen: { free: true, share: si, oss: si, prop: si }, done: si };
  /* 3 pins: [Free to use, Can edit source, No trial expiry] */
  var keys = {
    free: { nm: 'Freeware', pins: [1, 0, 1], ro: 'Miễn phí · Mã đóng · Không giới hạn ngày', note: 'Freeware cho dùng miễn phí không hết hạn nhưng vẫn giữ bản quyền và không mở mã nguồn.' },
    share: { nm: 'Shareware', pins: [1, 0, 0], ro: 'Dùng thử có thời hạn · Hết hạn phải mua', note: 'Shareware cho cài dùng thử miễn phí một thời gian ngắn, sau đó cần trả phí bản quyền.' },
    oss: { nm: 'Open-source', pins: [1, 1, 1], ro: 'Mở mã nguồn · Tự do sửa và chia sẻ', note: 'Phần mềm mã nguồn mở công khai mã lệnh để cộng đồng xem, chỉnh sửa và phân phối lại.' },
    prop: { nm: 'Đóng gói / Tùy chỉnh', pins: [0, 0, 1], ro: 'Trả phí bản quyền · Mã đóng · Dùng lâu dài', note: 'Packaged software bán đại trà, còn Custom software đặt viết riêng cho nhu cầu đặc thù của doanh nghiệp.' }
  };

  function render() {
    var cur = keys[st.k], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-10, -8, 0], [150, 92, 58]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(70, 42, -3, I.box(P, 2, 2, -6, 138, 80, 6, { tone: 'lo', halo: true, screws: true }));
    /* Heavy Isometric Lock Cylinder Housing */
    add(82, 42, 18, I.box(P, 48, 22, 0, 74, 42, 34, { tone: 'mid', bevel: 2.2, groove: 16, screws: true }));
    /* Shear Line groove across pins */
    add(84, 65, 22, I.line(P, [48, 64, 22], [122, 64, 22], { tone: 'blue', dashed: true }));
    /* 3 Pin-Tumbler Columns rising out of lock housing */
    var pLbls = ['0Đ', 'MÃ MỞ', 'DÀI HẠN'];
    [60, 84, 108].forEach(function (px, idx) {
      var up = cur.pins[idx] === 1;
      add(px, 42, 36, I.cyl(P, px, 42, up ? 28 : 20, 7.5, 20, { tone: up ? 'ok' : 'err', rings: 1, knurl: 8, topLabel: pLbls[idx], labelSize: 6.6 }));
    });
    /* Physical Key inserted on left */
    add(26, 42, 14, I.box(P, 10, 32, 8, 38, 20, 10, { tone: 'lit', bevel: 1.5, topLabel: cur.nm.split(' ')[0].toUpperCase(), labelSize: 7.4 }));
    add(46, 42, 12, I.wire(P, [[44, 42, 13], [50, 42, 13]], { tone: 'ok' }));
    add(70, 78, 1, I.ticks(P, 14, 76, 0.5, 110, 18, { axis: 'x', size: 2, every: 6, tone: 'mid' }));

    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 11', title: 'Ổ khóa chốt bi Bản quyền phần mềm', hint: 'Đổi chìa khóa để xem 3 chốt quyền mở hay khóa',
      readout: cur.ro, svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' + grp('Thử từng chìa giấy phép', 'Loại bản quyền', pills([['free', 'Freeware'], ['share', 'Shareware'], ['oss', 'Open-source', 'is-good'], ['prop', 'Trả phí / Tùy chỉnh']], 'k', st.k)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + (cnt >= 3 ? 'is-ok' : 'is-info') + '" aria-live="polite">' + cur.note + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 3, cnt + '/3', 'Thử ít nhất 3 loại chìa bản quyền để phân biệt chốt quyền.') + '</div>'
    });
    done(st, cnt >= 3, ctx);
  }
  bind(container, '[data-k]', function (el) { st.k = el.getAttribute('data-k'); st.seen[st.k] = true; render(); });
  render();
};

/* 2. Isometric Software Suite & Graphics Tower (Business Suite / Accounting-PM / CAD / DTP-Media) */
R['ch4-suite-stack'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { l: si ? 'cad' : 'suite', seen: { suite: true, biz: si, cad: si, dtp: si }, done: si };
  var layers = {
    suite: { nm: 'Software Suite', ro: 'Chung giao diện · Tiết kiệm chi phí', note: 'Bộ phần mềm văn phòng gộp soạn thảo, bảng tính, trình chiếu với giao diện nhất quán và dễ trao đổi tệp.' },
    biz: { nm: 'Kế toán & Quản lý dự án', ro: 'Dòng tiền · Lịch trình · Ngân sách', note: 'Phần mềm kế toán theo dõi thu chi, còn quản lý dự án lập kế hoạch tiến độ, nhân lực và chi phí.' },
    cad: { nm: 'CAD (Thiết kế kỹ thuật)', ro: 'Bản vẽ 2D/3D kỹ thuật chính xác', note: 'CAD hỗ trợ kỹ sư và kiến trúc sư dựng bản vẽ cơ khí, xây dựng và sản phẩm 3D chính xác.' },
    dtp: { nm: 'DTP & Đa phương tiện', ro: 'Dàn trang in ấn · Ảnh · Video', note: 'DTP chuyên dàn trang sách báo chuyên nghiệp; phần mềm đa phương tiện biên tập âm thanh, ảnh và video.' }
  };
  function render() {
    var cur = layers[st.l], P = I.proj({ azimuth: 42, elevation: 28 }).fit([[-10, -8, 0], [148, 92, 66]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(68, 42, -3, I.box(P, 2, 2, -6, 134, 80, 6, { tone: 'lo', halo: true, screws: true }));
    /* 4 Stacked Interlocking Application Slabs (active slab slides right slightly + glows green) */
    var stack = [
      { id: 'suite', z: 2, lbl: 'OFFICE SUITE' },
      { id: 'biz', z: 16, lbl: 'ACCOUNT / PM' },
      { id: 'cad', z: 30, lbl: 'CAD 3D' },
      { id: 'dtp', z: 44, lbl: 'DTP · MEDIA' }
    ];
    stack.forEach(function (s) {
      var act = st.l === s.id, shift = act ? 14 : 0;
      add(56 + shift, 42, s.z + 6, I.box(P, 18 + shift, 18, s.z, 76, 48, 11, { tone: act ? 'ok' : 'hi', bevel: 2, screws: act, topLabel: s.lbl, labelSize: 8.2, data: { l: s.id }, cursor: true }));
    });
    add(122, 42, 12, I.dial(P, 122, 42, 1, 13, st.l === 'suite' ? 0.25 : (st.l === 'biz' ? 0.5 : (st.l === 'cad' ? 0.78 : 0.95)), { tone: 'ok', ticks: 8, label: 'APP' }));
    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 12', title: 'Tháp ứng dụng Doanh nghiệp & Đồ họa', hint: 'Chạm từng tầng phần mềm để tách lớp xem chi tiết',
      readout: cur.ro, svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' + grp('Chọn nhóm ứng dụng', 'Nhóm phần mềm', pills([['suite', 'Bộ văn phòng'], ['biz', 'Kế toán / PM'], ['cad', 'CAD 3D'], ['dtp', 'DTP / Đồ họa']], 'l', st.l)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + (cnt >= 3 ? 'is-ok' : 'is-info') + '" aria-live="polite">' + cur.note + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 3, cnt + '/3', 'Mở xem ít nhất 3 tầng ứng dụng trên tháp.') + '</div>'
    });
    done(st, cnt >= 3, ctx);
  }
  bind(container, '[data-l]', function (el) { st.l = el.getAttribute('data-l'); st.seen[st.l] = true; render(); });
  render();
};

/* 3. Isometric Learning & Communications Hub (WBT / VoIP / FTP / RSS-Blog) */
R['ch4-comm-rig'] = function (container, ctx) {
  var I = (ctx && ctx.ISO) || window.ISO; if (!container || !I) return;
  var si = !!(ctx && ctx.solved);
  var st = { t: si ? 'voip' : 'wbt', seen: { wbt: true, voip: si, ftp: si, rss: si }, done: si };
  var map = {
    wbt: { ro: 'WBT · Học qua trình duyệt', note: 'Đào tạo dựa trên Web (WBT) cho phép học từ xa mọi lúc qua trình duyệt mà không cần tới lớp.' },
    voip: { ro: 'VoIP · Thoại qua Internet', note: 'VoIP truyền giọng nói qua kết nối Internet băng thông rộng thay vì đường dây điện thoại truyền thống.' },
    ftp: { ro: 'FTP · Tải lên / tải xuống tệp', note: 'FTP (File Transfer Protocol) chuyên dùng tải lên và tải xuống các tệp dung lượng lớn với máy chủ.' },
    rss: { ro: 'Blog & RSS · Cập nhật tự động', note: 'Blog là nhật ký trực tuyến công khai, còn RSS tự động gom tiêu đề tin mới từ nhiều trang về một chỗ.' }
  };
  function render() {
    var cur = map[st.t], P = I.proj({ azimuth: 42, elevation: 30 }).fit([[-8, -8, 0], [148, 92, 46]], 360, 212, 16);
    var items = []; function add(x, y, z, s) { items.push({ d: P.depth(x, y, z), svg: s }); }
    add(68, 42, -3, I.box(P, 2, 2, -6, 134, 80, 6, { tone: 'lo', halo: true, screws: true }));
    /* Central Web Gateway */
    add(68, 42, 14, I.box(P, 54, 28, 0, 28, 28, 22, { tone: 'blue', bevel: 2, screws: true, topLabel: 'WEB' }));
    var nodes = [
      { id: 'wbt', x: 12, y: 12, lbl: 'WBT' },
      { id: 'voip', x: 100, y: 12, lbl: 'VoIP' },
      { id: 'ftp', x: 12, y: 54, lbl: 'FTP' },
      { id: 'rss', x: 100, y: 54, lbl: 'RSS' }
    ];
    nodes.forEach(function (n) {
      var act = st.t === n.id;
      add(n.x + 12, n.y + 10, 10, I.box(P, n.x, n.y, 0, 24, 20, act ? 18 : 12, { tone: act ? 'ok' : 'hi', bevel: 1.5, topLabel: n.lbl, labelSize: 8.2, data: { t: n.id }, cursor: true }));
      add((n.x + 12 + 68) / 2, (n.y + 10 + 42) / 2, 10, I.wire(P, [[n.x + 12, n.y + 10, 10], [68, 42, 12]], { tone: act ? 'ok' : 'lo', flow: act, dashed: !act }));
    });
    var cnt = Object.keys(st.seen).filter(function (k) { return st.seen[k]; }).length;
    container.innerHTML = I.plate({
      fig: 'Fig 13', title: 'Trạm Học tập & Truyền thông Web', hint: 'Chạm từng dịch vụ để kích hoạt tuyến kết nối',
      readout: cur.ro, svg: I.sortPaint(items),
      controlsHtml: '<div class="im-controls">' + grp('Chọn công cụ trực tuyến', 'Công cụ truyền thông', pills([['wbt', 'WBT'], ['voip', 'VoIP'], ['ftp', 'FTP'], ['rss', 'Blog / RSS']], 't', st.t)) + '</div>',
      feedbackHtml: '<div class="im-feedback ' + (cnt >= 3 ? 'is-ok' : 'is-info') + '" aria-live="polite">' + cur.note + '</div>',
      checklistHtml: '<div class="im-checklist">' + step(cnt >= 3, cnt + '/3', 'Thử ít nhất 3 công cụ học tập và truyền thông.') + '</div>'
    });
    done(st, cnt >= 3, ctx);
  }
  bind(container, '[data-t]', function (el) { st.t = el.getAttribute('data-t'); st.seen[st.t] = true; render(); });
  render();
};
})();
