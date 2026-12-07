"""Dựng bản thử một tệp: tính đáp án từ lời giải mẫu, kiểm kịch bản, rồi nhúng mọi thứ vào quan-may-bai-hoc.html.

    python dung.py                      # dựng lại bản thử
    python dung.py --primm primm.json   # thêm: đối chiếu số liệu ML05 với phiếu gốc của nhánh test-ML-nam
    python dung.py --kiem               # chỉ kiểm: bản thử đã commit có đúng là bản dựng từ nguon/ không

Cần numpy (lời giải mẫu của ML05 dùng numpy).
"""
import argparse
import json
import pathlib
import sys

import numpy as np

GOC = pathlib.Path(__file__).parent
NGUON = GOC / 'nguon'
RA = GOC / 'quan-may-bai-hoc.html'
BAI = ['ml05', 'py14']

# Bảng đáp án người soạn ML đã đối chiếu bằng phân số (HANDOVER-THIET-KE-BAI-HOC.md, mục ML05).
# Giữ ở đây để một lỗi trong lời giải mẫu không tự "đúng với chính nó".
ML05_DOI_CHIEU = {'B': [0.5, 0.3], 'D2': [1.25, 0.65], 'E1': [1.2, 0.5], 'E2': [1.4, 1.2], 'E3': [2.0, -1.0], 'E4': [-0.4, 0.0]}


def gon(v):
    v = round(float(v), 12)
    return 0.0 if v == 0 else v


def tinh_ml(b):
    env = {'np': np}
    exec(b['hamGiai'], env)  # mã trong chính repo này
    gd = env['gd_step']
    b['moi'] = {t: [gon(v) for v in gd(*bo)] for t, bo in b['bo'].items()}
    for t, can in ML05_DOI_CHIEU.items():
        if not np.allclose(b['moi'][t], can, rtol=1e-9, atol=1e-9):
            sys.exit(f'ML05 {t}: lời giải mẫu ra {b["moi"][t]}, bảng đối chiếu ghi {can}')
    b['dapAn'] = {t: b['moi'][t] for t in b['bo']}
    b['moTa'] = {t: f'x = {x}   y = {y}   w = {w}   b = {bb}   lr = {lr}' for t, (x, y, w, bb, lr) in b['bo'].items()}

    def mot(ma):
        kieu, t = ma.split(':')
        x, y, w, bb, lr = b['bo'][t]
        x, y = np.array(x, float), np.array(y, float)
        yhat = w * x + bb
        r = yhat - y
        bang = {'w': b['moi'][t][0], 'b': b['moi'][t][1], 'gw': np.mean(r * x), 'gb': np.mean(r)}
        for i in range(len(x)):
            bang.update({f'yhat{i}': yhat[i], f'du{i}': r[i], f'rx{i}': r[i] * x[i]})
        return gon(bang[kieu])

    # Ca của bước viết hàm phải đúng với lời giải mẫu, và lỗi "cập nhật tuần tự" phải ra đúng số đã khai.
    viet = next(s for s in b['buoc'] if s['loai'] == 'viet')
    for c in viet['ca']:
        try:
            ra = eval(c['goi'], env)
            if 'loi' in c or not np.allclose(ra, c['can']):
                sys.exit(f'ML05 ca {c["goi"]}: lời giải mẫu không khớp')
        except ValueError:
            if c.get('loi') != 'ValueError':
                raise
    tuan_tu = {'np': np}
    exec('def gd_step(x, y, w, b, lr):\n x, y = np.asarray(x, float), np.asarray(y, float)\n'
         ' w = w - lr*np.mean((w*x+b-y)*x)\n b = b - lr*np.mean(w*x+b-y)\n return float(w), float(b)', tuan_tu)
    for g in viet['loiThuongGap']:
        ra = eval(viet['ca'][g['ca']]['goi'], tuan_tu)
        if [gon(v) for v in ra] != g['ra']:
            sys.exit(f'ML05: lỗi cập nhật tuần tự ra {ra}, kịch bản khai {g["ra"]}')
    # Hai nhiệm vụ vặn tốc độ học phải làm được bằng đúng các nấc của thanh trượt.
    van = next(s for s in b['buoc'] if s['loai'] == 'van')
    x, y, w, bb, _ = b['bo'][van['bo']]
    J = lambda w_, b_: float(np.mean((w_ * np.array(x) + b_ - np.array(y)) ** 2) / 2)
    n = van['num']
    nac = [n['min'] + i * n['step'] for i in range(int(round((n['max'] - n['min']) / n['step'])) + 1)]
    sau = [J(*gd(x, y, w, bb, lr)) for lr in nac]
    for nv in van['nhiemVu']:
        dat = [lr for lr, j in zip(nac, sau) if (j < nv['moc'] if nv['kieu'] == 'duoi' else j > J(w, bb))]
        if not dat:
            sys.exit(f'ML05: không nấc nào đạt nhiệm vụ "{nv["ten"]}"')
        if gon(n['dau']) in [gon(v) for v in dat]:
            sys.exit(f'ML05: nhiệm vụ "{nv["ten"]}" đạt sẵn ở giá trị ban đầu')
    return mot


