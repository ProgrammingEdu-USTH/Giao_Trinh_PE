/* Bộ máy "ca làm ở Quán Mây": đọc kịch bản khai báo của một bài (bai-*.json, đã được dung.py tính sẵn đáp án)
 * và chạy từng bước. Thêm một bài = thêm một tệp JSON; chỉ thêm kiểu cảnh mới mới phải viết mã.
 * Python của người học chạy trong worker (Pyodide từ jsDelivr), quá 8 giây thì dừng. */
'use strict';
(() => {
const BAI = window.__BAI__;
const THU_TU = Object.keys(BAI);
const KHOA = 'qm-bai-hoc.v0';
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v314.0.7/full/pyodide.mjs';
const bar = document.getElementById('bar');
const view = document.getElementById('view');

let S = { bai: THU_TU[0], ca: {}, so: [] };
try { Object.assign(S, JSON.parse(localStorage.getItem(KHOA) || '{}')); } catch (_) { /* cửa sổ riêng tư */ }
if (!BAI[S.bai]) S.bai = THU_TU[0];
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(S)); } catch (_) { /* bỏ qua */ } };
const ca = () => (S.ca[S.bai] = S.ca[S.bai] || { i: 0, mo: 0, d: {} });

/* ---------- trợ giúp ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dam = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(3)) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c));
  return el;
}
const nut = (nhan, f, cls = '', them = {}) => h('button', { type: 'button', class: ('btn ' + cls).trim(), onclick: f, ...them }, nhan);
const so = (n) => (Math.round(n * 10000) / 10000).toLocaleString('vi-VN', { maximumFractionDigits: 4 });
/* Nhận cả "1,25" lẫn "1.25". Chuỗi lạ cho NaN, không đoán hộ. */
const doc = (s) => { const t = String(s).trim().replace(/−/g, '-').replace(',', '.'); return /^-?(\d+(\.\d*)?|\.\d+)$/.test(t) ? Number(t) : NaN; };
const gan = (a, b, eps = 1e-9) => Number.isFinite(a) && Math.abs(a - b) <= eps;
/* In kết quả của mã người học: bỏ đuôi dấu phẩy động (0.7000000000000001) cho dễ so. */
const gonJSON = (v) => JSON.stringify(v, (_, x) => (typeof x === 'number' ? Math.round(x * 1e6) / 1e6 : x));

function mat(tam) {
  const mieng = { vui: '<path d="M25 39q7 7 14 0"/>', lo: '<path d="M26 43q6-6 12 0"/>', nghi: '<path d="M27 42h10"/>' }[tam] || '';
  return `<svg class="ava ava-linh" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" class="ava-bg"/><path d="M12 61c2-11 10-14 20-14s18 3 20 14a31 31 0 0 1-40 0Z" class="ava-shirt"/><circle cx="32" cy="31" r="18" fill="#F1C7A1"/><circle cx="32" cy="10" r="7" fill="#2B1D18"/><path d="M13 35C10 15 23 11 32 11s22 5 19 24c-3-10-9-12-15-17-6 7-15 9-23 17Z" fill="#2B1D18"/><circle cx="25" cy="31" r="2.3" fill="#23170F"/><circle cx="39" cy="31" r="2.3" fill="#23170F"/><g fill="none" stroke="#5A3522" stroke-width="2.2" stroke-linecap="round">${mieng}</g></svg>`;
}
const loiThoai = (chu, tam = 'nghi') => h('div', { class: 'bubble who-linh' }, h('span', { class: 'face', html: mat(tam) }),
  h('div', { class: 'say' }, h('b', { class: 'name' }, 'Linh'), h('p', { html: dam(chu) })));

function bang(cot, hang) {
  return h('div', { class: 'cuon', role: 'region', tabindex: '0', 'aria-label': 'Bảng số liệu' }, h('table', { class: 'kq' },
    h('thead', null, h('tr', null, cot.map((c) => h('th', { html: dam(c) })))),
    h('tbody', null, hang.map((r) => h('tr', null, r.map((v) => h('td', null, v)))))));
}

