# Handover v3 (Nửa 2): Khóa học tương tác "Tổng quan CNTT" (HSB2005)

> **Mục tiêu tài liệu:** Chia đôi khối lượng xây dựng bản độc lập **`D:\HSB\site-v3`** (trọn bộ 12 nhóm = 416 câu) thành 2 nửa độc lập **50/50** không xung đột file. Tài liệu này giao trọn vẹn **Nửa 2 (215/416 câu + trang Luyện thi 416 câu + kiểm chứng tổng)** cho phiên/model tiếp theo.
> **Ngôn ngữ giao tiếp với người dùng:** Luôn trả lời bằng **tiếng Việt**.
> **Ngày chốt:** 08/12/2026 · **Thư mục dự án:** `D:\HSB`.

---

## 0. TL;DR — Chia việc 50/50 & Quy tắc không đụng file

| Nửa | Phạm vi nội dung | Số câu | Đầu ra chính | Quyền sở hữu file trong `D:\HSB\site-v3` |
|---|---|---:|---|---|
| **Nửa 1** *(phiên chính)* | Khung nền `site-v3` + 6 nhóm đầu (`ch1`–`ch6`) | **201** | `index.html`, `lesson.html`, `styles.css`, `app.js`, `lesson-player.js`, `iso-runtime.js`, bài học `ch1`–`ch6` (~20 bài) | Toàn bộ khung lõi + `content/ch1`..`ch6` + `content/chapters/ch1`..`ch6.json` + `assets/packs/pack-ch1..ch6-*.js` |
| **Nửa 2** *(bàn giao này)* | 6 nhóm sau (`ch7`–`ch11` + `hot-topics`) + Trang Luyện thi 416 câu + Kiểm chứng tổng | **215** | Bài học `ch7`–`ch11` & `hot-topics` (~20 bài), **6–8 cỗ máy isometric `anatomy`**, `practice.html` + `assets/practice.js`, kiểm chứng đủ **416/416 câu** | `content/ch7`..`ch11` + `content/hot-topics` + `content/chapters/ch7`..`hot-topics.json` + `assets/packs/pack-ch7..hot-topics-*.js` + `practice.html` + `assets/practice.js` + `content/audit-nua-2.md` |

> [!CAUTION]
> **TUYỆT ĐỐI KHÔNG SỬA** bất kỳ file nào trong `D:\HSB\site` (bản v1 độc lập, cổng `8000`) và `D:\HSB\site-v2` (bản v2 độc lập, cổng `8001`). Mọi thay đổi của đợt này chỉ ghi vào **`D:\HSB\site-v3`** (chạy cổng `8002`) và cập nhật bổ sung `D:\HSB\GLOSSARY.md` nếu cần.

---

## 1. Tài liệu & tài nguyên bắt buộc đọc trước khi làm

| Tài nguyên | Đường dẫn / URL | Vai trò |
|---|---|---|
| Handover gốc (D1–D8) | `D:\HSB\HANDOVER-tong-quan-cntt-interactive.md` | Nguồn gốc các quyết định D1–D8 và ràng buộc nền |
| Ngân hàng 416 câu đã parse sạch | `D:\HSB\site\content\questions.json` | Nguồn sự thật 416 câu (UTF-8, đã kiểm chứng khớp byte-for-byte với `D:\HSB\.asset\cntt hsb\416-cau-hoi-cntt.xlsx`). **Không tự sửa đáp án** |
| Script trích xuất câu hỏi | `D:\HSB\scripts\extract_questions.py` | Tham khảo/mở rộng để xuất `questions-ch7.json` … `questions-hot-topics.json` |
| Bản v2 tham chiếu kiến trúc UI | `D:\HSB\site-v2\` (`styles.css`, `lesson-player.js`, `pack-ch2-01..03.js`) | Mẫu thực tế cho `taste-skill` + `humanizer` + contract `window.HSB_MODELS` |
| Bảng thuật ngữ miền | `D:\HSB\GLOSSARY.md` & `D:\HSB\.agents\skills\domain-modeling\GLOSSARY-FORMAT.md` | Chuẩn hóa thuật ngữ tiếng Việt + tiếng Anh trong ngoặc |
| Skill **`wheresryan22/anatomy`** | `https://github.com/wheresryan22/anatomy.git` *(bản đã clone sẵn có thể đọc tại `C:\Users\HOME\.gemini\antigravity\brain\d73deba9-a4ba-4afe-b376-1fb608b8bb29\scratch\anatomy` hoặc clone mới vào scratch riêng)* | Đọc bắt buộc `SKILL.md`, `kit/iso-kit.mjs`, `kit/iso.css`, `kit/audit.mjs`, `scripts/lines.mjs` |
| Skill **`Leonxlnx/taste-skill`** | `https://github.com/Leonxlnx/taste-skill.git` | Chuẩn thẩm mỹ editorial, chống lỗi giao diện AI khuôn mẫu |
| Skill **`blader/humanizer`** | `https://github.com/blader/humanizer.git` | Quy tắc rút gọn chữ, xóa giọng AI |