def tinh_py(b):
    def chay(vao, nguong=None, so_sanh='>='):
        phep = {'>=': lambda v: v >= nguong, '>': lambda v: v > nguong, '<=': lambda v: v <= nguong}[so_sanh]
        return sum(v for v in vao if phep(v))

    def mau(vao):
        env = {'cups': list(vao)}
        exec(b['hamGiai'], env)
        return env['total']

    viet = next(s for s in b['buoc'] if s['loai'] == 'viet')
    for c in viet['ca']:
        if mau(c['vao']) != c['can']:
            sys.exit(f'PY14 ca {c["vao"]}: lời giải mẫu không khớp')
    for t in ('doan', 'bang'):
        if mau(b['bo'][t][0]) != chay(*b['bo'][t]):
            sys.exit(f'PY14 {t}: lời giải mẫu lệch quy tắc ngưỡng')
    de = [t for s in b['buoc'] if s['loai'] in ('khong-canh', 'ca-sau') for t in s['de']]
    b['dapAn'] = {t: [chay(*b['bo'][t])] for t in de}
    chu = {'>=': 'từ {} trở lên', '>': 'lớn hơn {}', '<=': 'không quá {}'}
    b['moTa'] = {t: f'cups = {b["bo"][t][0]}   ·   chỉ cộng đơn {chu[b["bo"][t][2]].format(b["bo"][t][1])}' for t in de}
    b['bo'] = {t: v[:2] for t, v in b['bo'].items()}

    def mot(ma):
        kieu, t = ma.split(':')
        vao, nguong = b['bo'][t]
        if kieu == 'tong':
            return chay(vao, nguong)
        i = int(kieu[3:])
        return chay(vao[:i + 1], nguong)

    return mot


def gan_dap_an(nut, mot):
    """Mọi chỗ ghi {"tinh": "..."} trong kịch bản được thay bằng đáp án đã tính."""
    if isinstance(nut, dict):
        if isinstance(nut.get('tinh'), str):
            nut['dapAn'] = mot(nut.pop('tinh'))
        for v in nut.values():
            gan_dap_an(v, mot)
    elif isinstance(nut, list):
        for v in nut:
            gan_dap_an(v, mot)


def dung():
    bai = {}
    for ten in BAI:
        b = json.loads((NGUON / f'bai-{ten}.json').read_text(encoding='utf-8'))
        mot = (tinh_ml if b['canh'] == 'bang-du-bao' else tinh_py)(b)
        gan_dap_an(b['buoc'], mot)
        del b['hamGiai']  # lời giải không cần nằm trong trang
        bai[b['ma']] = b

    doc = lambda p: (NGUON / p).read_text(encoding='utf-8')
    du_lieu = json.dumps(bai, ensure_ascii=False).replace('<', '\\u003c')
    css = doc('quan-may/quan-may.css') + '\n' + doc('them.css')
    ma = [doc('quan-may/iso.js'), doc('canh.js'), f'window.__BAI__ = {du_lieu};', doc('may.js')]
    for m in ma:
        if '</script' in m.lower():
            sys.exit('mã nhúng chứa </script')
    return (
        '<!doctype html>\n<html lang="vi">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '<title>Quán Mây trong bài học (bản thử)</title>\n<meta name="robots" content="noindex">\n'
        '<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">\n'
        f'<style>\n{css}\n</style>\n</head>\n<body>\n'
        '<div id="app"><header id="bar"></header><main id="view"></main></div>\n'
        + ''.join(f'<script>\n{m}\n</script>\n' for m in ma)
        + '</body>\n</html>\n')


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    p = argparse.ArgumentParser()
    p.add_argument('--primm')
    p.add_argument('--kiem', action='store_true')
    a = p.parse_args()
    if a.primm:
        goc = next(x for x in json.loads(pathlib.Path(a.primm).read_text(encoding='utf-8'))['lessons'] if x['id'] == 'ML05')['sets']
        ta = json.loads((NGUON / 'bai-ml05.json').read_text(encoding='utf-8'))['bo']
        lech = [t for t, v in ta.items() if goc.get(t) != v]
        if lech:
            sys.exit(f'ML05: bộ số lệch phiếu gốc ở {lech}')
        print(f'ML05: {len(ta)} bộ số khớp phiếu gốc')
    html = dung()
    if a.kiem:
        if not RA.is_file() or RA.read_text(encoding='utf-8') != html:
            sys.exit('quan-may-bai-hoc.html KHÔNG khớp nguon/: chạy lại python dung.py')
        print('bản thử khớp nguon/')
        return
    RA.write_text(html, encoding='utf-8', newline='\n')
    print(f'đã dựng {RA.name}: {len(html.encode("utf-8")) / 1024:.0f} KB')


if __name__ == '__main__':
    main()
