# Handover: Khóa học tương tác "Tổng quan CNTT" (HSB2005)

> Tài liệu bàn giao cho model tiếp theo. Đọc hết file trước khi làm. Trả lời người dùng bằng **tiếng Việt**.
> Ngày chốt: 08/12/2026. Thư mục dự án: `D:\HSB`.

## 0. Việc cần làm (TL;DR)

Xây **chương mẫu: Chương 2 (System Unit)** của một khóa học tương tác cho môn *Tổng quan CNTT*. Lấy cảm hứng *triết lý* từ Quán Mây, nhưng làm site **riêng và nhẹ**. Mục tiêu là kiểm chứng cách visualize trước khi nhân rộng ra 12 nhóm chương.

Trước khi viết code, chạy **vòng grill 2** (mục 5) với người dùng. Bạn chỉ được tự quyết những câu người dùng giao lại.

---

## 1. Tài liệu đầu vào (đều nằm trong `D:\HSB\.asset`)

| File | Nội dung | Cách dùng |
|---|---|---|
| `cntt hsb/416-cau-hoi-cntt.xlsx` | 416 câu trắc nghiệm, 1 sheet. Cột: `STT`, `Chương / Session`, `Độ khó` (Dễ/Trung bình/Khó), `Câu hỏi`, `Đáp án đúng`, `Đáp án sai 1–3`, `Lí do / Lời giải (Pinpoint)` | **Nguồn sự thật** về phạm vi môn và là thước đo kết quả. Ô dùng `inlineStr`, nên `openpyxl` chưa được cài. Có thể giải nén xlsx rồi parse XML, nhớ chạy `python -X utf8` |
| `cntt hsb/Discovering-Computers-Complete-chuong-mau-Input.pdf` | Chương mẫu *Input* của Shelly & Vermaat (53 trang) | Tham khảo hình minh họa và khái niệm. **Không chép nguyên văn** (bản quyền), chỉ diễn giải lại |
| `cntt hsb/nguon-sach-tham-khao.md` | Nguồn sách khớp với bộ câu: *Discovering Computers* (Shelly & Vermaat, 2012) | Ngữ cảnh |
| `quán mây rea/quan-may-bao-cao-rea.md` | Phân tích Quán Mây: 56 học phần, 10 tập tương tác, 3 vụ tổng hợp | Tham chiếu cơ chế học |
| `quán mây rea/quan-may-huong-dan-cho-model.md` | Hướng dẫn REA và vị trí code của Quán Mây | Chỉ đọc khi cần soi chi tiết cơ chế |

Trang tham khảo: https://www.programmingedu.io.vn/quan-may?ds=1

### Phân bố 416 câu

| Nhóm | Chủ đề (theo cột Pinpoint) | Số câu |
|---|---|---:|
| Chương 1 | Giới thiệu máy tính, data và information, các thành phần | 31 |
| Chương 2 | System Unit: CPU, bộ nhớ, biểu diễn dữ liệu | 36 |
| Chương 3 | Input và Output | 31 |
| Chương 4 | Phần mềm ứng dụng (shareware, software suite…) | 27 |
| Chương 5 | Truyền thông và Mạng (LAN, client/server, TCP/IP) | 39 |
| Chương 6 | Hệ điều hành | 37 |
| Chương 7 | Lưu trữ (HDD, SSD, cloud) | 27 |
| Chương 8 | Bảo mật (virus, antivirus, truy cập trái phép) | 49 |
| Chương 9 | Cơ sở dữ liệu (hierarchy of data, validation) | 31 |
| Chương 10 | Enterprise computing, data warehouse, ảo hóa, cloud | 38 |
| Chương 11 | Đổi cơ số (thập phân, nhị phân, bát phân, thập lục phân) | 31 |
| Hot Topics | Green IT, Industry 4.0, APT, Zero Trust, AI, IoT | 39 |
| **Tổng** | Dễ 140 · Trung bình 170 · Khó 106 | **416** |

### Chủ đề của Chương 2 (chương mẫu), rút từ Pinpoint

System Unit, motherboard (Hình 6), computer chip · Processor: control unit, ALU · Machine cycle (Hình 7) · System clock · Biểu diễn dữ liệu: bit, byte, hệ nhị phân, ASCII, chữ cái ↔ nhị phân (Hình 9) · Memory: volatile và nonvolatile, RAM (DRAM, SRAM, MRAM), ROM, CMOS, flash · Cache (các cấp) · **Bảng memory sizes (4 câu)** · **Memory access times (3 câu)** · Ports · Buses.