/* ---------- Python ---------- */
let tho = null, dem = 0;
const cho = new Map();
function taoTho() {
  const ma = `import { loadPyodide } from '${PYODIDE}';
let py = null;
const san = loadPyodide().then((p) => { py = p; });
self.onmessage = async (e) => {
  const { id, goi, harness, vao } = e.data;
  try {
    await san;
    if (goi.length) await py.loadPackage(goi);
    self.postMessage({ id, batDau: true });
    py.globals.set('VAO', JSON.stringify(vao));
    self.postMessage({ id, ok: true, ra: JSON.parse(py.runPython(harness)) });
  } catch (err) { self.postMessage({ id, ok: false, loi: String((err && err.message) || err) }); }
};`;
  /* URL `data:` chứ không phải `blob:`: mở trang thẳng từ tệp (file://) thì Chromium không nạp được worker module
   * từ blob. Khi đưa lên nền tảng thì dùng worker Python sẵn có ở đó (chính sách CSP của nó không cho `data:`). */
  tho = new Worker('data:text/javascript;charset=utf-8,' + encodeURIComponent(ma), { type: 'module' });
  tho.onmessage = (e) => {
    const m = e.data, c = cho.get(m.id);
    if (!c) return;
    if (m.batDau) { clearTimeout(c.hen); c.hen = setTimeout(() => dung(m.id, 'Mã chạy quá 8 giây nên bị dừng (vòng lặp không dừng?).'), 8000); return; }
    cho.delete(m.id); clearTimeout(c.hen); m.ok ? c.ok(m.ra) : c.no(new Error(m.loi));
  };
  tho.onerror = () => { for (const id of [...cho.keys()]) dung(id, 'Không nạp được Python. Kiểm tra mạng rồi chạy lại.'); };
}
function dung(id, loi) {
  const c = cho.get(id);
  if (!c) return;
  cho.delete(id); clearTimeout(c.hen);
  if (tho) { tho.terminate(); tho = null; }
  c.no(new Error(loi));
}
function chayPython(goi, harness, vao) {
  if (!tho) taoTho();
  const id = ++dem;
  return new Promise((ok, no) => {
    cho.set(id, { ok, no, hen: setTimeout(() => dung(id, 'Nạp Python quá 90 giây. Kiểm tra mạng rồi chạy lại.'), 90000) });
    tho.postMessage({ id, goi, harness, vao });
  });
}

const HARNESS_HAM = `
import json
import numpy as np
V = json.loads(VAO)
env = {"np": np}
ra = {"loi": None, "ca": [], "vet": None}
try:
    exec(V["ma"], env)
except Exception as e:
    ra["loi"] = f"{type(e).__name__}: {e}"
def thuong(v):
    return np.asarray(v, dtype=float).tolist()
if ra["loi"] is None:
    for c in V["ca"]:
        kq = {"dat": False, "ra": None, "loi": None}
        try:
            v = eval(c["goi"], env)
            if "loi" in c:
                kq["ra"] = "không báo lỗi"
            else:
                a, b = np.asarray(v, dtype=float), np.asarray(c["can"], dtype=float)
                kq["ra"] = thuong(v)
                kq["dat"] = bool(a.shape == b.shape and np.allclose(a, b, rtol=1e-7, atol=1e-9))
        except Exception as e:
            kq["dat"] = c.get("loi") == type(e).__name__
            kq["loi"] = f"{type(e).__name__}: {e}"
        ra["ca"].append(kq)
    d = V["duong"]
    x, y = d["x"], d["y"]
    w, b, vet = 0.0, 0.0, []
    try:
        for _ in range(d["buoc"]):
            w, b = env["gd_step"](x, y, w, b, d["lr"])
            w, b = float(w), float(b)
            if not (np.isfinite(w) and np.isfinite(b) and abs(w) < 1e6 and abs(b) < 1e6):
                break
            vet.append([w, b])
    except Exception:
        pass
    ra["vet"] = vet
json.dumps(ra)
`;
const HARNESS_SCRIPT = `
import json
V = json.loads(VAO)
ra = {"loi": None, "ca": [], "homNay": None}
def chay(vao):
    env = {V["bien"]: list(vao)}
    exec(V["ma"], env)
    return env.get(V["ketQua"])
def sach(v):
    return v if isinstance(v, (int, float, str, bool, list, type(None))) else repr(v)
for c in V["ca"]:
    try:
        v = chay(c["vao"])
        ra["ca"].append({"dat": v == c["can"], "ra": sach(v), "loi": None})
    except Exception as e:
        ra["ca"].append({"dat": False, "ra": None, "loi": f"{type(e).__name__}: {e}"})
try:
    ra["homNay"] = sach(chay(V["homNay"]))
except Exception:
    pass
json.dumps(ra)
`;

