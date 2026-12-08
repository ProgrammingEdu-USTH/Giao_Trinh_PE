"""Tách ngân hàng 416 câu hỏi sang bản độc lập D:\HSB\site-v3\content\.

Chạy bằng:
    python -X utf8 D:\HSB\scripts\build_v3_bank.py

Lưu ý:
- KHÔNG chỉnh sửa D:\HSB\site hay D:\HSB\site-v2.
- Giữ NGUYÊN 100% câu hỏi và đáp án gốc từ 416-cau-hoi-cntt.xlsx / questions.json.
"""

from __future__ import annotations

import json
import shutil
from collections import Counter
from pathlib import Path

SRC_QUESTIONS = Path(r"D:\HSB\site\content\questions.json")
OUT_DIR = Path(r"D:\HSB\site-v3\content")

CHAPTER_ORDER = [
    ("ch1", "ch1", "Chương 1"),
    ("ch2", "ch2", "Chương 2"),
    ("ch3", "ch3", "Chương 3"),
    ("ch4", "ch4", "Chương 4"),
    ("ch5", "ch5", "Chương 5"),
    ("ch6", "ch6", "Chương 6"),
    ("ch7", "ch7", "Chương 7"),
    ("ch8", "ch8", "Chương 8"),
    ("ch9", "ch9", "Chương 9"),
    ("ch10", "ch10", "Chương 10"),
    ("ch11", "ch11", "Chương 11"),
    ("hot-topics", "hot", "Hot Topics"),
]


def write_json(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main() -> int:
    if not SRC_QUESTIONS.exists():
        raise FileNotFoundError(f"Không tìm thấy {SRC_QUESTIONS}")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    dst_all = OUT_DIR / "questions.json"
    shutil.copyfile(SRC_QUESTIONS, dst_all)

    data = json.loads(SRC_QUESTIONS.read_text(encoding="utf-8"))
    meta = data["meta"]
    questions = data["questions"]
    assert len(questions) == 416, f"Expected 416 questions, got {len(questions)}"

    total_written = 0
    for src_key, out_key, label in CHAPTER_ORDER:
        items = [q for q in questions if q["chapterKey"] == src_key]
        items.sort(key=lambda q: q["stt"])
        total_written += len(items)
        payload = {
            "meta": {
                "source": meta["source"],
                "chapter": label,
                "chapterKey": out_key,
                "total": len(items),
                "generatedAt": meta["generatedAt"],
            },
            "questions": items,
        }
        out_path = OUT_DIR / f"questions-{out_key}.json"
        write_json(out_path, payload)
        diffs = Counter(q["difficulty"] for q in items)
        print(
            f"{out_path.name:22s} | {len(items):2d} câu "
            f"(Dễ {diffs['Dễ']:2d}, TB {diffs['Trung bình']:2d}, Khó {diffs['Khó']:2d}) "
            f"| {out_path.stat().st_size:6d} B"
        )

    assert total_written == 416, f"Split sum {total_written} != 416"
    print(f"\nTổng cộng: {total_written}/416 câu đã tách thành 12 file trong {OUT_DIR}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