---

## 2. Quyết định đã chốt (người dùng đã đồng ý tất cả)

| # | Quyết định | Hệ quả thiết kế |
|---|---|---|
| D1 | **Người học**: sinh viên năm 1 HSB không chuyên CNTT, mới bắt đầu | Ưu tiên trực giác và ẩn dụ đời thường, không đi vào chi tiết kỹ thuật sâu. Thuật ngữ tiếng Anh giữ trong ngoặc, giống bộ câu hỏi |
| D2 | **Thước đo**: ngân hàng 416 câu. Visual giúp *hiểu*, trắc nghiệm giúp *kiểm tra* | Mỗi bài kết thúc bằng các câu lấy từ đúng chương đó. Mỗi bài phải **ánh xạ tới STT câu** mà nó chuẩn bị cho người học |
| D3 | **Site riêng, nhẹ**. Mượn triết lý Quán Mây (kể chuyện → dự đoán → thao tác → tổng kết → ghép khái niệm), **không mượn code** | Không dùng Pyodide, SQL worker hay hệ 22 file JS |
| D4 | **Điện thoại trước** (khoảng 375px) | Mọi tương tác làm được bằng một ngón cái: chạm, vuốt, kéo ngắn. Không cần hover, không gõ phím (Ch11 có thể cho nhập số bằng bàn phím số) |
| D5 | **Nhẹ cả hai nghĩa**: kỹ thuật và nhận thức | Ràng buộc cứng: mỗi bài ≤ ~150KB. Dùng HTML/CSS/SVG thuần với JS vanilla, không framework, không video. Animation chỉ dùng CSS. Mỗi màn ≤ 1 khái niệm, ≤ ~40 chữ. Màu dịu, tương phản đạt WCAG AA, tôn trọng `prefers-reduced-motion` |
| D6 | **Bài ngắn 5–8 phút**, mỗi bài 1 chủ đề con | Mỗi chương 3–5 bài, cả môn khoảng 40–50 bài |
| D7 | **Làm 1 chương mẫu trước: Chương 2** | Chỉ nhân rộng sau khi người dùng duyệt chương mẫu |
| D8 | **Model viết code. Nội dung tách ra file dữ liệu** (JSON hoặc Markdown) | Người không biết code (giảng viên) phải sửa được lời dẫn, câu hỏi, đáp án mà không đụng JS |

---

## 3. Nguyên tắc visualize (đề xuất, cần xác nhận ở vòng 2)

Môn này **chủ yếu là khái niệm, định nghĩa và phân loại**, khác Quán Mây vốn thiên về mô phỏng. Vì vậy chọn kiểu tương tác theo **loại kiến thức**:

| Loại kiến thức | Kiểu tương tác gợi ý | Ví dụ ở Ch2 |
|---|---|---|
| Thành phần và vị trí | Sơ đồ SVG chạm để mở từng bộ phận | Motherboard: chạm vào CPU, RAM, khe cắm, port |
| Quy trình hoặc chu trình | Bấm "bước tiếp" để chạy animation từng bước | Machine cycle: fetch → decode → execute → store |
| So sánh hoặc phân loại | Kéo thẻ vào 2–3 cột | Volatile hay nonvolatile, DRAM hay SRAM, RAM hay ROM |
| Thang đo và độ lớn | Thanh trượt hoặc thang so sánh trực quan | Memory sizes (KB → TB), access times (ns và ms) |
| Biến đổi | Bật tắt từng bit và xem kết quả đổi ngay | 8 công tắc → 1 byte → chữ ASCII |
| Định nghĩa thuần | Thẻ lật và ghép cặp thuật ngữ với nghĩa | Bus, port, CMOS |

Khung một bài (rút gọn từ Quán Mây): **Câu chuyện mở (1 màn) → Dự đoán (1 câu) → Thao tác (1–3 màn) → Đúc kết (1 màn) → 3–5 câu trắc nghiệm từ ngân hàng → Ghép 3 cặp khái niệm.**

---

## 4. Ràng buộc và lưu ý