/* ---------- cảnh theo trạng thái ---------- */
function canhGoc(bai, mo) {
  const bo = bai.bo[mo.bo];
  if (bai.canh === 'bang-du-bao') {
    const [x, y, w, b] = bo;
    return { x, y, w, b, du: x.map(() => !!mo.du) };
  }
  const [don, nguong] = bo;
  const tinh = don.map((v) => (mo.tinh ? v >= nguong : null));
  return { don, nguong, tinh, hu: mo.tinh ? don.filter((v) => v >= nguong).reduce((a, v) => a + v, 0) : null };
}
const veCanh = (bai, s) => window.CANH[bai.canh](s);
/* Miền trục đứng chứa dữ liệu và mọi đường sẽ xuất hiện trong bước, để trục không nhảy khi đường đổi. */
function mienCho(x, y, cacDuong) {
  const ys = [0, ...y, ...cacDuong.flatMap(([w, b]) => x.map((v) => w * v + b))];
  return [Math.floor(Math.min(...ys)) - 1, Math.ceil(Math.max(...ys)) + 1];
}

/* ---------- khung màn ---------- */
function veThanh() {
  bar.replaceChildren(
    h('span', { class: 'brand', html: '<svg viewBox="0 0 40 32" aria-hidden="true"><path d="M9 16a7 7 0 0 1 3-13 9 9 0 0 1 16 0 7 7 0 0 1 3 13Z" class="c1"/><path d="M12 18h16l-2 10a4 4 0 0 1-4 3h-4a4 4 0 0 1-4-3Z" class="c2"/></svg><span>Quán Mây</span>' }),
    h('nav', { class: 'chon-bai', 'aria-label': 'Chọn bài' }, THU_TU.map((m) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(m === S.bai), 'aria-label': `${m}: ${BAI[m].ten}`, onclick: () => { S.bai = m; luu(); ve(); } }, m, h('span', { class: 'dai' }, ` · ${BAI[m].ten}`)))),
    h('button', { type: 'button', class: 'chip so-nut', onclick: moSo }, `Sổ quán (${S.so.length})`));
}
function moSo() {
  const cu = document.getElementById('so');
  if (cu) { cu.remove(); return; }
  const hop = h('section', { id: 'so', class: 'so-quan-hop', role: 'dialog', 'aria-label': 'Sổ quán' },
    h('h2', null, 'Sổ quán'),
    S.so.length ? h('ol', null, S.so.map((d) => h('li', { html: dam(d.chu) }))) : h('p', { class: 'ghi' }, 'Chưa có dòng nào. Mỗi bước làm xong ghi một dòng, chung cho mọi bài.'),
    h('div', { class: 'acts' }, nut('Đóng', () => hop.remove()), nut('Xoá tiến độ bản thử', () => { S = { bai: S.bai, ca: {}, so: [] }; luu(); hop.remove(); ve(); }, 'ghost')));
  view.prepend(hop);
}