---

## 2. Toàn bộ quyết định đã chốt (KHÔNG hỏi lại người dùng)

### 2.1 Quyết định nền (D1–D8)
- **D1 — Người học:** Sinh viên năm 1 HSB không chuyên CNTT, mới bắt đầu. Ưu tiên trực giác; thuật ngữ tiếng Anh giữ trong ngoặc khớp ngân hàng câu hỏi.
- **D2 — Thước đo:** Ngân hàng **416 câu**. Visual giúp *hiểu*, trắc nghiệm giúp *kiểm tra*. Mỗi bài bắt buộc ghi rõ `coveredStts` và cộng toàn khóa phủ đủ **416/416 câu**.
- **D3 — Site riêng, siêu nhẹ:** Thuần HTML/CSS/SVG + JS vanilla, không framework, không video, animation chỉ dùng CSS (hoặc cập nhật thuộc tính SVG tối giản theo `anatomy`).
- **D4 — Điện thoại trước (`375×812`):** Mọi thao tác làm được bằng **một ngón cái** (vùng chạm ≥ `44×44px`, không dựa vào hover, không kéo thả khó bấm). Riêng **Chương 11 (Đổi cơ số)** cho phép nhập số/chữ thập lục phân bằng bàn phím số tích hợp 1 chạm hoặc `inputmode`.
- **D5 — Nhẹ cả kỹ thuật lẫn nhận thức:** Mỗi bài học **≤ 150 KB** tổng tải; mỗi màn ≤ 1 khái niệm; đạt **WCAG AA (≥ 4.5:1)** ở cả Dark & Light; tôn trọng `prefers-reduced-motion`.
- **D6 — Bài ngắn 5–7 phút:** Chia gọn 3–4 bài/chương, 6–8 màn ngắn mỗi bài.
- **D8 — Tách nội dung khỏi code:** Toàn bộ lời dẫn, câu hỏi, đáp án, giải thích nằm trong file JSON để người không biết code sửa được.

