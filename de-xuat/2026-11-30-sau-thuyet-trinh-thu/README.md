# Cải tiến giáo trình sau buổi thuyết trình thử 30/11/2026

Đề xuất cho người soạn ba khoá: Python cho Data Analyst, Database Advanced và Machine Learning. **Chưa sửa gì trong các gói nội dung đang dùng**; mọi thứ mới nằm trong thư mục này.

## Nên làm gì, theo thứ tự

| # | Việc | Vì sao | Cỡ việc (ước lượng, chưa đo) |
|---|---|---|---|
| 1 | Sửa câu trắc nghiệm mà đáp án đúng dài trội (Python, ML) | Cứ chọn câu dài nhất là đúng 42–46%, đoán mò chỉ 33% | Python 119 câu trong bài và 72 câu hậu kiểm; ML 56 câu. Vài ngày công |
| 2 | Đưa thang "tự dựng hình → tự giải đề mới → làm lại buổi sau" của ML sang Python và Database | Trả lời câu hỏi "học xong có tự làm được không" | Soạn: 1–2 giờ mỗi bài trọng tâm. Python cần dev làm trước (mục 5) |
| 3 | Đo trước, sau và sau một tuần trên người học thật | Hiện chưa có bằng chứng học được | Bộ đề: vài ngày. Thời gian chờ: ít nhất 2 tuần |
| 4 | Cho người học chọn chủ đề theo sở thích, giữ nguyên đề lõi | Nền tảng chưa có phần này | Nội dung: 24/156 bài code chỉ cần sửa lời đề và tên biến; số còn lại phải xem hoặc sinh lại dữ liệu |
| 5 | Mỗi chặng kết bằng một sản phẩm đưa được vào hồ sơ xin việc | Người học mục tiêu là sinh viên CNTT năm 2–3 | Bắt đầu từ chặng đầu của Python |

## 1. Góp ý đòi gì ở giáo trình

| Góp ý ở buổi thuyết trình thử (tóm gọn) | Giáo trình phải làm được |
|---|---|
| Tập trung vào sinh viên CNTT năm 2–3 | Coi như đã biết cú pháp cơ bản; bài toán gần việc thật; có sản phẩm cuối chặng |
| "Dạy tư duy" phải nói được là tư duy gì | Nêu kỹ năng quan sát được, mỗi kỹ năng có cách chấm |
| Hình trực quan làm sẵn dễ thành "ăn sẵn": ra ngoài không tự làm được | Hỗ trợ rút dần; cuối cùng người học tự dựng hình và tự giải đề mới |
| Cá nhân hoá phải nói rõ bằng cách nào, và không được làm xao nhãng | Đổi câu chuyện theo sở thích, giữ nguyên kiến thức và cách chấm |
| Cần minh chứng người học tiến bộ ra sao | Đo trước, sau, và sau một khoảng nghỉ; giữ lại sản phẩm đã làm |

## 2. Hiện trạng đo được

### Python cho Data Analyst (`main` `8ccc6af`)

| Đo | Số |
|---|---|
| Người học được **xem** | 56 bảng từng bước, 80 hình |
| Người học được **đoán** | 262 khối code hỏi trước khi hiện kết quả (đo 01/11); 537 câu trắc nghiệm |
| Người học được **viết code** | 143 bài được chấm |
| Người học phải **tự dựng bảng hoặc sơ đồ** | 1/669 câu luyện mở (NP07); 0/156 bài code |
| Số bài code mỗi bài học | Nhiều nhất 1 (156 bài có 1, 23 bài không có), nên chưa bài nào có ba đề mới cùng dạng |
| Chặng chưa có bài dự án hoặc tổng hợp (dò theo tiêu đề) | Python nền tảng, tiến trình và đa luồng, hai chặng ôn bổ sung |
| Bài code mà dữ liệu test chỉ gồm số, đúng/sai hoặc rỗng | 24/156 (đổi chủ đề chỉ cần sửa lời đề và tên biến) |
| Bài code có chữ trong dữ liệu test nhưng không có từ khoá quán cà phê (`boi-canh.json`) | 101/156 (cần người đọc xem chữ đó gắn với chủ đề nào) |
| Bài code có từ khoá quán cà phê trong dữ liệu test | 31/156 (đổi chủ đề phải sinh lại dữ liệu) |
| Hỏi sở thích người học trên nền tảng | Không tìm thấy trong mã nguồn ngày 30/11 |

