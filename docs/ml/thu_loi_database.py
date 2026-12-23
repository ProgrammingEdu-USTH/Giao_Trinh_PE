"""Thử script kiểm tra bằng dữ liệu tạm, giữ nguyên tệp gốc."""
from pathlib import Path
import copy
import json
import subprocess
import sys
import tempfile

if not __debug__:
    raise SystemExit('Chạy lại bằng python3, bỏ tùy chọn -O.')
docs=Path(__file__).resolve().parent
rows=json.loads((docs/'database.json').read_text())
script=docs/'kiem_tra_database.py'
assert len(rows)==181
assert all(set(r)=={'bai_id','muc_do','can_hoc_truoc'} for r in rows)
def run(args):
    return subprocess.run([sys.executable,'-I',str(script),*args],text=True,capture_output=True,cwd=docs)
assert run([]).returncode==0
def row(items,k):return next(r for r in items if r['bai_id']==k)
def change(k,**fields):
    return lambda items:row(items,k).update(fields)
def drop(items):items.remove(row(items,'USTH11'))
tests=[
 ('thiếu bài',drop,'Thiếu bài: USTH11'),
 ('trỏ tới mã lạ',change('AD37',can_hoc_truoc=['AD99']),'AD37 trỏ tới mã không có: AD99'),
 ('vòng hai bài',change('M01',can_hoc_truoc=['M02']),'Vòng lặp'),
 ('vòng dài',change('S01',can_hoc_truoc=['S17']),'Vòng lặp'),
 ('tự trỏ',change('AD53',can_hoc_truoc=['AD53']),'AD53 → AD53'),
 ('trùng mã',lambda a:a.append(a[0]),'Trùng mã bài'),
 ('mã ngoài danh mục',change('USTH01',bai_id='USTH12'),'ngoài danh mục'),
 ('mức không hợp lệ',change('Z01',muc_do='vừa'),'mức độ'),
 ('trùng quan hệ',change('M02',can_hoc_truoc=['M01','M01']),'lặp mã'),
 ('sai kiểu',change('Z02',can_hoc_truoc='D01'),'cần danh sách'),
 ('thiếu đầu vào',change('M02',can_hoc_truoc=[]),'M02 thiếu bài'),
 ('mất trường',lambda a:row(a,'T01').pop('muc_do'),'mức độ'),
 ('mã sai kiểu',change('S01',can_hoc_truoc=[3]),'danh sách'),
 ('rỗng',lambda a:a.clear(),'Thiếu bài'),
 ('bỏ đầu vào dự án',change('Z04',can_hoc_truoc=[]),'Z04 thiếu bài'),
]
# Xóa lần lượt từng điều kiện trực tiếp, kể cả mã đã có ở một bước trung gian.
for key, count in [('Z01',10),('Z02',23),('Z03',5),('Z04',26)]:
    required = row(rows, key)['can_hoc_truoc']
    assert len(required) == count, key
    for dep in required:
        def remove_dep(items, k=key, p=dep):
            row(items,k)['can_hoc_truoc'].remove(p)
        tests.append((f'{key} thiếu {dep}', remove_dep, f'{key} thiếu bài học trước: {dep}'))
with tempfile.TemporaryDirectory() as td:
    sample=Path(td)/'case.json'
    for name,alter,want in tests:
        items=copy.deepcopy(rows)
        alter(items)
        sample.write_text(json.dumps(items))
        result=run([sample])
        assert result.returncode==1 and want in result.stderr and 'Traceback' not in result.stderr,(name,result)
    for bad in ['{','{}','null']:
        sample.write_text(bad)
        assert run([sample]).returncode==1
    sample.write_text(json.dumps(rows[::-1]))
    assert run([sample]).returncode==0
print(f'Đạt · 2 tệp hợp lệ và {len(tests)+3} tệp lỗi cho đúng mã thoát dự kiến.')