- **Bản quyền**: diễn giải lại nội dung sách, không chép đoạn văn hoặc hình gốc. Hình minh họa tự vẽ bằng SVG.
- **Câu trắc nghiệm** lấy từ xlsx. Xáo thứ tự đáp án. Phần giải thích hiển thị từ cột Pinpoint, viết lại cho dễ hiểu.
- Nếu đáp án trong xlsx có vẻ sai, **không tự sửa**: ghi vào danh sách báo cáo cho người dùng.
- Kết thúc mỗi giai đoạn: kiểm tra ở viewport 375px (light và dark), đo dung lượng từng bài, báo cáo trung thực phần chưa kiểm chứng.
- Skill đã cài trong `D:\HSB\.agents\skills`: `grilling`, `grill-with-docs`, `domain-modeling`. Khi thuật ngữ được chốt, ghi vào `D:\HSB\GLOSSARY.md`. ADR để trong `D:\HSB\docs/adr/` (chỉ tạo khi quyết định khó đảo ngược).

---

## 5. Vòng grill 2: câu hỏi còn mở (hỏi người dùng trước khi code)

Dùng skill `grilling`: hỏi cả vòng một lượt, đánh số, mỗi câu kèm khuyến nghị, và đặt câu sao cho "yes" nghĩa là chấp nhận khuyến nghị.

1. **Ẩn dụ xuyên suốt**: Có dùng một câu chuyện chung cho cả môn không? Ví dụ: "lắp và vận hành bộ máy tính cho một quán nhỏ", mỗi chương là một việc cần làm.
   ➡️ Có. Một bối cảnh đời thường, nhân vật cố định, mỗi chương là một "ca" mới.
2. **Bảng nguyên tắc visualize ở mục 3**: Có duyệt làm chuẩn không?
   ➡️ Có.
3. **Danh sách bài của Ch2**: Đề xuất 4 bài: (a) Bên trong thùng máy: motherboard, chip, port, bus · (b) CPU làm việc: control unit, ALU, machine cycle, clock · (c) Máy tính đếm bằng 0 và 1: bit, byte, ASCII · (d) Bộ nhớ: RAM/ROM/cache/flash, volatile, sizes, access times.
   ➡️ Duyệt 4 bài này.
4. **Tiến độ và ôn tập**: Lưu tiến độ trong `localStorage` (không cần tài khoản), có ôn lại câu sai sau 1, 3 và 7 ngày?
   ➡️ Có, chưa cần đăng nhập.
5. **Chế độ luyện thi riêng**: Ngoài các bài học, có thêm trang "luyện 416 câu" lọc theo chương và độ khó?
   ➡️ Có nhưng để sau chương mẫu.
6. **Hosting**: Chạy tĩnh (GitHub Pages, Netlify, hoặc gắn vào Programming EDU)? Người dùng có domain hoặc hosting sẵn không?
   ➡️ Site tĩnh. Hỏi người dùng nơi deploy.
7. **Giao diện**: Có bộ nhận diện (màu, font) bắt buộc của HSB hoặc Programming EDU không?
   ➡️ Không bắt buộc. Dùng bảng màu dịu riêng.
8. **Gamification**: Có giữ sao, điểm như Quán Mây không, hay chỉ cần thanh tiến độ?
   ➡️ Chỉ thanh tiến độ và % đúng mỗi chương, để giữ cảm giác "nhẹ".

---

## 6. Sản phẩm bàn giao của giai đoạn chương mẫu

```
D:\HSB\site\
├── index.html            # trang chủ: danh sách chương, chỉ Ch2 mở
├── lesson.html           # 1 trình phát bài, đọc dữ liệu theo ?id=
├── assets/ (css, js ≤ vài chục KB, svg)
└── content/
    ├── questions.json    # 416 câu chuyển từ xlsx (có STT, chương, độ khó)
    └── ch2/
        ├── 01-ben-trong-thung-may.json
        └── ...
```

Tiêu chí xong:
- [ ] Đủ 4 bài Ch2 chạy được trên điện thoại.
- [ ] Mỗi bài ≤ 150KB và 5–8 phút.
- [ ] Mỗi bài ghi các STT câu mà nó bao phủ. Cộng lại phủ ≥ 90% trong 36 câu Ch2.
- [ ] Sửa được nội dung bằng file JSON hoặc MD, không cần đụng code.
- [ ] Đã kiểm tra ở 375px (sáng và tối) và báo cáo trung thực những gì chưa kiểm chứng.