Số về bảng, hình, câu hỏi trước và bài được chấm lấy từ repo nền tảng pe-usth.

### Machine Learning (`test-ML-nam` `aa127b8`)

Bản hiện tại **đã có đủ thang bậc** mà góp ý đòi: cả 36 phiếu có lượt chạy mẫu, ba lượt đổi số liệu (D), bốn đề tự giải (E, đề số 2 bắt buộc đúng), bộ làm lại (R), một bộ cho buổi sau (S) và phần vận dụng (F). **Nên lấy ML làm mẫu cho hai khoá còn lại.** Bản chấm 63,1/100 trong `HANDOVER-THIET-KE-BAI-HOC.md` chấm phiên bản cũ hơn (`acce7f7`), nên chưa phản ánh bản này.

Còn thiếu: lỗi độ dài đáp án (mục 4) và bằng chứng từ người học thật.

### Database Advanced (`Advanced_DB` `03d8950`)

| Đo (quét 85 tệp `lessons/AD*.md`) | Số |
|---|---|
| Độ dài mỗi bài | Trung vị 3 555 từ (1 718 đến 10 831) |
| Bài có chữ "dự đoán" hoặc "đoán trước" | 27/85 |
| Bài yêu cầu vẽ hoặc lập bảng | 5/85 (AD27, AD28, AD67, AD68, AD79) |
| Hoạt động khai trong `activities.json` | 7, đều gắn repo ngoài (`REPO-*`) |
| Bộ chạy bài trên web | Gói ghi là chưa triển khai |

