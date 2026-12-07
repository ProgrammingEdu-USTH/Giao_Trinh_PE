"""Đo mẹo "cứ chọn câu dài nhất" trong ngân hàng trắc nghiệm.

    python kiem_do_dai_mcq.py <tệp.json> [--lay A:B] [--md ket-qua.md] [--ten "Tên khoá"] [--tran 36]

Đọc được các khuôn đang có trong repo:
  - lessons[].mcq[] có variants        PE_Python_DA/source/practice.json
  - lessons[].mcq[]                    PE_Machine_Learning/source/practice.json
  - questions[]                        PE_Machine_Learning/source/questions.json
  - lessons[].content_json.step_2.mcq  gói đã dựng của repo nền tảng (đáp án đúng có cờ `correct`)

`--lay A:B` chỉ áp dụng cho khuôn có variants: xếp [gốc, v2, v3, ...] rồi lấy lát A:B.
Với Python DA, `0:3` là ba câu hiện trong bài, `3:6` là ba câu giữ cho hậu kiểm trễ.

Chỉ BÁO CÁO. Có `--tran N` thì thoát 1 khi tỉ lệ vượt N phần trăm (để sau này đưa vào CI).
"""
import argparse
import json
import sys

DAI_TROI_TI_LE = 1.3   # đáp án đúng dài ít nhất gấp rưỡi... (1,3 lần) phương án sai dài nhất
DAI_TROI_KY_TU = 10    # ...và dài hơn ít nhất 10 ký tự


def cau_hoi(du_lieu, lat):
    """Trả (mã câu, mã bài, câu hỏi, [chữ phương án], chỉ số đáp án đúng)."""
    if 'questions' in du_lieu:
        nguon = [(q.get('question_id', '?'), q.get('lesson_id', '?'), q) for q in du_lieu['questions']]
    else:
        nguon = []
        for bai in du_lieu['lessons']:
            ma_bai = bai.get('id') or bai.get('lesson_code', '?')
            if 'content_json' in bai:
                cau = bai['content_json'].get('step_2', {}).get('mcq', [])
                nguon += [(f'{ma_bai}#{i + 1}', ma_bai, q) for i, q in enumerate(cau)]
                continue
            for goc in bai.get('mcq', []):
                ho = [goc] + goc.get('variants', [])
                if lat:
                    ho = ho[lat[0]:lat[1]]
                nguon += [(q.get('id', '?'), ma_bai, q) for q in ho]
    for ma, ma_bai, q in nguon:
        pa = q.get('options')
        if not pa:
            continue  # câu tự luận
        dung = [i for i, o in enumerate(pa)
                if o.get('correct') is True or (q.get('correctOption') and o.get('id') == q['correctOption'])]
        if len(dung) != 1:
            raise SystemExit(f'{ma}: cần đúng MỘT đáp án đúng, thấy {len(dung)}')
        yield ma, ma_bai, q.get('prompt') or q.get('question', ''), [o['text'].strip() for o in pa], dung[0]


def do(du_lieu, lat=None):
    n = 0
    dai = ngan = mo = 0.0
    troi = []
    for ma, ma_bai, de, pa, i in cau_hoi(du_lieu, lat):
        do_dai = [len(x) for x in pa]
        n += 1
        mo += 1 / len(pa)
        # Nhiều phương án cùng dài nhất thì người đoán bốc một trong số đó.
        if do_dai[i] == max(do_dai):
            dai += 1 / do_dai.count(max(do_dai))
        if do_dai[i] == min(do_dai):
            ngan += 1 / do_dai.count(min(do_dai))
        sai_dai_nhat = max(x for k, x in enumerate(do_dai) if k != i)
        if do_dai[i] >= DAI_TROI_TI_LE * sai_dai_nhat and do_dai[i] - sai_dai_nhat >= DAI_TROI_KY_TU:
            troi.append((do_dai[i] - sai_dai_nhat, ma, ma_bai, do_dai[i], sai_dai_nhat, de))
    if not n:
        raise SystemExit('Không đọc được câu trắc nghiệm nào: kiểm lại đường dẫn hoặc khuôn tệp.')
    return {'n': n, 'dai': 100 * dai / n, 'ngan': 100 * ngan / n, 'mo': 100 * mo / n, 'troi': sorted(troi, reverse=True)}


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    p = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    p.add_argument('tep')
    p.add_argument('--lay', help='lát A:B trên [gốc + variants]')
    p.add_argument('--md', help='ghi THÊM danh sách câu dài trội vào tệp Markdown')
    p.add_argument('--ten', default='', help='tên khoá, dùng làm tiêu đề trong Markdown')
    p.add_argument('--tran', type=float, help='thoát 1 nếu tỉ lệ chọn-dài-nhất vượt số này (%%)')
    a = p.parse_args()
    lat = tuple(int(x) for x in a.lay.split(':')) if a.lay else None
    with open(a.tep, encoding='utf-8') as f:
        r = do(json.load(f), lat)
    tom = (f'{r["n"]} câu · chọn câu DÀI NHẤT đúng {r["dai"]:.1f}% (đoán mò {r["mo"]:.1f}%) · '
           f'chọn câu ngắn nhất đúng {r["ngan"]:.1f}% · đáp án đúng dài trội: {len(r["troi"])} câu')
    print((a.ten + ': ' if a.ten else '') + tom)
    if a.md:
        with open(a.md, 'a', encoding='utf-8', newline='\n') as f:
            f.write(f'\n## {a.ten or a.tep}\n\n{tom}\n\n')
            f.write('| Mã câu | Bài | Dài đáp án đúng | Dài câu sai dài nhất | Đề (rút gọn) |\n|---|---|---:|---:|---|\n')
            for _, ma, ma_bai, d, s, de in r['troi']:
                de = ' '.join(de.split()).replace('|', '\\|')
                f.write(f'| {ma} | {ma_bai} | {d} | {s} | {de[:90]} |\n')
    if a.tran is not None and r['dai'] > a.tran:
        print(f'VƯỢT TRẦN {a.tran}%')
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