function ve() {
  veThanh();
  const bai = BAI[S.bai], st = ca();
  st.i = Math.min(st.i, bai.buoc.length - 1);
  const b = bai.buoc[st.i];
  const o = { noi: h('div', { class: 'o-noi' }), viec: h('div', { class: 'o-viec' }), canh: h('div', { class: 'o-canh stage' }), nut: h('div', { class: 'o-nut acts' }) };
  const d = (st.d[st.i] = st.d[st.i] || {});
  const c = {
    bai, b, d, o,
    noi: (chu, tam) => o.noi.replaceChildren(loiThoai(chu, tam)),
    canh: (s) => { o.canh.hidden = false; o.canh.replaceChildren(veCanh(bai, s)); },
    khongCanh: (chu) => { o.canh.hidden = false; o.canh.replaceChildren(h('p', { class: 'trong' }, chu)); },
    nut: (...n) => o.nut.replaceChildren(...n.filter(Boolean)),
    /* Đánh dấu bước xong, ghi sổ quán MỘT lần, mở bước kế. */
    xong: (ghi) => {
      if (!d.xong) { d.xong = true; S.so.push({ bai: S.bai, chu: `**${bai.ma} · ${b.ten}.** ${ghi}` }); }
      st.mo = Math.max(st.mo, Math.min(st.i + 1, bai.buoc.length - 1));
      luu(); veThanh(); veBuocNut();
    },
    tiep: () => (st.i < bai.buoc.length - 1 ? nut('Bước tiếp →', () => { st.i += 1; st.mo = Math.max(st.mo, st.i); luu(); ve(); }, 'primary') : null),
    luu,
  };
  const buocs = h('ol', { class: 'phases' });
  function veBuocNut() {
    buocs.replaceChildren(...bai.buoc.map((x, i) => h('li', { class: i === st.i ? 'on' : st.d[i] && st.d[i].xong ? 'past' : '' },
      h('button', { type: 'button', disabled: i > st.mo, 'aria-current': i === st.i ? 'step' : null, onclick: () => { st.i = i; luu(); ve(); } }, x.ten))));
  }
  veBuocNut();
  view.replaceChildren(
    h('div', { class: 'ep-head' }, h('div', null, h('span', { class: 'eyebrow' }, `Ca ${bai.ma}${b.phieu ? ' · phần ' + b.phieu + ' của phiếu' : ''} · bản thử`), h('h1', null, bai.ten)), buocs),
    h('div', { class: 'ca-luoi' }, o.canh, h('div', { class: 'ca-phai' }, o.noi, o.viec, o.nut)),
    h('p', { class: 'ghi nguon' }, bai.nguon));
  c.noi(b.loi, 'nghi');
  BUOC[b.loai](c);
  window.scrollTo(0, 0);
}

