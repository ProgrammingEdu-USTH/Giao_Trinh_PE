"""Kiểm bài thí điểm PY14: lời giải mẫu đạt, lời giải sai trượt, đổi chủ đề không đổi đề lõi.

    python kiem_pilot.py

Chạy bằng CPython trên máy. Nền tảng chấm bằng Pyodide; với mã chỉ dùng vòng lặp và số nguyên
thì hai bên như nhau, nhưng bài này CHƯA chạy qua bộ chấm của nền tảng.
"""
import json
import pathlib
import sys

DATA = json.loads((pathlib.Path(__file__).parent / 'practice-pilot.json').read_text(encoding='utf-8'))


def chay(ma, bai):
    """Trả danh sách tên ca trượt của đoạn mã `ma` trên bộ ca của `bai`."""
    truot = []
    for ca in bai['tests']:
        bien = {bai['inputVariable']: list(ca['input'])}
        try:
            exec(ma, bien)  # mã nằm trong chính repo này
            dat = bien.get(bai['resultVariable']) == ca['expected']
        except Exception:
            dat = False
        if not dat:
            truot.append(ca['name'])
    return truot


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    code = DATA['chuDe'] + DATA['tuGiai'] + [DATA['tuDungBang'], DATA['kiemLaiBuoiSau'], DATA['chuyenGiao']]
    loi = []
    so_sai = 0
    for bai in code:
        t = chay(bai['referenceSolution'], bai)
        if t:
            loi.append(f'{bai["id"]}: lời giải mẫu trượt {t}')
        if not chay(bai['starter'], bai):
            loi.append(f'{bai["id"]}: khung ban đầu đã đạt, người học không cần làm gì')
        for i, sai in enumerate(bai['bienTheSai'], 1):
            so_sai += 1
            if not chay(sai, bai):
                loi.append(f'{bai["id"]}: lời giải sai số {i} vẫn đạt, bộ ca không bắt được')
    # Đổi chủ đề chỉ được đổi câu chuyện và tên biến: bộ ca (đầu vào, kết quả) phải y hệt.
    goc = [(c['input'], c['expected']) for c in DATA['chuDe'][0]['tests']]
    for bai in DATA['chuDe'][1:]:
        if [(c['input'], c['expected']) for c in bai['tests']] != goc:
            loi.append(f'{bai["id"]}: bộ ca lệch đề lõi')
    # Đề phải khác nhau về dữ liệu hoặc điều kiện: ba bài tự giải và bài buổi sau không được trùng bộ ca.
    doc_lap = DATA['tuGiai'] + [DATA['kiemLaiBuoiSau']]
    khoa = [json.dumps([(c['input'], c['expected']) for c in b['tests']]) for b in doc_lap]
    if len(set(khoa)) != len(khoa) or json.dumps(goc) in khoa:
        loi.append('bài tự giải trùng bộ ca với nhau hoặc với đề lõi')
    mcq = DATA['duDoan']
    do_dai = [len(o['text']) for o in mcq['options']]
    dung = [i for i, o in enumerate(mcq['options']) if o['id'] == mcq['correctOption']]
    if len(dung) != 1 or max(do_dai) - min(do_dai) > 2:
        loi.append('câu dự đoán: cần đúng một đáp án và các phương án dài gần bằng nhau')
    for dong in loi:
        print('LỖI', dong)
    so_ca = sum(len(b['tests']) for b in code)
    print(f'{len(code)} bài code · {so_ca} ca · {so_sai} lời giải sai phải trượt · {len(DATA["chuDe"])} chủ đề · {len(loi)} lỗi')
    print('PILOT_FAIL' if loi else 'PILOT_PASS')
    return 1 if loi else 0


if __name__ == '__main__':
    sys.exit(main())