Nền tảng đang thử một trang cho AD01 ([lab-sql](https://www.programmingedu.io.vn/lab-sql/ad01.html)): xem dữ liệu và luật, đoán số, vặn tham số, rồi tự viết SQL được chấm bằng cả dữ liệu ẩn. Bài học từ các vòng phản hồi: **dữ liệu và luật phải hiện trước câu hỏi đầu tiên**. Chưa ghi nhận lượt đọc thử nào của người ngoài nhóm cho bản này.

## 3. Đề xuất chung cho cả ba khoá

### 3.1 "Tư duy" là năm kỹ năng chấm được

Mỗi bài học khai **một** kỹ năng chính.

| Kỹ năng | Người học làm gì | Chấm bằng |
|---|---|---|
| Theo dõi trạng thái | Điền bảng giá trị từng bước trước khi chạy | So danh sách giá trị |
| Chọn cách biểu diễn | Dựng bảng, cây hoặc sơ đồ cho một bài toán | So cấu trúc |
| Chia bài toán | Viết các hàm nhỏ theo mô tả đầu vào, đầu ra | Ca kiểm cho từng hàm |
| Tự kiểm | Viết ca kiểm làm lộ một lời giải sai cho trước | Chạy ca đó trên lời giải sai: phải trượt |
| Giải thích và so hai cách | Chỉ ra khi nào cách A sai hoặc chậm | Chọn phản ví dụ, hoặc người chấm theo thang ngắn |

### 3.2 Thang bậc chống "ăn sẵn"

| Bậc | Nội dung | Python | ML | Database |
|---|---|---|---|---|
| 1 Xem | Hình, bảng từng bước, ví dụ có lời giải | Có | Có | Một phần |
| 2 Đoán | Đoán kết quả trước khi chạy | Có | Có | Một phần |
| 3 Tự dựng | Tự điền bảng, vẽ sơ đồ | Gần như chưa | Một phần (lần theo mã) | 5/85 bài |
| 4 Tự giải | Ít nhất ba đề mới, nộp trước khi xem đáp án, không có hình dựng sẵn | Chưa | Có (E) | Chưa có bộ chấm |
| 5 Buổi sau | Đề mới sau một khoảng nghỉ | Có kho hậu kiểm, toàn trắc nghiệm | Có (S) | Chưa |
| 6 Chuyển giao | Sửa lỗi, tình huống khác | Một phần | Có (F) | Có ở một số bài |

Cột "Một phần" và "Có ở một số bài" là đánh giá khi đọc mẫu, không phải đếm toàn bộ.

Cơ sở: phân loại mức tham gia với hình trực quan đi từ xem, trả lời, thay đổi, tự dựng đến trình bày ([Naps và cộng sự, 2002](https://doi.org/10.1145/960568.782998)). Một nghiên cứu tổng hợp 24 thí nghiệm kết luận cách người học **dùng** hình ảnh hưởng nhiều hơn hình **cho thấy gì** ([Hundhausen, Douglas, Stasko, 2002](https://faculty.cc.gatech.edu/~stasko/papers/jvlc02.pdf)). Rút dần lời giải mẫu giúp làm bài cùng cấu trúc tốt hơn, còn với bài khác xa thì bằng chứng yếu hơn (Renkl, Atkinson, Maier, Staley, *J. Experimental Education* 70(4), 2002). Dạy rõ cách lần theo mã bằng cách ghi giá trị trung gian giúp người mới học làm tốt hơn ([Xie, Nelson, Ko, 2018](https://faculty.washington.edu/ajko/papers/Xie2018TracingStrategies.pdf)).

### 3.3 Cá nhân hoá: đổi câu chuyện, giữ đề lõi

1. Đề lõi (đầu vào, quy tắc, đầu ra, lỗi cần bắt) viết một lần. Chủ đề chỉ đổi câu chuyện, nhãn và tên biến.
2. Chủ đề phải nằm **trong quy tắc của bài toán**. Không thêm tranh hay chuyện bên lề: phân tích 58 nghiên cứu cho thấy chi tiết thú vị nhưng thừa làm kết quả học giảm ([Sundararajan, Adesope, 2020](https://doi.org/10.1007/s10648-020-09522-4)).
3. Độ khó không đổi theo chủ đề. Mọi biến thể phải chạy lại lời giải mẫu trên bộ ca.
4. Quán cà phê vẫn là chủ đề mặc định (`CAU-CHUYEN.md`, luật L14). Chủ đề khác là lớp phụ, đặt ngoài `source/` cho đến khi nền tảng hỗ trợ.

Một thí nghiệm trên 145 học sinh lớp 9 học đại số cho thấy đề viết theo sở thích giúp vận dụng sang bài khác và học phần sau nhanh hơn (Walkington, *J. Educational Psychology* 105(4), 2013). Đó là môn toán, chưa phải lập trình và chưa phải sinh viên Việt Nam, nên cần đo lại.

Phần nền tảng cần làm (ngoài việc của người soạn): một câu hỏi sở thích tuỳ chọn và đổi được, nơi lưu lựa chọn kèm sự đồng ý của người học, và cách chọn biến thể khi mở bài.

### 3.4 Sản phẩm cuối chặng

Mỗi chặng kết bằng một câu hỏi giống việc đi làm, dữ liệu thật, một sản phẩm nộp được (mã hoặc báo cáo), kiểm tự động và một thang chấm ngắn. Làm trước cho chặng Python nền tảng.

### 3.5 Bằng chứng học được

1. Trước khi học: 3–5 đề tự giải, không hỗ trợ.
2. Học xong: đề cùng dạng, dữ liệu mới.
3. Sau ít nhất một tuần: đề mới nữa.
4. Ghi kèm thời gian, số lần xem gợi ý, sản phẩm đã làm.

Python đã có kho hậu kiểm trễ (172 bài, mỗi bài 3 câu giữ riêng, chấm ở máy chủ). **Sửa lỗi ở mục 4 trước khi dùng kho này làm bằng chứng.** Với vài chục người, báo cáo từng người, không kết luận thống kê; xin đồng ý trước; chỉ công bố số đã đo được.

## 4. Lỗi cần sửa trước: đáp án đúng thường dài nhất

| Bộ câu | Số câu | Chọn câu dài nhất thì đúng | Đáp án đúng dài trội |
|---|---:|---:|---:|
| Python, ba câu hiện trong bài | 537 | **46,2%** | 119 |
| Python, ba câu giữ cho hậu kiểm | 516 | **43,3%** | 72 |
| ML, `source/practice.json` | 269 | **44,5%** | 56 |
| ML, `source/questions.json` | 269 | **42,1%** | 48 |

Mỗi câu có ba phương án nên đoán mò đúng 33,3%. "Dài trội" là đáp án đúng dài ít nhất 1,3 lần và hơn ít nhất 10 ký tự so với phương án sai dài nhất. Ví dụ `PD29-predict-v3`: đáp án đúng 174 ký tự, phương án sai dài nhất 40.

Hậu quả có thể xảy ra: người học đoán đúng mà không cần hiểu, và điểm hậu kiểm cao hơn năng lực thật. `VAN-PHONG.md` (mục M2) đã yêu cầu "độ dài các phương án phải đều", nhưng chưa cổng nào kiểm.

**Cách sửa.** Rút gọn đáp án đúng và chuyển phần giải thích sang `feedback`; hoặc viết phương án sai đầy đủ bằng chính ngộ nhận mà nó đại diện (mục M3). Không chèn chữ thừa để cân độ dài.

**Đạt khi** không còn câu dài trội, và tỉ lệ chọn câu dài nhất không vượt mức đoán mò quá sai số mẫu: Python ≤ 37%, ML ≤ 39%. Kiểm cả chiều ngược để "chọn câu ngắn nhất" không thành mẹo mới.

```bash
python de-xuat/2026-11-30-sau-thuyet-trinh-thu/cong-cu/kiem_do_dai_mcq.py PE_Python_DA/source/practice.json --lay 0:3
```

Danh sách từng câu: [ket-qua/mcq-do-dai.md](ket-qua/mcq-do-dai.md). Sửa xong thì thêm `--tran` vào CI để lỗi không quay lại.

## 5. Kế hoạch theo khoá

**Python** (đang có người học; mọi sửa đổi đi theo quy trình ghim SHA sang pe-usth)

1. Sửa 119 câu trong bài, rồi 72 câu hậu kiểm.
2. Thí điểm thang bậc ở [pilot-PY14](pilot-PY14/README.md), sau đó các bài vòng lặp và trạng thái của chặng đầu.
3. Viết bài dự án cho chặng Python nền tảng.
4. Thêm lớp chủ đề cho chặng đầu khi nền tảng hỗ trợ.

Cần đội dev trước bước 2: nền tảng hiện chỉ lấy một bài code mỗi bài học, là phần tử cuối của `exercises`. Thêm bài vào `practice.json` lúc này sẽ bị bỏ mà không báo lỗi.

**Machine Learning**

1. Sửa độ dài đáp án (48–56 câu).
2. Cho 3–5 người làm thử một chuỗi D → E → S của vài phiếu, ghi chỗ họ kẹt.
3. Thêm một ô tự dựng ở phiếu có phép tính nhiều bước, ví dụ điền bảng phần dư trước khi tính gradient ở ML05.
4. Khi đưa lên nền tảng: HTML hiện tải Pyodide 0.27.7, nền tảng dùng 314.0.7, nên phải chạy lại các ca kiểm trên bản của nền tảng.

Lớp chủ đề để sau, vì phần lớn dữ liệu là số và ma trận.

**Database Advanced**

1. Chia mỗi bài trọng tâm thành các lượt ngắn, mỗi lượt một kỹ năng.
2. Cho 24 bài trọng tâm: đoán trước khi xem kết quả, tự vẽ (cây B+, lịch giao dịch, sơ đồ quan hệ), rồi mới đọc giải thích.
3. Ba đề tự giải cho mỗi bài trọng tâm khi có bộ chấm; một dự án nhỏ cho mỗi cụm.
4. Lớp chủ đề dễ làm ở khoá này: đổi bộ bảng mẫu, giữ câu hỏi.

## 6. Thí điểm kèm theo

[pilot-PY14](pilot-PY14/README.md): một đề lõi, bốn chủ đề, đủ sáu bậc. `python kiem_pilot.py` đạt: 10 bài code, 36 ca, 23 lời giải sai đều bị bắt.

## 7. Cần người trong nhóm quyết

1. **Machine Learning:** thứ tự ở mục 5 có đúng không, và ai sửa phần trắc nghiệm?
2. **Python:** ai sửa 191 câu trắc nghiệm?
3. **Đội dev:** có làm nhiều bài code mỗi bài học và lựa chọn chủ đề không, bao giờ?
4. **Đo người học:** mời ai, bao nhiêu người, bắt đầu khi nào?

## Giới hạn của bản đề xuất

- Các số đếm "tự dựng", "dự đoán", "dự án" dựa trên quét từ khoá và tiêu đề; có thể sót cách diễn đạt khác.
- Chưa người học nào thử các đề xuất. Không có số liệu nào ở đây nói chúng làm người học giỏi hơn.
- Nghiên cứu dẫn ra phần lớn làm ở môn khác hoặc bối cảnh khác; chúng gợi ý hướng làm, chưa chứng minh cho sản phẩm này. Tôi kiểm trích dẫn qua kết quả tìm kiếm, chưa đọc toàn văn.
- Cỡ việc là ước lượng.
