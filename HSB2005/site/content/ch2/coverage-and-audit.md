# Phân bổ & Kiểm tra ngân hàng câu hỏi — Chương 2 (System Unit)

> Nguồn đối chiếu: `D:\HSB\.asset\cntt hsb\416-cau-hoi-cntt.xlsx` (36 câu thuộc `Chương 2`).
> Cập nhật: 08/12/2026 (sau khi nâng cấp Bài 1 theo phong cách Brilliant + GUIDE và hoàn thiện Bài 2, Bài 3).
> Nguyên tắc: **không tự sửa đáp án** trong JSON; mọi câu có dấu hiệu bất thường hoặc diễn đạt dễ gây nhầm được ghi lại bên dưới để giảng viên xem xét.

---

## 1. Tóm tắt độ phủ Chương 2

- **Tổng số câu Chương 2 trong ngân hàng**: **36 câu** (Dễ: 10 · Trung bình: 16 · Khó: 10).
- **Đã triển khai hoàn chỉnh (Bài 1–3)**: **19 / 36 câu (52,8%)**, trong đó **17 câu** đưa trực tiếp vào màn Quiz (kèm giải thích `whyRight` + `distractors`) và **19/19 câu** có `customExplanations` đầy đủ.
- **Tổng phân bổ cả 4 bài Chương 2**: **36 / 36 câu (100%)** — vượt ngưỡng mục tiêu **≥ 90%**, không bỏ sót câu nào.

| Bài | Mã bài | Trạng thái | Chủ đề chính | Số câu phủ | Quiz | Danh sách STT | Tỉ trọng |
|---|---|---|---|---:|---:|---|---:|
| Bài 1 | `01-ben-trong-thung-may` | **Đã hoàn thiện (v2)** | System Unit, motherboard, computer chip, expansion slots/adapter cards, ports, buses | 7 | 5 | 7, 83, 86, 87, 332, 354, 376 | 19,4% |
| Bài 2 | `02-cpu-lam-viec` | **Đã hoàn thiện** | Processor (CPU), Control Unit, ALU, Machine Cycle (4 bước), Pipelining, System Clock | 6 | 6 | 8, 47, 68, 202, 225, 310 | 16,7% |
| Bài 3 | `03-bit-byte-ascii` | **Đã hoàn thiện** | Analog/Digital, hệ nhị phân, bit, byte (256 ký tự), coding scheme, ASCII/Unicode/EBCDIC, scan code → nhị phân | 6 | 6 | 9, 10, 213, 299, 321, 365 | 16,7% |
| Bài 4 | `04-bo-nho` | Dự kiến (Sắp ra mắt) | Volatile/nonvolatile, RAM (DRAM/SRAM/MRAM), ROM, CMOS, Flash, Cache (L1/L2), Memory sizes, Access times | 17 | — | 11, 48, 49, 84, 85, 143, 144, 145, 180, 191, 226, 227, 255, 266, 277, 288, 343 | 47,2% |
| **Tổng** | **4 bài** | **3/4 bài đã sẵn sàng** | **Toàn bộ Chương 2** | **36** | **17** | **Đủ 36/36 STT** | **100,0%** |

> Ghi chú cho giai đoạn sau: Bài 4 có 17 câu (gộp các loại bộ nhớ, thang đo dung lượng KB–TB và thời gian truy cập ns–ms). Khi triển khai Bài 4 cần thiết kế 2–3 màn thao tác gọn (phân loại volatile/nonvolatile, thanh trượt dung lượng & tốc độ) để vẫn giữ thời lượng 5–8 phút.

---

## 2. Chi tiết ánh xạ từng câu Chương 2

### Bài 1: `01-ben-trong-thung-may` (7 câu — Đã hoàn thiện v2)