/* ---------- các loại bước ---------- */
const BUOC = {
  'giao-ca'(c) {
    c.o.viec.replaceChildren(bang(c.b.bang.cot, c.b.bang.hang), h('p', { class: 'ghi', html: dam(c.b.ghiChu) }));
    c.canh(canhGoc(c.bai, c.b.canh));
    c.nut(nut('Vào ca →', () => { c.xong('Đã xem số liệu của ca.'); const s = ca(); s.i += 1; s.mo = Math.max(s.mo, s.i); luu(); ve(); }, 'primary'));
  },

  doan(c) {
    const { b, d } = c;
    d.o = d.o || b.o.map(() => '');
    const giu = b.o.map((q, i) => h('input', { type: 'text', inputmode: 'text', autocomplete: 'off', value: d.o[i], disabled: d.lat, id: `d${i}` }));
    const chot = nut('Chốt rồi lật bài', () => { d.lat = true; luu(); ve(); }, 'primary', { disabled: d.o.some((v) => !String(v).trim()) });
    giu.forEach((x, i) => x.addEventListener('input', () => { d.o[i] = x.value; luu(); chot.disabled = d.o.some((v) => !String(v).trim()); }));
    c.o.viec.replaceChildren(...[b.ma ? h('pre', { class: 'code' }, b.ma) : null,
      ...b.o.map((q, i) => {
        const dung = d.lat && gan(doc(d.o[i]), q.dapAn);
        return h('label', { class: 'hoi' + (d.lat ? (dung ? ' dung' : ' sai') : ''), for: `d${i}` }, h('span', null, q.nhan), giu[i],
          d.lat ? h('small', null, dung ? '✓ Đúng' : `✗ Đáp án: ${so(q.dapAn)}`) : null);
      })].filter(Boolean));
    let mien = null;
    if (b.sauKhiLat.buocMoi) {
      const [x, y, w, bb] = c.bai.bo[b.sauKhiLat.bo];
      mien = mienCho(x, y, [[w, bb], c.bai.moi[b.sauKhiLat.bo]]);
    }
    if (!d.lat) { c.canh(Object.assign(canhGoc(c.bai, { bo: b.sauKhiLat.bo }), { mien })); c.nut(chot); return; }
    const sau = Object.assign(canhGoc(c.bai, b.sauKhiLat), { mien });
    if (b.sauKhiLat.buocMoi) {
      const [, , w, bb] = c.bai.bo[b.sauKhiLat.bo];
      Object.assign(sau, { cu: [w, bb], w: c.bai.moi[b.sauKhiLat.bo][0], b: c.bai.moi[b.sauKhiLat.bo][1] });
    }
    c.canh(sau);
    const dungN = b.o.filter((q, i) => gan(doc(d.o[i]), q.dapAn)).length;
    c.noi(b.giaiThich, dungN === b.o.length ? 'vui' : 'nghi');
    c.xong(`Đoán trước đúng ${dungN}/${b.o.length}.`);
    c.nut(c.tiep());
  },

  bang(c) {
    const { b, d } = c;
    d.o = d.o || {};
    const o = [];  // mọi ô nhập, theo thứ tự đọc
    const nhap = (khoa, q, nhan) => {
      const x = h('input', { type: 'text', autocomplete: 'off', value: d.o[khoa] || '', 'aria-label': nhan, class: 'o-bang' });
      o.push({ x, khoa, q });
      x.addEventListener('input', () => { d.o[khoa] = x.value; luu(); cham(); });
      return x;
    };
    const tbl = h('div', { class: 'cuon' }, h('table', { class: 'kq dien' },
      h('thead', null, h('tr', null, b.cot.map((t) => h('th', null, t)))),
      h('tbody', null, b.hang.map((r, i) => h('tr', null, r.map((v, j) => h('td', null, typeof v === 'string' ? v : nhap(`${i}:${j}`, v, `Hàng ${i + 1}, ${b.cot[j]}`))))))));
    const cuoi = (b.cuoi || []).map((q, i) => h('label', { class: 'hoi ngang' }, h('span', null, q.nhan), nhap(`c${i}`, q, q.nhan)));
    const con = h('p', { class: 'ghi', 'aria-live': 'polite' });
    c.o.viec.replaceChildren(tbl, ...cuoi, con);
    function cham() {
      o.forEach(({ x, q }) => {
        const v = x.value.trim();
        x.classList.toggle('dung', !!v && gan(doc(v), q.dapAn));
        x.classList.toggle('sai', !!v && !gan(doc(v), q.dapAn) && !Number.isNaN(doc(v)));
      });
      const dungO = (k) => { const m = o.find((y) => y.khoa === k); return !!m && gan(doc(m.x.value), m.q.dapAn); };
      if (c.bai.canh === 'bang-du-bao') {
        const [x, y, w, bb] = c.bai.bo[b.bo];
        const moi = c.bai.moi[b.bo];
        const s = { x, y, w, b: bb, du: x.map((_, i) => dungO(`${i}:3`)), mien: mienCho(x, y, [[w, bb], moi]) };
        if (o.filter((m) => m.khoa[0] === 'c').every((m) => dungO(m.khoa))) Object.assign(s, { cu: [w, bb], w: moi[0], b: moi[1] });
        c.canh(s);
      } else {
        const [don, nguong] = c.bai.bo[b.bo];
        const tinh = don.map((v, i) => (dungO(`${i}:2`) ? v >= nguong : null));
        const cuoiDung = [...don.keys()].reverse().find((i) => dungO(`${i}:2`));
        const dungLienTuc = don.every((_, i) => i > cuoiDung || dungO(`${i}:2`));
        c.canh({ don, nguong, tinh, hu: cuoiDung !== undefined && dungLienTuc ? b.hang[cuoiDung][2].dapAn : null });
      }
      const conLai = o.filter((m) => !dungO(m.khoa)).length;
      /* Số ô còn lại nằm trong phần việc, không nằm ở thanh nút dính đáy: trên điện thoại nó che ô đang gõ. */
      con.textContent = conLai ? `Còn ${conLai} ô chưa đúng.` : '';
      if (!conLai) { c.noi('Bạn vừa tự dựng cả một bước bằng tay. Giờ thì mình tin con số trên cảnh.', 'vui'); c.xong(`Điền đúng ${o.length}/${o.length} ô.`); }
      c.nut(!conLai || d.xong ? c.tiep() : null);
    }
    cham();
  },

  van(c) {
    const { b, d } = c;
    const [x, y, w0, b0] = c.bai.bo[b.bo];
    const J = (w, bb) => x.reduce((a, xi, i) => a + (w * xi + bb - y[i]) ** 2, 0) / x.length / 2;
    const r = x.map((xi, i) => w0 * xi + b0 - y[i]);
    const gw = r.reduce((a, ri, i) => a + ri * x[i], 0) / x.length, gb = r.reduce((a, ri) => a + ri, 0) / x.length;
    const J0 = J(w0, b0);
    d.lr = d.lr ?? b.num.dau; d.dat = d.dat || b.nhiemVu.map(() => false);
    const num = h('input', { type: 'range', min: b.num.min, max: b.num.max, step: b.num.step, value: d.lr, 'aria-label': b.num.ten });
    const ra = h('output', null, so(d.lr));
    const sai = h('p', { class: 'vua co', 'aria-live': 'polite' });
    const muc = h('ul', { class: 'goals' });
    const veSo = () => {
      const lr = Number(num.value), w = w0 - lr * gw, bb = b0 - lr * gb, j = J(w, bb);
      d.lr = lr; ra.textContent = so(lr);
      b.nhiemVu.forEach((n, i) => { if (n.kieu === 'duoi' ? j < n.moc : j > J0) d.dat[i] = true; });
      sai.innerHTML = dam(`Sau một bước: \`w = ${so(w)}\`, \`b = ${so(bb)}\`. Sai số J từ **${so(J0)}** thành **${so(j)}**.${j > J0 ? ' Bước quá dài: đường **vượt đà** qua bên kia.' : ''}`);
      muc.replaceChildren(h('li', { class: 'g-h' }, `Nhiệm vụ ${d.dat.filter(Boolean).length}/${d.dat.length}`),
        ...b.nhiemVu.map((n, i) => h('li', { class: d.dat[i] ? 'ok' : '' }, h('i', { 'aria-hidden': 'true' }, d.dat[i] ? '✓' : ''), h('span', null, n.ten))));
      const xa = [b.num.min, b.num.max].map((l) => [w0 - l * gw, b0 - l * gb]);
      c.canh({ x, y, w, b: bb, cu: [w0, b0], du: x.map(() => true), mien: mienCho(x, y, [[w0, b0], ...xa]) });
      luu();
      if (d.dat.every(Boolean)) { c.xong('Tìm được cả bước học tốt và bước vượt đà.'); c.nut(c.tiep()); }
    };
    num.addEventListener('input', veSo);
    c.o.viec.replaceChildren(h('div', { class: 'slider' }, h('span', null, b.num.ten), num, ra), muc, sai);
    veSo();
  },

  viet(c) {
    const { b, d, bai } = c;
    const o = h('textarea', { class: 'code', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', rows: '11', 'aria-label': 'Mã Python của bạn' });
    o.value = d.ma ?? b.khung;
    o.addEventListener('input', () => { d.ma = o.value; luu(); });
    o.addEventListener('keydown', (e) => { if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); o.setRangeText('    ', o.selectionStart, o.selectionEnd, 'end'); d.ma = o.value; } });
    const ra = h('div', { class: 'ketqua', 'aria-live': 'polite' });
    const goc = () => c.canh(canhGoc(bai, b.canh));
    let hen = null;
    const chay = nut('Chạy và kiểm', async () => {
      chay.disabled = true; clearInterval(hen);
      ra.replaceChildren(h('p', { class: 'ghi' }, 'Đang chạy… Lần đầu phải tải Python (khoảng vài giây đến một phút tuỳ mạng).'));
      try {
        let r;
        if (b.kieu === 'ham') {
          const [x, y] = bai.bo[b.duong.bo];
          r = await chayPython(b.goi, HARNESS_HAM, { ma: o.value, ca: b.ca, duong: { x, y, buoc: b.duong.buoc, lr: b.duong.lr } });
        } else {
          r = await chayPython(b.goi, HARNESS_SCRIPT, { ma: o.value, ca: b.ca, bien: b.bien, ketQua: b.ketQua, homNay: bai.bo[b.duong.bo][0] });
        }
        if (r.loi) { ra.replaceChildren(h('p', { class: 'ghi loi' }, r.loi)); return; }
        const dat = r.ca.filter((k) => k.dat).length;
        /* So với sai số nhỏ: Python trả 0.16000000000000003 cho phép tính mà kịch bản ghi 0.16. */
        const giong = (a, k) => (Array.isArray(k) ? Array.isArray(a) && a.length === k.length && k.every((v, i) => giong(a[i], v)) : gan(a, k));
        const goiY = (b.loiThuongGap || []).find((g) => r.ca[g.ca] && !r.ca[g.ca].dat && giong(r.ca[g.ca].ra, g.ra));
        ra.replaceChildren(...[
          h('p', { class: 'ghi' }, `Đạt ${dat}/${r.ca.length} ca.`),
          goiY ? h('p', { class: 'hint', html: dam(goiY.noi) }) : null,
          bang(['Ca', 'Cần', 'Mã của bạn', ''], b.ca.map((k, i) => [
            b.kieu === 'ham' ? k.goi : `${b.bien} = ${gonJSON(k.vao)}`,
            k.loi ? k.loi : gonJSON(k.can),
            r.ca[i].loi ? r.ca[i].loi : gonJSON(r.ca[i].ra),
            r.ca[i].dat ? '✓' : '✗']))].filter(Boolean));
        if (b.kieu === 'ham') veDuong(r.vet);
        else {
          const [don, nguong] = bai.bo[b.duong.bo];
          const can = don.filter((v) => v >= nguong).reduce((a, v) => a + v, 0);
          c.canh({ don, nguong, tinh: don.map(() => null), hu: r.homNay === null ? null : r.homNay, huSai: r.homNay !== can });
        }
        if (dat === r.ca.length) { c.noi('Đạt hết ca. Quán đang chạy bằng mã của bạn.', 'vui'); c.xong(`Viết mã đạt ${dat}/${r.ca.length} ca.`); chay.classList.remove('primary'); c.nut(chay, c.tiep()); }
      } catch (e) { ra.replaceChildren(h('p', { class: 'ghi loi' }, e.message)); }
      finally { chay.disabled = false; }
    }, d.xong ? '' : 'primary');
    /* Vẽ lần lượt các đường do CHÍNH HÀM CỦA NGƯỜI HỌC sinh ra. */
    function veDuong(vet) {
      const [x, y] = bai.bo[b.duong.bo];
      if (!vet || !vet.length) { goc(); return; }
      const J = ([w, bb]) => x.reduce((a, xi, i) => a + (w * xi + bb - y[i]) ** 2, 0) / x.length / 2;
      const ghi = h('p', { class: 'vua co' });
      ra.prepend(ghi);
      const mot = (n) => {
        const [w, bb] = vet[n - 1];
        c.canh({ x, y, w, b: bb, vet: vet.slice(0, n - 1), du: x.map(() => true), mien: mienCho(x, y, vet) });
        ghi.innerHTML = dam(`Bước ${n}/${vet.length} bằng hàm của bạn: \`w = ${so(w)}\`, \`b = ${so(bb)}\`, J = **${so(J(vet[n - 1]))}**.`);
      };
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { mot(vet.length); return; }
      let n = 1; mot(n);
      hen = setInterval(() => { n += 1; if (n > vet.length || !ghi.isConnected) { clearInterval(hen); return; } mot(n); }, 350);
    }
    c.o.viec.replaceChildren(o, ra);
    goc();
    c.nut(chay, d.xong ? c.tiep() : null);
  },

  'khong-canh'(c) {
    c.khongCanh('Bước này cố ý không có cảnh: làm bằng số, như lúc đi thi hay đi làm.');
    deRieng(c, c.b.de);
  },

  'ca-sau'(c) {
    const { d } = c;
    const truoc = Object.entries(ca().d).find(([i]) => c.bai.buoc[i].loai === 'khong-canh');
    const xongLuc = truoc && truoc[1].luc;
    if (!d.mo && !(xongLuc && Date.now() - xongLuc >= 86400000)) {
      c.khongCanh('Ca này chỉ mở sau ca không cảnh ít nhất một ngày.');
      c.nut(nut('Giả lập sang ngày mai (chỉ có ở bản thử)', () => { d.mo = true; luu(); ve(); }, 'ghost'));
      return;
    }
    c.khongCanh('Ca ngày mai: không cảnh, không mã mẫu.');
    deRieng(c, c.b.de);
  },
};

