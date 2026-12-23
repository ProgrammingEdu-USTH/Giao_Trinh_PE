"""Kiểm tra điều kiện học trước của hai khóa Database bằng Python 3.9 trở lên."""

import argparse
import json
from graphlib import CycleError, TopologicalSorter
from pathlib import Path


def codes(prefix, last):
    return {f"{prefix}{i:02d}" for i in range(1, last + 1)}


# Danh mục độc lập với tệp đầu vào, theo Advanced_DB tại 03d8950.
BASE = {
    "F": 2, "M": 6, "C": 4, "S": 18, "D": 9, "A": 5, "B": 4,
    "I": 6, "Q": 4, "T": 7, "P": 9, "O": 7, "Z": 4,
}
EXPECTED = set().union(*(codes(prefix, n) for prefix, n in BASE.items()))
EXPECTED.update(codes("AD", 85), codes("USTH", 11))
LEVELS = ("cơ bản", "trung cấp", "nâng cao")

# Dòng “Học trước” của từng dự án trong baseline/lessons/Z01.md đến Z04.md.
PROJECTS = {
    "Z01": codes("S", 3) | {"S12"} | codes("D", 6),
    "Z02": codes("S", 17) | codes("D", 6),
    "Z03": {"S18", "D09", "A04", "A05", "B03"},
    "Z04": codes("I", 6) | codes("Q", 4) | codes("T", 7) | codes("P", 9),
}


def validate(rows):
    """Trả số quan hệ trực tiếp hoặc báo lỗi có mã bài để tra cứu."""
    if not isinstance(rows, list):
        raise ValueError("Dữ liệu phải là một danh sách bài.")
    graph = {}
    for index, row in enumerate(rows, 1):
        if not isinstance(row, dict) or not isinstance(row.get("bai_id"), str):
            raise ValueError(f"Mục {index} thiếu mã bài hợp lệ.")
        lesson = row["bai_id"]
        if lesson not in EXPECTED:
            raise ValueError(f"Mã ngoài danh mục tại mục {index}: {lesson!r}")
        if lesson in graph:
            raise ValueError(f"Trùng mã bài {lesson}.")
        if row.get("muc_do") not in LEVELS:
            raise ValueError(f"{lesson} có mức độ không hợp lệ.")
        deps = row.get("can_hoc_truoc")
        if not isinstance(deps, list) or not all(isinstance(p, str) for p in deps):
            raise ValueError(f"{lesson} cần danh sách mã bài học trước.")
        if len(set(deps)) != len(deps):
            raise ValueError(f"{lesson} lặp mã trong danh sách học trước.")
        unknown = set(deps) - EXPECTED
        if unknown:
            raise ValueError(f"{lesson} trỏ tới mã không có: {', '.join(sorted(unknown))}")
        graph[lesson] = deps

    missing = EXPECTED - graph.keys()
    if missing:
        raise ValueError("Thiếu bài: " + ", ".join(sorted(missing)))
    try:
        TopologicalSorter(graph).prepare()
    except CycleError as exc:
        # graphlib trả chu trình theo hướng từ bài trước tới bài sau.
        cycle = " → ".join(reversed(exc.args[1]))
        raise ValueError(f"Vòng lặp học trước: {cycle}") from exc

    for lesson, required in PROJECTS.items():
        absent = required - set(graph[lesson])
        if absent:
            raise ValueError(f"{lesson} thiếu bài học trước: {', '.join(sorted(absent))}")
    for lesson, deps in graph.items():
        if lesson != "F01" and not deps:
            raise ValueError(f"{lesson} thiếu bài học trước.")
    if graph["F01"]:
        raise ValueError("Bài mở đầu F01 phải có danh sách học trước rỗng.")
    return sum(map(len, graph.values()))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", nargs="?", type=Path,
                        default=Path(__file__).with_name("database.json"))
    args = parser.parse_args()
    try:
        rows = json.loads(args.file.read_text(encoding="utf-8-sig"))
        edges = validate(rows)
    except (OSError, ValueError) as exc:
        parser.exit(1, f"Lỗi: {exc}\n")
    print(f"Hợp lệ · {len(rows)} bài · {edges} quan hệ học trước · đủ bốn dự án · không có vòng lặp")


if __name__ == "__main__":
    main()