| STT | Độ khó | Khái niệm kiểm tra | Pinpoint gốc | Dùng trong Quiz Bài 1 |
|---:|---|---|---|---|
| 7 | Dễ | Định nghĩa Đơn vị hệ thống (System unit) | Trang 12 | Có |
| 83 | Dễ | Định nghĩa Chip máy tính (Computer chip) | Trang 12 | Có |
| 86 | Dễ | Định nghĩa Cổng (Port) | Trang 18 | Có |
| 87 | Dễ | Định nghĩa Kênh truyền dữ liệu (Bus) | Trang 19 | Dự phòng (phủ ở Concept Bus, Hotspot, Flip-cards, Match) |
| 332 | Khó | Ý nghĩa Bus hệ thống 64-bit | Trang 19 | Có |
| 354 | Trung bình | Vai trò cốt lõi của Bo mạch chủ (Motherboard) | Trang 12 | Có |
| 376 | Dễ | Công dụng khe mở rộng trên bo mạch chủ (adapter cards) | Trang 13, Hình 6 | Dự phòng (phủ ở Predict, Hotspot, Concept Ports, Flip-cards; có lưu ý diễn đạt bên dưới) |

### Bài 2: `02-cpu-lam-viec` (6 câu — Đã hoàn thiện)

| STT | Độ khó | Khái niệm kiểm tra | Pinpoint gốc | Dùng trong Quiz Bài 2 |
|---:|---|---|---|---|
| 8 | Dễ | Khối điều khiển (Control unit) chỉ đạo, điều phối hoạt động máy tính | Trang 13 | Có |
| 47 | Trung bình | Khối số học/logic (ALU) thực hiện phép toán số học, so sánh và logic | Trang 13 | Có |
| 68 | Khó | Cả 4 bước của Machine Cycle đều liên quan đến thành phần bên trong CPU | Trang 14 | Có |
| 202 | Trung bình | Đồng hồ hệ thống (System clock) — mạch tinh thể thạch anh kiểm soát thời gian | Trang 14 | Có |
| 225 | Khó | Thứ tự 4 bước Machine Cycle: Fetch, Decode, Execute, Store | Trang 13–14, Hình 7 | Có |
| 310 | Khó | Lý do CPU được coi là "bộ não" của máy tính | Trang 13 | Có |

### Bài 3: `03-bit-byte-ascii` (6 câu — Đã hoàn thiện)

| STT | Độ khó | Khái niệm kiểm tra | Pinpoint gốc | Dùng trong Quiz Bài 3 |
|---:|---|---|---|---|
| 9 | Dễ | Hệ nhị phân (Binary system) chỉ dùng 0 và 1 | Trang 14 | Có |
| 10 | Dễ | Nhóm 8 bit tạo thành 1 Byte | Trang 14 | Có |
| 213 | Trung bình | Tiêu chuẩn như ASCII gọi là Lược đồ mã hóa (Coding scheme) | Trang 15 | Có |
| 299 | Trung bình | ASCII là ví dụ về lược đồ mã hóa ký tự | Trang 15 | Có |
| 321 | Khó | Mã quét (scan code) phím `'A'` gửi đến đơn vị hệ thống để chuyển sang nhị phân ASCII | Trang 16, Hình 9 | Có |
| 365 | Khó | 1 byte (8 bit) biểu diễn được 256 ký tự vì $2^8 = 256$ | Trang 14 | Có |

### Bài 4: `04-bo-nho` (17 câu — Dự kiến)

- **STT 11** (Dễ): ROM lưu vĩnh viễn, không mất khi tắt nguồn.
- **STT 48** (Trung bình): Cache tăng tốc xử lý bằng cách lưu lệnh/dữ liệu hay dùng.
- **STT 49** (Trung bình): So sánh DRAM và SRAM.
- **STT 84** (Trung bình): Phân biệt volatile và nonvolatile.
- **STT 85** (Trung bình): L1 cache tích hợp trong chip CPU, dung lượng nhỏ nhất.
- **STT 143** (Trung bình): DRAM cần làm mới (re-energized) liên tục.
- **STT 144** (Trung bình): Lý do dùng công nghệ CMOS (tốc độ cao, ít tốn điện).
- **STT 145** (Khó): Memory Access Time ảnh hưởng trực tiếp tốc độ xử lý.
- **STT 180** (Dễ): 1 GB ≈ 1 tỷ byte.
- **STT 191** (Khó): 1 TB ≈ 1 nghìn tỷ byte.
- **STT 226** (Trung bình): MRAM lưu dữ liệu bằng trạng thái từ.
- **STT 227** (Trung bình): Flash memory không bay hơi, xóa và ghi lại bằng điện.
- **STT 255** (Trung bình): 1 MB ≈ 1 triệu byte.
- **STT 266** (Khó): RAM nhanh hơn HDD vì là điện tử, không có bộ phận cơ học.
- **STT 277** (Dễ): Picosecond là đơn vị thời gian nhỏ/nhanh nhất trong 4 lựa chọn.
- **STT 288** (Trung bình): L2 cache lớn hơn nhưng chậm hơn L1 cache một chút.
- **STT 343** (Dễ): Khoảng 1 tỷ byte là Gigabyte (GB).