### 2.2 7 quyết định mới chốt ở vòng `/grill-me` v3
1. **Phạm vi toàn môn:** Làm trọn **12/12 nhóm** (Chương 1–11 + Hot Topics = **416/416 câu**).
2. **Mức độ áp dụng `wheresryan22/anatomy`:** Dùng lõi `iso-kit` (bóng 4 tông `lo / mid / hi / lit`, painter's order, khung bản vẽ kỹ thuật `Fig n` + tiêu đề + gợi ý thao tác + live readout `tabular-nums`). Mỗi chương có **1–2 cỗ máy isometric 3D cơ khí làm tâm điểm (40–80 chi tiết thật, có bộ phận chuyển động)**; các màn còn lại dùng widget tương tác gọn cùng tông bản vẽ kỹ thuật để giữ **≤ 150 KB/bài**.
3. **Cấu trúc khóa học & Luyện thi:** Chia **3–4 bài/chương** (~40 bài tổng, 6–8 màn ngắn/bài) + **trang Luyện thi 416 câu riêng (`practice.html`)** lọc theo chương, độ khó và câu hay sai.
4. **Thẩm mỹ kết hợp `taste-skill` + `anatomy`:** Giữ nền mở thoáng (không card chồng card), **Obsidian Dark** (`#0B0D0E` / `#131619`, mặc định) và **Warm Paper Light** (`#FAF9F5` / `#FFFFFF`), cỗ máy isometric dùng 4 tông kỹ thuật kèm đúng **2 màu tín hiệu xanh lá (đúng/chạy) và đỏ (lỗi/nhiễu)**.
5. **Bỏ nhân vật Minh:** Không lặp lại bối cảnh "Quán Cà Phê Sách của Minh". Mỗi bài mở thẳng vào **tình huống đời thường ngắn gọn** và cỗ máy tương tác.
6. **Giọng văn chuẩn `humanizer`:** Cắt tối đa chữ thừa (**15–25 từ/màn**, tối đa 2 câu), **0 dấu `!`**, **0 em-dash `—`**, **0 từ hype** (*"cực kỳ thú vị", "tuyệt vời"*), không lặp câu khuôn mẫu.
7. **Thư mục & kiểm chứng độc lập:** Toàn bộ v3 nằm tại **`D:\HSB\site-v3`**, chạy server cục bộ `Cache-Control: no-store` trên cổng **`8002`**, tách `localStorage` bằng prefix `hsb2005.v3.*`.

---

## 3. Kiến trúc thư mục & Contract giao tiếp giữa Nửa 1 và Nửa 2

```text
D:\HSB\site-v3\
├── index.html                        # [Nửa 1] Trang chủ đọc manifest từng chương + nút mở practice.html
├── lesson.html                       # [Nửa 1] Trình phát bài dùng chung (?id=ch7/01-...)
├── practice.html                     # [Nửa 2] Trang Luyện thi 416 câu (lọc chương, độ khó, ôn câu sai)
├── assets/
│   ├── styles.css                    # [Nửa 1] CSS chung Obsidian Dark / Warm Paper Light + iso plate CSS
│   ├── iso-runtime.js                # [Nửa 1] Lõi isometric gọn trích từ anatomy/kit/iso-kit.mjs
│   ├── app.js                        # [Nửa 1] Trang chủ nạp content/chapters/*.json
│   ├── lesson-player.js              # [Nửa 1] Nạp động assets/packs/pack-<chapterKey>-<nn>.js
│   ├── practice.js                   # [Nửa 2] Logic lọc, trộn đề, chấm điểm, hẹn ôn 1/3/7 ngày cho 416 câu
│   └── packs/
│       ├── pack-ch1-01.js ...        # [Nửa 1]
│       ├── pack-ch7-01.js ...        # [Nửa 2] Gói cỗ máy isometric + widget tương tác cho ch7..hot-topics
│       └── pack-hot-topics-03.js     # [Nửa 2]
└── content/
    ├── questions.json                # [Dùng chung] Copy nguyên 416 câu từ D:\HSB\site\content\questions.json
    ├── questions-ch1.json ...        # [Nửa 1]
    ├── questions-ch7.json            # [Nửa 2] 27 câu Ch7 (~15 KB)
    ├── questions-ch8.json            # [Nửa 2] 49 câu Ch8 (~27 KB)
    ├── questions-ch9.json            # [Nửa 2] 31 câu Ch9 (~18 KB)
    ├── questions-ch10.json           # [Nửa 2] 38 câu Ch10 (~22 KB)
    ├── questions-ch11.json           # [Nửa 2] 31 câu Ch11 (~16 KB)
    ├── questions-hot-topics.json     # [Nửa 2] 39 câu Hot Topics (~23 KB)
    ├── chapters/
    │   ├── ch1.json ... ch6.json     # [Nửa 1]
    │   ├── ch7.json                  # [Nửa 2] Manifest chương 7 (để index.html tự mở khóa không sửa app.js)
    │   ├── ch8.json ... ch11.json    # [Nửa 2]
    │   └── hot-topics.json           # [Nửa 2]
    ├── ch7/ ... ch11/ ... hot-topics/# [Nửa 2] JSON từng bài học (01-*.json .. 04-*.json)
    └── audit-nua-2.md                # [Nửa 2] Bảng phủ 215/215 STT + báo cáo đáp án nghi sai (không tự sửa)
```

> [!IMPORTANT]
> **Kiểm tra trạng thái đầu phiên trước khi code:**
> - Nếu Nửa 1 đã tạo xong khung nền trong `D:\HSB\site-v3\` (`styles.css`, `iso-runtime.js`, `lesson-player.js`, `index.html`, `app.js`), **đọc ngay các file đó** để khớp chính xác tên class CSS, hàm của `iso-runtime.js` và schema manifest mà Nửa 1 đang dùng.
> - Nếu `D:\HSB\site-v3\` chưa có khung nền (chạy song song trước khi Nửa 1 xong), Nửa 2 vẫn tạo trước toàn bộ `content/questions-ch7..hot-topics.json`, `content/ch7..hot-topics/*.json`, `content/chapters/ch7..hot-topics.json`, `assets/packs/pack-ch7..hot-topics-*.js`, và `practice.html` + `assets/practice.js` tuân thủ đúng contract bên dưới để khi Nửa 1 hoàn tất là khớp ngay.

### 3.1 Contract `content/chapters/<chapterKey>.json`
```json
{
  "key": "ch7",
  "order": 7,
  "title": "Chương 7 · Lưu trữ",
  "subtitle": "HDD, SSD, thẻ nhớ, băng từ và lưu trữ đám mây",
  "questionCount": 27,
  "questionsFile": "content/questions-ch7.json",
  "lessons": [
    {
      "id": "ch7/01-dia-cung-va-ssd",
      "number": 1,
      "title": "Đĩa cứng, đĩa quang và SSD",
      "subtitle": "Cơ chế ghi từ, tia laser và bộ nhớ flash",
      "estimatedMinutes": 6,
      "coveredStts": [25, 26, 57, 112, 185, 240, 260, 337, 359]
    }
  ]
}
```

### 3.2 Contract `window.HSB_MODELS` & Khung `anatomy` Plate
- Mỗi gói `assets/packs/pack-<chapterKey>-<nn>.js` tự đăng ký vào:
  - `window.HSB_MODELS = window.HSB_MODELS || {};`
  - `window.HSB_MODELS['<model-id>'] = function (container, ctx) { /* ctx: { screen, solved, onSolved } */ };`
- Mọi cỗ máy isometric **`anatomy`** phải hiển thị trong khung kỹ thuật chuẩn:
  - Góc trên trái: `FIG 07.1` (`font-variant-numeric: tabular-nums`, monospace).
  - Góc trên phải: tên ngắn của cỗ máy (vd `HDD vs SSD Rig`).
  - Giữa: SVG isometric 4 tông (`lo / mid / hi / lit` + xanh lá/đỏ tín hiệu), dựng từ `iso-runtime.js` / `iso-kit.mjs`, **không vẽ hộp chữ nhật gắn nhãn thay vật thể**, mọi đường nét khép/kết thúc trên bề mặt hoặc điểm neo (kiểm tra bằng `anatomy/scripts/lines.mjs` nếu xuất trang kiểm thử).
  - Góc dưới trái: gợi ý thao tác 1 dòng (vd `Chạm chuyển đầu đọc hoặc đổi sang SSD`).
  - Góc dưới phải: **live readout** nối trực tiếp với mô hình toán/trạng thái bên trong (vd `12.4 ms · 7200 RPM` ↔ `0.08 ms · 0 bộ phận quay`).
- Dùng chung các class tương tác 1 ngón cái: `.im-wrap`, `.im-stage`, `.im-controls`, `.im-pills`, `.im-pill` (`.is-active` / `.is-good` / `.is-danger`), `.im-btn`, `.im-checklist`, `.im-step.is-done`, `.im-feedback` (`.is-ok` / `.is-err` / `.is-info`). Mọi nút ≥ `44×44px`.

### 3.3 Schema JSON mỗi bài (6–8 màn ngắn/bài)
```json
{
  "id": "ch7/01-dia-cung-va-ssd",
  "chapter": "ch7",
  "chapterTitle": "Chương 7: Lưu trữ",
  "lessonNumber": 1,
  "title": "Đĩa cứng, đĩa quang và SSD",
  "subtitle": "Cơ chế ghi từ, tia laser và flash",
  "estimatedMinutes": 6,
  "coveredStts": [25, 26, 57, 112, 185, 240, 260, 337, 359],
  "questionsSource": "content/questions-ch7.json",
  "nextLessonId": "ch7/02-flash-the-nho-va-bang-tu",
  "screens": [
    { "id": "intro", "type": "concept", "badge": "TÌNH HUỐNG", "title": "...", "body": "15–25 từ", "interactiveModel": "hdd-ssd-rig", "termReveal": { "label": "...", "term": "...", "note": "..." } },
    { "id": "fix-1", "type": "naive-fail", "badge": "THỬ PHÁ & SỬA", "title": "...", "interactiveModel": "...", "naiveText": "...", "fixText": "...", "termName": "..." },
    { "id": "takeaway", "type": "takeaway", "badge": "ĐÚC KẾT", "title": "...", "keyIdea": "...", "mantra": "3 từ.", "points": ["...", "...", "..."], "bridge": "..." },
    { "id": "quiz", "type": "quiz", "badge": "KIỂM TRA", "title": "...", "questionStts": [/* toàn bộ hoặc nhóm chính của coveredStts */], "customExplanations": { "<stt>": { "whyRight": "10–15 từ", "distractors": "10–15 từ" } } },
    { "id": "match", "type": "match-pairs", "badge": "CHỐT KHÁI NIỆM", "title": "...", "instruction": "...", "pairs": [/* 3 cặp */] }
  ]
}
```
> **Lưu ý độ phủ Quiz:** Để toàn bộ 215 câu của Nửa 2 đều có thể luyện trong bài học lẫn trang `practice.html`, gán **100% STT của 6 chương sau** vào `coveredStts` (không bỏ sót, không trùng lặp giữa các bài) và đưa tối thiểu **6–10 câu tiêu biểu** (hoặc toàn bộ `coveredStts` nếu ≤ 10 câu) vào `questionStts` của từng bài, kèm `customExplanations` gọn chuẩn `humanizer`.

### 3.4 Key `localStorage` dùng chung toàn `site-v3`
- `hsb2005.v3.theme`: `'dark'` | `'light'` (mặc định `'dark'`).
- `hsb2005.v3.progress`: `{ lessons: { "<lessonId>": { completed: true, correct: 6, total: 7, updatedAt: ISO } } }`.
- `hsb2005.v3.review`: `{ "<stt>": { intervalDays: 1|3|7, nextDue: YYYY-MM-DD, wrongCount: n, lastSeen: ISO } }` (câu sai ở cả `lesson.html` lẫn `practice.html` đều ghi chung vào đây).

---

## 4. Kế hoạch chi tiết 6 nhóm chương của Nửa 2 (215 câu · 20 bài)

Mỗi chương dưới đây đã đối chiếu trực tiếp từ `D:\HSB\site\content\questions.json` (cột `pinpoint`).

### Chương 7 · Lưu trữ (`ch7` — 27 câu → 3 bài)
- **Tất cả 27 STT:** `25, 26, 27, 57, 112, 113, 114, 160, 161, 185, 196, 207, 218, 240, 241, 260, 271, 282, 293, 304, 315, 326, 337, 348, 359, 370, 381`.
- **Chia 3 bài:**
  1. `01-o-cung-ssd-dia-quang` (9 câu): Storage, Hard Disks, External/Removable HDD, SSD, Optical disc, đơn vị dung lượng (`25, 26, 57, 112, 185, 240, 260, 337, 359`).
  2. `02-flash-the-tu-va-bang-tu` (9 câu): USB Flash, Memory cards, Magnetic Stripe vs Smart Cards, RFID, Tape (`113, 114, 160, 161, 196, 218, 315, 348, 370`).
  3. `03-dam-may-doanh-nghiep-tuoi-tho` (9 câu): Cloud Storage, Enterprise Storage, Microfilm/Microfiche, Media Life Expectancies, an toàn dữ liệu (`27, 207, 241, 271, 282, 293, 304, 326, 381`).
- **Cỗ máy isometric `anatomy` tâm điểm (1–2 máy):**
  - `FIG 07.1 — HDD vs SSD Cutaway Rig`: Cụm đĩa từ quay trên trục có cần đọc cơ khí di chuyển theo rãnh + cảm biến rung lắc đặt cạnh khối mảng chip SSD cố định (chạm kích hoạt tìm tệp hoặc gây rung để so độ trễ `ms` và rủi ro va đập).
  - `FIG 07.2 — Tape Reel vs Random-Access Shelf` (hoặc thanh tuổi thọ *Media Life Expectancies* so trực quan từ 5 năm → 100 năm của đĩa quang, băng từ, microfilm).

### Chương 8 · Bảo mật (`ch8` — 49 câu → 4 bài)
- **Chia 4 bài (phủ đủ 49/49 STT trong `questions-ch8.json`):**
  1. `01-ma-doc-va-phong-ve`: Computer Security Risks, tội phạm mạng, Virus, Worm, Trojan, Rootkit, Virus signature, Antivirus.
  2. `02-tan-cong-mang-va-tuong-lua`: Botnets, Zombie, DoS, Spoofing, Back Doors, Firewall & Personal Firewall, Wireless Security.
  3. `03-quyen-truy-cap-ma-hoa-sao-luu`: Unauthorized Access, Access Control, IAM, Authentication/PIN, Encryption, Digital Certificate, Backing Up, System Failure, Hardware/Software Theft, Digital Forensics.
  4. `04-quyen-rieng-tu-va-dao-duc`: Cookies, Spyware, Adware, Spam, Phishing, Pharming, Social Engineering, Employee Monitoring, Intellectual Property Rights, Green Computing.
- **Cỗ máy isometric `anatomy` tâm điểm (2 máy):**
  - `FIG 08.1 — Pin-Tumbler IAM Lock & Packet Gate`: Ổ khóa chốt cơ khí nhiều tầng (mật khẩu + PIN + chứng chỉ số: chốt khớp đúng độ cao mới xoay trục mở khóa) kết hợp cửa chắn tường lửa lọc gói tin hợp lệ/độc hại (readout: `3/3 chốt khớp` / `Chặn 4 gói DoS`).
  - `FIG 08.2 — Encryption Cipher Wheel & Backup Vault`: Bánh răng mã hóa chuyển bản rõ thành bản mã trên đường truyền + két sao lưu độc lập khôi phục dữ liệu sau khi thử bấm "Hỏng ổ cứng".

### Chương 9 · Cơ sở dữ liệu (`ch9` — 31 câu → 3 bài)
- **Chia 3 bài (phủ đủ 31/31 STT trong `questions-ch9.json`):**
  1. `01-phan-cap-va-chat-luong-du-lieu`: Databases/Data/Information, Data Integrity, Qualities of Valuable Information, Hierarchy of Data (Bit → Byte → Field → Record → File → Database).
  2. `02-he-quan-tri-va-csdl-quan-he`: File Processing vs Databases (dư thừa/cô lập dữ liệu), DBMS, Relational Databases (Primary key/Foreign key), File Retrieval & Maintenance, Backup & Recovery.
  3. `03-kiem-dinh-du-lieu-va-quan-tri`: Validating Data (Range, Alphabetic/Numeric, Completeness, Consistency check, Check digit), phân biệt vai trò DA (Database Analyst) và DBA (Database Administrator).
- **Cỗ máy isometric `anatomy` tâm điểm (1–2 máy):**
  - `FIG 09.1 — Isometric Layered Filing Cabinet`: Tủ ngăn kéo nhiều tầng kéo trượt ra từng cấp `Database → File (Bảng) → Record (Hàng) → Field (Ô) → Byte`, đối chiếu trực tiếp cách lưu tệp rời gây trùng lặp vs 1 bảng quan hệ liên kết khóa.
  - `FIG 09.2 — Mechanical Data Validation Gate`: Băng chuyền đẩy mẫu dữ liệu qua 5 cửa kiểm định cơ khí (Range / Completeness / Consistency / Check digit) — mẫu sai bị gạt sang máng đỏ kèm lý do.

### Chương 10 · Enterprise Computing & Cloud (`ch10` — 38 câu → 4 bài)
- **Chia 4 bài (phủ đủ 38/38 STT trong `questions-ch10.json`):**
  1. `01-doanh-nghiep-va-he-thong-chuc-nang`: Enterprise Computing, SMB, cách nhà quản lý dùng thông tin, Marketing/Sales/Distribution/OIS, Information Systems trong doanh nghiệp.
  2. `02-san-xuat-va-ho-tro-quyet-dinh`: MRP, CIM, Quality Control, phân biệt TPS / MIS / DSS / Expert System, ERP, CMS.
  3. `03-cong-nghe-toan-doanh-nghiep`: Data Warehouses, Portals, Workflow, Extranets, VPN.
  4. `04-ao-hoa-dam-may-va-chuyen-doi-so`: Virtualization, Grid Computing, Cloud Computing (IaaS / PaaS / SaaS), Digital Transformation & Industry 4.0.
- **Cỗ máy isometric `anatomy` tâm điểm (1–2 máy):**
  - `FIG 10.1 — Multi-Tier Enterprise Tower`: Tháp 4 tầng cơ khí `TPS (Giao dịch) → MIS (Báo cáo) → DSS (Phân tích) → EIS/Expert System`, bấm nạp 1 đơn hàng để thấy dữ liệu lọc dần lên từng tầng quản lý.
  - `FIG 10.2 — Hypervisor & Cloud Stack Rig`: Khung máy chủ vật lý tách thành các khoang ảo hóa (Virtualization) và chuyển đổi 3 nấc tách lớp quản trị **`IaaS → PaaS → SaaS`** (nhìn rõ phần nào doanh nghiệp tự quản, phần nào nhà cung cấp quản).

### Chương 11 · Đổi cơ số (`ch11` — 31 câu → 3 bài)
- **Tất cả 31 STT:** `386–416` (đã xác nhận 31/31 đáp án toán học chính xác trong `coverage-and-audit.md`).
- **Chia 3 bài:**
  1. `01-co-so-va-thap-phan-nhi-phan` (~11 câu): Khái niệm Cơ số (Radix), phạm vi `2^n − 1`, đếm bit, đổi Thập phân ↔ Nhị phân (`386, 387, 397, 398, 399, 403, 404, 406, 412, 413, 414`).
  2. `02-bat-phan-va-thap-luc-phan` (~10 câu): Giá trị vị trí Octal/Hex, đổi Thập phân ↔ Bát phân (8) và Thập phân ↔ Thập lục phân (16), so sánh Hex (`388, 389, 390, 391, 400, 401, 405, 408, 409, 410, 411, 415` — cân đối 10–11 câu/bài sao cho đủ 31/31 STT).
  3. `03-doi-nhanh-nhom-3-bit-va-4-bit` (~9–10 câu): Đổi nhanh Nhị phân ↔ Bát phân (nhóm 3 bit), Nhị phân ↔ Thập lục phân (nhóm 4 bit), Thập lục phân ↔ Bát phân qua trung gian nhị phân (`392, 393, 394, 395, 396, 402, 407, 416`).
- **Cỗ máy isometric `anatomy` tâm điểm (2 máy — cực hợp với `anatomy`!):**
  - `FIG 11.1 — Mechanical Radix Counter Drum`: Trống bánh số cơ khí isometric có cần gạt chọn cơ số **`Base 2` / `Base 8` / `Base 10` / `Base 16`**, quay bánh số hoặc bấm bàn phím số 1 ngón cái thấy ngay trọng số vị trí (`b^3, b^2, b^1, b^0`) và giá trị thập phân nhảy đồng bộ!
  - `FIG 11.2 — 3-Bit / 4-Bit Grouping Clamp`: Thanh gá cơ khí kẹp chuỗi 12 bit thành từng khung 3 bit (ra Octal) hoặc 4 bit (ra Hex) chỉ bằng 1 cú chạm — biến mẹo đổi cơ số khó nhất thành thao tác trực quan tức thì.

### Nhóm 12 · Hot Topics (`hot-topics` — 39 câu → 3 bài)
- **Chia 3 bài (phủ đủ 39/39 STT trong `questions-hot-topics.json`):**
  1. `01-ai-ml-deep-learning-va-robotics` (~14 câu): AI, phân loại AI, quan hệ AI → ML → Deep Learning, NLP, Computer Vision (Healthcare), Reinforcement Learning (Hình 60), Robotics & Autonomous Systems, ứng dụng AI.
  2. `02-an-ninh-mang-hien-dai` (~12 câu): Cybersecurity, APT, Zero Trust Architecture, DoS, Social Engineering, Network Security, AI-Driven Security, Cybersecurity Regulations, User Awareness Training.
  3. `03-green-it-va-industry-40` (~13 câu): Green IT, Green Data Centers, Sustainable Software, Virtualization cho Green IT, Industry 4.0, IoT, Digital Twins, Cloud vs Edge Computing, AR/VR, Blockchain, Challenges & Opportunities.
- **Cỗ máy isometric `anatomy` tâm điểm (2 máy):**
  - `FIG 12.1 — Zero-Trust Checkpoint Rig`: Cổng kiểm tra nhiều lớp cho mỗi yêu cầu truy cập (bỏ vùng tin cậy ngầm bên trong mạng nội bộ — mọi gói đều phải xác thực danh tính + thiết bị + quyền tối thiểu).
  - `FIG 12.2 — Digital Twin & Edge Sensor Bench`: Mô hình máy thật có cảm biến IoT bên trái nối đồng bộ trực tiếp với bản sao số isometric bên phải; nút chuyển `Cloud` ↔ `Edge` cho thấy độ trễ phản hồi và mức tiêu thụ năng lượng thay đổi ngay.

---

## 5. Đặc tả Trang Luyện thi 416 câu (`practice.html` + `assets/practice.js`)

- **Đường dẫn:** `D:\HSB\site-v3\practice.html` (liên kết từ trang chủ `index.html`).
- **Nguồn dữ liệu:** Tải `content/questions.json` (đủ 416 câu — lưu ý: trang luyện thi tổng được phép tải file 416 câu ~240 KB; chỉ từng bài học trong `lesson.html` mới bị ràng buộc tải `questions-<chapter>.json` để giữ ≤ 150 KB/bài).
- **Tính năng bắt buộc (100% thao tác 1 ngón cái ở 375px):**
  1. **Bộ lọc nhanh:** Chọn 1 hoặc nhiều chương (`Tất cả 12 nhóm` / từng chương `Ch1`..`Hot Topics`), chọn độ khó (`Tất cả` / `Dễ` / `Trung bình` / `Khó`), chế độ **`Chỉ câu đến hạn ôn / từng làm sai`** (đọc từ `hsb2005.v3.review`).
  2. **Chế độ luyện:** `Luyện nhanh 10 câu`, `Tập trung 20 câu`, `Thi thử 40 câu (bấm giờ 30 phút)` hoặc `Tất cả câu khớp bộ lọc`.
  3. **Trải nghiệm làm bài:** Xáo thứ tự câu & xáo ngẫu nhiên 4 đáp án A–D; hiển thị badge `STT # · Chương · Độ khó`; phản hồi đúng/sai bằng cả màu lẫn icon `✓`/`✕`; hiện lời giải từ trường `pinpoint`; tự cập nhật lịch ôn `1 / 3 / 7 ngày` vào `hsb2005.v3.review`.
  4. **Tổng kết phiên:** Tỉ lệ % đúng, bảng phân tích sai theo từng chương, nút **`Làm lại các câu sai`** và nút quay về `index.html`.