/* Các đề tự giải: nộp CẢ BỘ rồi mới thấy đáp án; trượt thì làm lại đúng vị trí sai bằng bộ khác (nếu bài có). */
function deRieng(c, ten) {
  const { b, d, bai } = c;
  d.de = d.de || ten.slice();
  d.o = d.o || {};
  const giaTri = (t) => b.oNhap.map((_, j) => d.o[`${t}:${j}`] || '');
  const dung = (t) => giaTri(t).every((v, j) => gan(doc(v), bai.dapAn[t][j]));
  const moTa = (t) => bai.moTa[t];
  const nop = nut(d.de.length > 1 ? 'Nộp cả bộ' : 'Nộp', () => { d.nop = true; luu(); ve(); }, 'primary');
  const capNhat = () => { nop.disabled = d.de.some((t) => giaTri(t).some((v) => !v.trim())); };
  c.o.viec.replaceChildren(...d.de.map((t, i) => h('fieldset', { class: 'de' + (d.nop ? (dung(t) ? ' dung' : ' sai') : '') },
    h('legend', null, `Đề ${i + 1} (${t})`), h('p', { class: 'ma-de' }, moTa(t)),
    h('div', { class: 'hang-o' }, b.oNhap.map((nhan, j) => {
      const x = h('input', { type: 'text', autocomplete: 'off', value: d.o[`${t}:${j}`] || '', disabled: d.nop, 'aria-label': `Đề ${i + 1}: ${nhan}` });
      x.addEventListener('input', () => { d.o[`${t}:${j}`] = x.value; luu(); capNhat(); });
      return h('label', { class: 'hoi' }, h('span', null, nhan), x);
    })),
    d.nop ? h('small', null, dung(t) ? '✓ Đúng' : `✗ Đáp án: ${bai.dapAn[t].map(so).join('  ;  ')}`) : null)));
  if (!d.nop) { capNhat(); c.nut(nop); return; }
  const soDung = d.de.filter(dung).length;
  const dat = soDung >= b.dat.toiThieu && b.dat.batBuoc.every((v) => dung(d.de[v - 1]));
  if (dat) {
    d.luc = d.luc || Date.now();
    c.noi(`Đúng ${soDung}/${d.de.length} khi không có cảnh nào đỡ. Đây mới là phần mang được ra ngoài quán.`, 'vui');
    c.xong(`Tự giải không cảnh đúng ${soDung}/${d.de.length}.`);
    c.nut(c.tiep());
    return;
  }
  c.noi(`Đúng ${soDung}/${d.de.length}, chưa đạt. Xem lại đáp án, rồi làm lại đúng những vị trí sai.`, 'lo');
  c.nut(nut(b.lamLai ? 'Làm lại vị trí sai bằng bộ khác' : 'Làm lại vị trí sai', () => {
    d.de = d.de.map((t, i) => {
      if (dung(t)) return t;
      const moi = b.lamLai ? b.lamLai[i] : t;
      b.oNhap.forEach((_, j) => { delete d.o[`${moi}:${j}`]; });
      return moi;
    });
    d.nop = false; luu(); ve();
  }, 'primary'));
}

ve();
})();