---

## 3. Báo cáo kiểm tra đáp án & chất lượng câu hỏi

### Kiểm tra kỹ thuật toàn bộ 416 câu
- Đủ **416/416 câu**, STT liên tục từ `1` đến `416`, không trùng STT.
- Không có ô trống ở câu hỏi, đáp án đúng, 3 đáp án sai hoặc Pinpoint.
- Không có câu nào bị trùng lặp lựa chọn giữa 4 đáp án.
- Đã kiểm chứng riêng 31 phép tính đổi cơ số ở Chương 11 (STT 386–416): **31/31 chính xác về mặt toán học**.

### Các mục nghi sai / diễn đạt dễ gây tranh cãi ở Chương 2 (giữ nguyên JSON)

> Không phát hiện đáp án **sai hoàn toàn về kiến thức** trong 36 câu Chương 2 so với sách *Discovering Computers* (Shelly & Vermaat, 2012). Tuy nhiên có **4 câu cần lưu ý giảng viên** vì cách diễn đạt dễ gây tranh cãi hoặc chưa chuẩn xác:

| STT | Mức độ lưu ý | Vấn đề phát hiện trong xlsx | Đáp án đang giữ nguyên | Khuyến nghị cho giảng viên |
|---:|---|---|---|---|
| **376** | **Cần lưu ý cao (dễ tranh cãi)** | Câu hỏi ghi *"Các khe cắm trên bo mạch chủ được sử dụng để làm gì?"* nhưng một đáp án sai lại là *"Để lắp RAM."* Thực tế trên bo mạch chủ có cả **khe RAM (memory slots)** và **khe mở rộng (expansion slots)**. Câu hỏi dịch thiếu chữ "mở rộng". | `Để lắp các card mở rộng (adapter cards).` | Nên sửa câu hỏi ở nguồn xlsx thành: *"Các khe cắm mở rộng (expansion slots) trên bo mạch chủ được sử dụng để làm gì?"* |
| **68** | Lưu ý vừa | Câu hỏi dùng cụm *"KHÔNG liên quan trực tiếp đến các thành phần bên trong CPU"*. Bước Store ghi kết quả ra bộ nhớ (RAM) khiến sinh viên dễ phân vân dù theo sách Control Unit vẫn điều phối bước này. | `Không có bước nào, tất cả đều liên quan đến các thành phần của CPU.` | Đã giải thích thẳng điểm này ở Bước 4 màn Stepper và lời giải Quiz Bài 2. |
| **226** | Diễn đạt dịch thuật | Dịch *"magnetic charges"* thành `"điện tích từ"` (không chuẩn thuật ngữ vật lý tiếng Việt). | `Magnetoresistive RAM (MRAM)` | Nên đổi thành *"từ tính / trạng thái từ"* ở bản ngân hàng tiếp theo. |
| **277** | Diễn đạt | Hỏi *"Đơn vị đo thời gian nào sau đây là nhanh nhất?"* — đơn vị thời gian nên hỏi *"nhỏ nhất / ngắn nhất"* (thời gian truy cập càng ngắn thì máy càng nhanh). | `Picosecond` | Có thể giữ hoặc chỉnh từ *"nhanh nhất"* thành *"ngắn nhất"*. |

- **Trùng lặp nội dung nhẹ**: **STT 180** (*1 GB xấp xỉ bao nhiêu byte?*) và **STT 343** (*Khoảng 1 tỷ byte được gọi là gì?*) kiểm tra cùng một mốc dung lượng theo 2 chiều. Điều này vẫn hữu ích khi luyện thi nên không phải lỗi, chỉ ghi nhận để giảng viên biết.
