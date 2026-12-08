# Kiểm toán toàn bộ ngân hàng 416 câu hỏi — Bản `site-v3`

> Nguồn gốc: `D:\HSB\.asset\cntt hsb\416-cau-hoi-cntt.xlsx` (chuyển sang `D:\HSB\site-v3\content\questions.json` và tách thành 12 file `questions-*.json`).
> Ngày kiểm tra: 08/12/2026. Nguyên tắc bắt buộc: **không tự sửa câu hỏi hay đáp án gốc** trong JSON; mọi điểm cần lưu ý được ghi trung thực tại đây để giảng viên xem xét.

## 1. Thống kê phân bổ 416 câu vào 12 nhóm (41 bài học, phủ 100%)

| Nhóm | File câu hỏi | Số câu | Dễ | TB | Khó | Số bài | Độ phủ STT |
|---|---|---:|---:|---:|---:|---:|---:|
| Chương 1 | `questions-ch1.json` | 31 | 16 | 12 | 3 | 4 | 31/31 (100%) |
| Chương 2 | `questions-ch2.json` | 36 | 12 | 15 | 9 | 4 | 36/36 (100%) |
| Chương 3 | `questions-ch3.json` | 31 | 15 | 13 | 3 | 3 | 31/31 (100%) |
| Chương 4 | `questions-ch4.json` | 27 | 10 | 11 | 6 | 3 | 27/27 (100%) |
| Chương 5 | `questions-ch5.json` | 39 | 13 | 17 | 9 | 4 | 39/39 (100%) |
| Chương 6 | `questions-ch6.json` | 37 | 13 | 16 | 8 | 3 | 37/37 (100%) |
| Chương 7 | `questions-ch7.json` | 27 | 10 | 9 | 8 | 3 | 27/27 (100%) |
| Chương 8 | `questions-ch8.json` | 49 | 19 | 19 | 11 | 4 | 49/49 (100%) |
| Chương 9 | `questions-ch9.json` | 31 | 11 | 10 | 10 | 3 | 31/31 (100%) |
| Chương 10 | `questions-ch10.json` | 38 | 12 | 14 | 12 | 4 | 38/38 (100%) |
| Chương 11 | `questions-ch11.json` | 31 | 5 | 19 | 7 | 3 | 31/31 (100%) |
| Hot Topics | `questions-hot.json` | 39 | 4 | 15 | 20 | 3 | 39/39 (100%) |
| **Tổng** | **12 file** | **416** | **140** | **170** | **106** | **41** | **416/416 (100%)** |

## 2. Kiểm tra tính toàn vẹn dữ liệu

- Đủ **416/416 câu**, STT liên tục từ `1` đến `416`, không trùng lặp STT giữa các bài học.
- Không có ô trống ở câu hỏi, đáp án đúng, 3 đáp án sai hay Pinpoint.
- Không có câu nào bị trùng lựa chọn trong 4 phương án.
- Kiểm chứng toán học độc lập toàn bộ **31 câu đổi cơ số (Chương 11, STT 386–416)**: **31/31 chính xác**.

## 3. Các câu nghi vấn / lỗi biên tập trong file gốc (giữ nguyên JSON)

Không phát hiện đáp án **sai hoàn toàn về kiến thức** so với giáo trình *Discovering Computers* (Shelly & Vermaat, 2012) và tài liệu học phần. Tuy nhiên có **8 lưu ý biên tập / diễn đạt** cần báo giảng viên:

| STT | Chương | Mức độ | Vấn đề phát hiện trong xlsx | Đáp án giữ nguyên | Khuyến nghị |
|---:|---|---|---|---|---|
| **376** | Chương 2 | Cao | Hỏi chung "Các khe cắm trên bo mạch chủ" trong khi đáp án sai có "Để lắp RAM" (thực tế bo mạch chủ có cả memory slots và expansion slots). | `Để lắp các card mở rộng (adapter cards).` | Sửa câu hỏi nguồn thành "Các khe cắm mở rộng (expansion slots)...". |
| **318** | Chương 10 | Cao | Lỗi lặp từ tự lộ đáp án: câu hỏi viết "Một hệ thống kết hợp **CIM**, CAD, CAE và CAM...". | `Computer-integrated manufacturing (CIM)` | Bỏ chữ "CIM" trong câu hỏi hoặc gộp với STT 362. |
| **111** | Chương 6 | Trung bình | Hỏi về **Virus hoax** (Pinpoint Trang 66 thuộc Chương 8 Bảo mật), nhưng gắn nhãn `Chương 6`. | `Virus hoax` | Giữ ở Bài 3 Ch6 trong JSON; giảng viên cân nhắc chuyển sang Ch8 ở lần cập nhật ngân hàng sau. |
| **68** | Chương 2 | Trung bình | Cụm "KHÔNG liên quan trực tiếp đến CPU" dễ gây phân vân bước Store (ghi ra RAM). | `Không có bước nào, tất cả đều liên quan đến các thành phần của CPU.` | Giải thích rõ vai trò điều phối của Control Unit trong bước Store. |
| **166** | Chương 8 | Nhẹ | Ghi `WPA2 (802.11i)` là "mới nhất và an toàn nhất" (đúng theo sách 2012; hiện nay có WPA3). | `WPA2 (802.11i)` | Ghi chú thêm bối cảnh trong phạm vi 4 phương án của giáo trình. |
| **226** | Chương 2 | Nhẹ | Dịch "magnetic charges" thành "điện tích từ" (chưa chuẩn thuật ngữ vật lý tiếng Việt). | `Magnetoresistive RAM (MRAM)` | Đổi thành "từ tính / trạng thái từ" ở bản chỉnh sửa sau. |
| **277** | Chương 2 | Nhẹ | Hỏi đơn vị đo thời gian "nhanh nhất" thay vì "ngắn nhất / nhỏ nhất". | `Picosecond` | Chỉnh từ "nhanh nhất" thành "ngắn nhất". |
| **381** | Chương 7 | Nhẹ | Hỏi "tuổi thọ được đảm bảo của SSD là 50 năm" theo bảng sách 2012 (con số lý thuyết, khác thực tế dùng dài hạn). | `50 năm` | Nhắc người học đây là số liệu theo bảng Media Life Expectancies trong giáo trình. |

### Ghi nhận câu trùng lặp nhẹ giữa các STT trong ngân hàng
- Ch1: STT 179 & 287 (Hardware); STT 276 & 331 (Programmer/Developer).
- Ch2: STT 180 & 343 (1 GB ≈ 1 tỷ byte theo hai chiều).
- Ch3: STT 146 & 228 (Touchpad).
- Ch4: STT 312 & 345 (Freeware).
- Ch6: STT 108 & 158 (Administrator account); STT 259 & 380 (Spyware remover).
- Ch7: STT 241 & 326 (Enterprise Storage); STT 271 & 304 (Microfilm/microfiche).
- Ch10: STT 318 & 362 (CIM); STT 69 & 351 (Extranet).
