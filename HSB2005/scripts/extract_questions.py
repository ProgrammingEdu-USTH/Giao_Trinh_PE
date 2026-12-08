"""Trích xuất ngân hàng 416 câu hỏi từ file Excel (.xlsx) sang JSON.

Chạy bằng:
    python -X utf8 D:\HSB\scripts\extract_questions.py

Lưu ý:
- Đọc trực tiếp file XML bên trong .xlsx (không cần cài openpyxl).
- Giữ NGUYÊN nội dung câu hỏi và đáp án từ file gốc, KHÔNG tự ý sửa đáp án.
"""

from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

NS = {"a": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}

BASE_DIR = Path(r"D:\HSB")
DEFAULT_XLSX = BASE_DIR / ".asset" / "cntt hsb" / "416-cau-hoi-cntt.xlsx"
OUT_ALL = BASE_DIR / "site" / "content" / "questions.json"
OUT_CH2 = BASE_DIR / "site" / "content" / "questions-ch2.json"
GENERATED_AT = "2026-12-08"


def make_chapter_key(chapter_label: str) -> str:
    """Ánh xạ nhãn chương/session trong cột B sang khóa chuẩn hóa."""
    label = chapter_label.strip()
    m = re.match(r"^Chương\s+(\d+)$", label, flags=re.IGNORECASE)
    if m:
        return f"ch{m.group(1)}"
    if label.lower() == "hot topics":
        return "hot-topics"
    slug = re.sub(r"[^a-z0-9]+", "-", label.lower()).strip("-")
    return slug or "unknown"


def load_shared_strings(zf: zipfile.ZipFile) -> list[str]:
    """Đọc bảng sharedStrings.xml nếu file Excel có dùng kiểu ô t='s'."""
    if "xl/sharedStrings.xml" not in zf.namelist():
        return []
    root = ET.fromstring(zf.read("xl/sharedStrings.xml"))
    strings: list[str] = []
    for si in root.findall("a:si", NS):
        parts = [t.text or "" for t in si.findall(".//a:t", NS)]
        strings.append("".join(parts))
    return strings


def read_cell_text(cell: ET.Element, shared_strings: list[str]) -> str:
    """Trích xuất giá trị văn bản của một ô XML (hỗ trợ inlineStr, s, n, str)."""
    cell_type = cell.attrib.get("t", "")
    if cell_type == "inlineStr":
        is_node = cell.find("a:is", NS)
        if is_node is None:
            return ""
        return "".join(t.text or "" for t in is_node.findall(".//a:t", NS))
    v_node = cell.find("a:v", NS)
    if v_node is None or v_node.text is None:
        return ""
    if cell_type == "s":
        idx = int(v_node.text)
        return shared_strings[idx] if 0 <= idx < len(shared_strings) else ""
    return v_node.text


def parse_xlsx(xlsx_path: Path) -> list[dict]:
    """Đọc sheet1 của file .xlsx và trả về danh sách câu hỏi đúng theo nguồn gốc."""
    with zipfile.ZipFile(xlsx_path, "r") as zf:
        shared_strings = load_shared_strings(zf)
        sheet_root = ET.fromstring(zf.read("xl/worksheets/sheet1.xml"))

    rows = sheet_root.findall(".//a:sheetData/a:row", NS)
    if not rows:
        raise ValueError("Không tìm thấy dữ liệu trong xl/worksheets/sheet1.xml")

    questions: list[dict] = []
    for row in rows[1:]:
        cells: dict[str, str] = {}
        for cell in row.findall("a:c", NS):
            ref = cell.attrib.get("r", "")
            col = "".join(ch for ch in ref if ch.isalpha())
            cells[col] = read_cell_text(cell, shared_strings).strip()

        if not any(cells.values()):
            continue

        stt_raw = cells.get("A", "")
        if not stt_raw:
            continue
        stt = int(float(stt_raw))

        chapter_raw = cells.get("B", "")
        chapter_key = make_chapter_key(chapter_raw)

        item = {
            "stt": stt,
            "chapter": chapter_raw,
            "chapterKey": chapter_key,
            "session": chapter_raw,
            "difficulty": cells.get("C", ""),
            "question": cells.get("D", ""),
            "correctAnswer": cells.get("E", ""),
            "wrongAnswers": [
                cells.get("F", ""),
                cells.get("G", ""),
                cells.get("H", ""),
            ],
            "pinpoint": cells.get("I", ""),
        }
        questions.append(item)

    questions.sort(key=lambda q: q["stt"])
    return questions


def write_json(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    path.write_text(text, encoding="utf-8")


def main() -> int:
    xlsx_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_XLSX
    if not xlsx_path.exists():
        print(f"Lỗi: không tìm thấy file {xlsx_path}", file=sys.stderr)
        return 1

    questions = parse_xlsx(xlsx_path)
    ch2_questions = [q for q in questions if q["chapterKey"] == "ch2"]

    all_payload = {
        "meta": {
            "source": xlsx_path.name,
            "total": len(questions),
            "generatedAt": GENERATED_AT,
        },
        "questions": questions,
    }
    ch2_payload = {
        "meta": {
            "source": xlsx_path.name,
            "chapter": "Chương 2",
            "chapterKey": "ch2",
            "total": len(ch2_questions),
            "generatedAt": GENERATED_AT,
        },
        "questions": ch2_questions,
    }

    write_json(OUT_ALL, all_payload)
    write_json(OUT_CH2, ch2_payload)

    print(f"Đã xuất {len(questions)} câu -> {OUT_ALL} ({OUT_ALL.stat().st_size} bytes)")
    print(f"Đã xuất {len(ch2_questions)} câu Ch2 -> {OUT_CH2} ({OUT_CH2.stat().st_size} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
