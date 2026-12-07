/* Hai kiểu cảnh dùng lại được. Mỗi hàm nhận MỘT trạng thái (số liệu và kết quả của người học) và trả một phần tử DOM.
 * Luật: không vẽ gì không tính từ trạng thái đó. Hình là hậu quả của con số, không phải trang trí.
 * Vẽ khối isometric bằng window.QuanMayIso (iso.js của Quán Mây). */
'use strict';
(() => {
const ISO = window.QuanMayIso;
const so = (n) => (Math.round(n * 100) / 100).toLocaleString('vi-VN');
const khoi = (html, cls) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
const coChuGiai = (el, chu) => { const p = document.createElement('p'); p.className = 'chu-giai'; p.textContent = chu; el.append(p); return el; };

/* Khung nhìn vừa khít một căn phòng W×D, tường cao H, chừa lề cho nhãn nổi. */
function khung(k, W, D, H) {
  const diem = [[0, 0, 0], [W, 0, 0], [0, D, 0], [W, D, 0], [0, 0, H], [W, 0, H], [0, D, H]].map((p) => k.P(...p));
  const xs = diem.map((p) => p[0]), ys = diem.map((p) => p[1]);
  const x0 = Math.min(...xs) - 40, y0 = Math.min(...ys) - 30;
  return `${x0} ${y0} ${Math.max(...xs) - x0 + 40} ${Math.max(...ys) - y0 + 30}`;
}

/* ---------- ML: bảng dự báo (điểm, đường, phần dư) và hậu quả ở quầy ---------- */
function bieuDo(s) {
  /* Điện thoại: khung vẽ hẹp hơn, để chữ trong đồ thị không bị thu còn 7–8px. */
  const hep = window.matchMedia('(max-width: 620px)').matches;
  const W = hep ? 370 : 520, H = hep ? 250 : 260, L = 44, R = 14, T = 14, B = 36;
  const yh = (x, wb) => wb[0] * x + wb[1];
  const duong = [...(s.vet || []), [s.w, s.b], ...(s.cu ? [s.cu] : [])];
  const xmin = Math.min(...s.x, 0) - 1, xmax = Math.max(...s.x, 0) + 1;
  const ys = [...s.y, 0, ...duong.flatMap((d) => s.x.map((x) => yh(x, d)))];
  /* `mien` do bước đưa vào để trục đứng yên khi đường đổi; không có thì tự co theo số liệu. */
  const [ymin, ymax] = s.mien || [Math.floor(Math.min(...ys)) - 1, Math.ceil(Math.max(...ys)) + 1];
  const X = (x) => L + ((x - xmin) / (xmax - xmin)) * (W - L - R);
  const Y = (y) => T + ((ymax - y) / (ymax - ymin)) * (H - T - B);
  const buoc = (a, b) => Math.max(1, Math.ceil((b - a) / 8));
  let o = '';
  for (let x = Math.ceil(xmin); x <= xmax; x += buoc(xmin, xmax)) o += `<line class="bd-luoi" x1="${X(x)}" y1="${T}" x2="${X(x)}" y2="${H - B}"/><text class="bd-so" x="${X(x)}" y="${H - B + 14}" text-anchor="middle">${so(x)}</text>`;
  for (let y = Math.ceil(ymin); y <= ymax; y += buoc(ymin, ymax)) o += `<line class="bd-luoi${y === 0 ? ' goc' : ''}" x1="${L}" y1="${Y(y)}" x2="${W - R}" y2="${Y(y)}"/><text class="bd-so" x="${L - 6}" y="${Y(y) + 4}" text-anchor="end">${so(y)}</text>`;
  const ve = (d, cls) => `<line class="${cls}" x1="${X(xmin)}" y1="${Y(yh(xmin, d))}" x2="${X(xmax)}" y2="${Y(yh(xmax, d))}"/>`;
  o += `<g class="bd-kep">`;
  (s.vet || []).forEach((d) => { o += ve(d, 'bd-vet'); });
  if (s.cu) o += ve(s.cu, 'bd-cu');
  o += ve([s.w, s.b], 'bd-duong');
  o += '</g>';
  s.x.forEach((x, i) => {
    if (s.du[i]) {
      const r = yh(x, [s.w, s.b]) - s.y[i];
      o += `<line class="bd-du${Math.abs(r) < 0.05 ? ' vua' : ''}" x1="${X(x)}" y1="${Y(s.y[i])}" x2="${X(x)}" y2="${Y(yh(x, [s.w, s.b]))}"/>`;
      const tren = Y(s.y[i]), duoi = Y(yh(x, [s.w, s.b]));
      /* Đoạn quá ngắn thì nhãn nằm dưới, không đè lên chấm dữ liệu. */
      o += `<text class="bd-nhan" x="${X(x) + 7}" y="${Math.abs(tren - duoi) < 28 ? Math.max(tren, duoi) + 17 : (tren + duoi) / 2 + 4}">r = ${so(r)}</text>`;
    }
    o += `<circle class="bd-diem" cx="${X(x)}" cy="${Y(s.y[i])}" r="7"/><text class="bd-nhan" x="${X(x) - 10}" y="${Y(s.y[i]) - 10}" text-anchor="end">ngày ${i + 1}</text>`;
  });
  o += `<text class="bd-truc" x="${(L + W - R) / 2}" y="${H - 4}" text-anchor="middle">x: nóng hơn ngày thường</text>`;
  const mo = `Đường dự báo y = ${so(s.w)}·x + ${so(s.b)}; ` + s.x.map((x, i) => `ngày ${i + 1} thật ${so(s.y[i])}`).join(', ');
  return `<svg class="bieu-do" viewBox="0 0 ${W} ${H}" role="img" aria-label="${mo}"><defs><clipPath id="kep"><rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}"/></clipPath></defs>${o.replace('<g class="bd-kep">', '<g class="bd-kep" clip-path="url(#kep)">')}</svg>`;
}

function quayDuBao(s) {
  const k = ISO.kit(44), p = k.parts, n = s.x.length, W = n * 3 + 0.4, D = 4;
  let o = k.room(W, D);
  let nhan = '';
  const chu = [];
  s.x.forEach((x, i) => {
    const goc = 0.4 + i * 3;
    const r = s.w * x + s.b - s.y[i];
    o += p.counter(goc, 1.0, 2.2);
    if (!s.du[i]) { nhan += k.pill(goc + 1.1, 1.5, i % 2 ? 2.5 : 1.8, `Ngày ${i + 1}: chưa tính`, 'plain'); chu.push(`ngày ${i + 1} chưa tính`); return; }
    const sl = Math.abs(r) < 0.05 ? 0 : Math.min(6, Math.max(1, Math.round(Math.abs(r))));
    if (r > 0) for (let j = 0; j < sl; j++) o += p.cup(goc + 0.3 + (j % 3) * 0.65, 1.28 + Math.floor(j / 3) * 0.38, 1.08, 'coral');
    if (r < 0) for (let j = 0; j < sl; j++) o += k.pawn(goc + 0.35 + (j % 3) * 0.7, 2.55 + Math.floor(j / 3) * 0.75, 0, ['blue', 'violet', 'green'][j % 3], j * 0.2, { mood: sl > 1 ? 'cross' : '' });
    const loi = sl === 0 ? 'vừa đủ ✓' : `${r > 0 ? 'thừa' : 'thiếu'} ${so(Math.abs(r))}`;
    chu.push(`ngày ${i + 1} ${loi}`);
    nhan += k.pill(goc + 1.1, 1.5, i % 2 ? 2.5 : 1.8, `Ngày ${i + 1}: ${loi}`, sl === 0 ? 'good' : r > 0 ? 'warm' : 'bad');
  });
  return { svg: ISO.wrap(khung(k, W, D, 3), o + nhan, `Quầy của Linh: ${chu.join(', ')} (đơn vị chục ly)`), chu };
}

function bangDuBao(s) {
  const d = khoi(bieuDo(s), 'canh-bang');
  const q = quayDuBao(s);
  d.append(coChuGiai(khoi(q.svg, 'canh-quay'), q.chu.map((t) => t.charAt(0).toUpperCase() + t.slice(1)).join(' · ') + ' (chục ly)'));
  const c = document.createElement('p');
  c.className = 'ghi';
  c.textContent = 'Ly cam trên quầy là pha thừa, người đứng chờ là pha thiếu (mỗi hình khoảng một chục ly).';
  d.append(c);
  return d;
}

/* ---------- Python: đơn trên quầy và hũ quỹ tích điểm ---------- */
function quayTichDiem(s) {
  const k = ISO.kit(52), p = k.parts, n = s.don.length, W = Math.max(5, n * 1.15 + 2.4), D = 3.6;
  let o = k.room(W, D);
  o += p.counter(0.4, 1.2, n * 1.15 + 1.6);
  let nhan = '';
  const chu = [];
  s.don.forEach((v, i) => {
    const goc = 0.7 + i * 1.15, tinh = s.tinh[i];
    for (let j = 0; j < Math.min(6, v); j++) o += p.cup(goc + (j % 2) * 0.34, 1.42 + Math.floor(j / 2) * 0.24, 1.08, tinh === true ? 'coral' : tinh === false ? 'steel' : 'cream');
    const ten = tinh === true ? '✓' : tinh === false ? '✕' : '';
    nhan += k.pill(goc + 0.2, 1.7, i % 2 ? 3.35 : 1.8, `Đơn ${i + 1}: ${v} ly ${ten}`.trim(), tinh === true ? 'good' : tinh === false ? 'bad' : 'plain');
    chu.push(`đơn ${i + 1} có ${v} ly${tinh === true ? ', được tính' : tinh === false ? ', bị loại' : ''}`);
  });
  const hx = n * 1.15 + 1.35;
  o += k.cyl(hx, 1.65, 1.08, 0.42, 0.7, 'yellow');
  nhan += k.pill(hx + 0.2, 2.7, 1.5, s.hu == null ? 'Quỹ: ?' : `Quỹ: ${s.hu}`, s.hu == null ? 'plain' : s.huSai ? 'bad' : 'good');
  chu.push(s.hu == null ? 'quỹ chưa tính' : `quỹ ${s.hu}`);
  if (!n) nhan += k.pill(1.6, 1.7, 1.8, 'Hôm nay không có đơn', 'plain');
  const el = khoi(ISO.wrap(khung(k, W, D, 4), o + nhan, `Quầy của Linh: ${chu.join('; ')}`), 'canh-quay rong');
  return coChuGiai(el, chu.map((t) => t.charAt(0).toUpperCase() + t.slice(1)).join(' · '));
}

window.CANH = { 'bang-du-bao': bangDuBao, 'quay-tich-diem': quayTichDiem };
})();