---

## 6. Checklist thực hiện & Tiêu chí kiểm chứng (KHÔNG nói "xong" khi chưa tự chạy)

- [ ] **Tách file câu hỏi:** Đã sinh đủ 6 file `content/questions-ch7.json` … `content/questions-hot-topics.json`, đối chiếu 100% khớp `questions.json` (tổng đúng **215 câu**, 0 sửa đáp án gốc).
- [ ] **Phủ 100% STT Nửa 2:** Toàn bộ **215/215 STT** của 6 nhóm sau xuất hiện trong `coveredStts` (không thiếu, không trùng); khi ghép Nửa 1 đạt đủ **416/416 câu**. Ghi danh sách đáp án nghi sai (nếu phát hiện trong Ch7–Hot Topics) vào `content/audit-nua-2.md`, **không tự sửa JSON**.
- [ ] **Giọng văn `humanizer`:** Không còn nhân vật Minh; mọi màn lý thuyết 15–25 từ; **0 dấu `!`**, **0 em-dash `—`**, **0 từ hype**; không chép nguyên văn sách.
- [ ] **Chất lượng `anatomy`:** Có tối thiểu **8 cỗ máy isometric** (1–2 máy/chương) dựng bằng `iso-kit`/`iso-runtime.js` có khung `Fig n` + live readout thật + bộ phận chuyển động; chạy kiểm tra hình học/đầu nét (`lines.mjs` hoặc kiểm tra tự động tương đương) đạt 0 nét lơ lửng, 0 chữ chồng nét.
- [ ] **Ngân sách dung lượng:** Đo từng bài học trong `ch7`–`hot-topics` (HTML + CSS + `iso-runtime.js` + `lesson-player.js` + `pack-*.js` + JSON bài + `questions-<ch>.json`) **≤ 150 KB/bài**.
- [ ] **Kiểm thử trình duyệt thực tế (`375×812`, Dark & Light):**
  - Chạy HTTP server cục bộ (`Cache-Control: no-store`) và kiểm thử Chrome headless trên toàn bộ bài mới + `practice.html`: **0 console error**, **0 HTTP 404**, **0 tràn ngang** (`scrollWidth <= 375`), mọi vùng chạm **≥ 44×44px**, WCAG AA ≥ 4.5:1, tôn trọng `prefers-reduced-motion`.
  - Test luồng `practice.html`: lọc theo chương, lọc độ khó, làm sai 1 câu → xác nhận ghi vào `hsb2005.v3.review` và hiện trong bộ lọc ôn tập sau reload.
- [ ] **Bảo toàn bản cũ:** Xác nhận toàn bộ file trong `D:\HSB\site` và `D:\HSB\site-v2` không hề bị chỉnh sửa.
- [ ] **Báo cáo trung thực:** Ghi rõ tổng số bài/STT đã phủ, bảng dung lượng KB từng chương, các đáp án nghi sai (nếu có), ảnh chụp màn hình 375px Dark/Light và mọi phần chưa kiểm chứng được (vd thiết bị điện thoại vật lý thật, trình đọc màn hình).
