# Thí điểm PY14: đủ bậc học và bốn chủ đề trên một đề lõi

Bài PY14 "For, range và biến tích lũy". Đây là đề xuất, **chưa nối vào khoá**: không tệp nào trong `PE_Python_DA/` bị sửa.

**Đề lõi** (giữ nguyên khi đổi chủ đề): duyệt một list số nguyên không âm, chỉ cộng phần tử đạt điều kiện, list rỗng cho 0.

| Bậc | Người học làm gì | Mục trong `practice-pilot.json` |
|---|---|---|
| 1 Đoán | Chọn kết quả in ra; ba phương án dài bằng nhau, mỗi phương án sai là một lỗi thật | `duDoan` |
| 2 Tự dựng | Điền bằng tay giá trị `total` sau từng lượt lặp | `tuDungBang` |
| 3 Viết theo chủ đề | Cùng đề, chọn một trong bốn câu chuyện: giao hàng, quán cà phê, trò chơi, âm nhạc | `chuDe` |
| 4 Tự giải | Ba đề mới, đổi ngưỡng và phép so sánh, không gợi ý | `tuGiai` |
| 5 Buổi sau | Một đề chưa gặp | `kiemLaiBuoiSau` |
| 6 Chuyển giao | Tìm và sửa lỗi đặt lại `total` trong vòng lặp | `chuyenGiao` |

## Kiểm

```bash
python kiem_pilot.py
```

Kết quả ngày 30/11/2026: `10 bài code · 36 ca · 23 lời giải sai phải trượt · 4 chủ đề · 0 lỗi` → `PILOT_PASS`.

Bộ kiểm đòi: lời giải mẫu đạt mọi ca; khung ban đầu không đạt; từng lời giải sai khai trong `bienTheSai` phải trượt ít nhất một ca; bốn chủ đề có bộ ca giống hệt nhau; ba đề tự giải và đề buổi sau không trùng nhau. Đã thử gài lỗi (đổi `>=` thành `>` trong lời giải mẫu, sửa lệch kết quả một chủ đề, bỏ các ca ở ngưỡng, kéo dài đáp án đúng): lần nào bộ kiểm cũng báo lỗi.

## Giới hạn

- Chạy bằng CPython trên máy, chưa chạy qua bộ chấm Pyodide của nền tảng.
- Nền tảng hiện chỉ lấy **một** bài code cho mỗi bài học, là phần tử **cuối** của `exercises` (`scripts/pe-da/build.py` ở repo pe-usth). Chép nhiều bài vào `practice.json` thì các bài đứng trước **bị bỏ mà không báo lỗi**. Đưa bậc 2–6 lên nền tảng cần đội dev làm trước.
- Bậc 2 không ngăn được người học viết code để sinh bảng. Muốn đo riêng việc tự dựng thì cần ô nhập bảng.
- Chưa có người học nào làm thử.
