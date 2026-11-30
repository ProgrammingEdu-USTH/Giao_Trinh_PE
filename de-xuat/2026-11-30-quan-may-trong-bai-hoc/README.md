# Hướng đi mới: mỗi bài học là một ca làm ở Quán Mây

Đề xuất để thảo luận, kèm bản chạy thử trên hai bài: **ML05** (Machine Learning) và **PY14** (Python). Chưa sửa gì trong các gói nội dung đang dùng.

## Mở bản thử

Tải [demo/quan-may-bai-hoc.html](demo/quan-may-bai-hoc.html) (nút *Download raw file*), mở bằng Chrome hoặc Edge. Cần mạng: Python và phông chữ tải từ ngoài. Lần chạy mã đầu tiên tải Python, đo được khoảng 5 giây trên máy soạn.

| Tự dựng bảng (ML05) | Vặn tốc độ học (ML05) | Viết mã (PY14) |
|---|---|---|
| ![Điền bảng phần dư, đúng ô nào cảnh vẽ thêm ô đó](demo/anh/ml05-tu-dung-bang.png) | ![Tốc độ học 0,9 làm đường vượt đà](demo/anh/ml05-van.png) | ![Mã cộng cả đơn 2 ly nên hũ quỹ ghi 9](demo/anh/py14-viet-ma.png) |

## Ý tưởng trong một câu

Giữ nguyên đề lõi, số liệu và cách chấm của khoá; thêm một lớp **kịch bản ca** khai bằng JSON để người học thấy **hậu quả của chính con số mình tính** ở quán của Linh, rồi **bỏ cảnh đi** ở bước cuối.

Hiện tại Quán Mây và khoá học đứng riêng: tập Quán Mây chỉ dẫn link sang khoá. Hướng này đưa quán **vào trong bài học**.

## Một ca gồm những bước nào

| Bước trong ca | Người học làm gì | Cảnh | Phần của phiếu PRIMM | Kỹ năng chấm được |
|---|---|---|---|---|
| Giao ca | Đọc số liệu và luật trước câu hỏi đầu tiên | Vẽ số liệu của đề | tiên quyết | — |
| Đoán | Gõ số đoán, chốt rồi mới lật | Lật ra sau khi chốt | A | Theo dõi trạng thái |
| Tự dựng bảng | Điền từng ô bằng tay | **Đúng ô nào vẽ thêm ô đó** | D (ML05: bộ D2) | Chọn cách biểu diễn |
| Vặn (khi bài có tham số) | Kéo thanh, làm hai nhiệm vụ | Đổi ngay theo tham số | D (ML05: đổi `lr`) | Giải thích khi nào hỏng |
| Viết mã | Viết hàm, chạy ca kiểm | Chạy bằng **mã của người học** | B, phần viết hàm | Chia bài toán, tự kiểm |
| Đề không cảnh | Nộp cả bộ rồi mới thấy đáp án | **Không có** | E, R | Tự giải |
| Ca ngày mai | Một đề mới sau ít nhất một ngày | Không có | S | Nhớ và làm lại |

Hai chỗ trong bản thử cho thấy cảnh dạy được thứ mà chữ khó dạy:

- **ML05, vặn tốc độ học:** `lr = 0,4` đưa sai số từ 6,5 xuống 0,02; `lr = 0,9` đẩy lên 11,9 và đường nhảy qua bên kia dữ liệu.
- **ML05, viết mã:** nếu cập nhật `w` trước rồi mới tính gradient của `b` (lỗi ở phần F của phiếu), quán báo đúng lỗi đó; viết đúng thì 12 bước bằng hàm của chính người học đưa đường về sát hai điểm.

## Tám luật để cảnh không thành trang trí

Bốn luật đầu là luật Quán Mây đang tự đặt ra (mục "Vì sao thiết kế như vậy" trong Quán Mây), kèm nguồn ghi ở đó.

1. **Thao tác chính là kiến thức** ([Habgood & Ainsworth 2011](https://shura.shu.ac.uk/3556)).
2. **Đoán trước, lật sau** ([Kim, Reinecke & Hullman 2017](https://idl.uw.edu/papers/explaining-the-gap)).
3. **Chuyện ngắn, không trang trí thừa.** Trong ca, hình chỉ vẽ từ số liệu của đề và con số người học đưa ra.
4. **Cốt truyện cần được kiểm chứng**: bằng chứng còn trái chiều ([Jemmali và cộng sự 2018](https://par.nsf.gov/biblio/10104445-educational-game-design-empirical-study-effects-narrative)).
5. Số liệu và luật hiện **trước** câu hỏi đầu tiên (bài học từ các vòng phản hồi trang AD01).
6. Cảnh rút dần; bước tự giải không có cảnh.
7. Cảnh **không đổi cách chấm**: đề lõi, ca kiểm và đáp án đến từ khoá học.
8. Không phải bài nào cũng cần cảnh. Bài mà cảnh không điều khiển được bằng số của người học thì đừng vẽ.

## Người soạn viết gì, đội dev làm gì

**Người soạn**, mỗi bài một tệp kịch bản (xem [bai-ml05.json](demo/nguon/bai-ml05.json)):

- lấy từ phiếu: bộ số (B, D, E, R, S), lời giải mẫu, ca kiểm;
- viết mới: lời của Linh, bảng cần điền, nhiệm vụ vặn, lỗi thường gặp và câu phản hồi cho lỗi đó.

**Đội dev**: bộ máy chạy ca (`may.js`, dùng chung mọi bài) và thư viện kiểu cảnh (`canh.js`). Bài dùng kiểu cảnh đã có thì không phải viết mã.

**Cổng kiểm** (`python dung.py --kiem`): đáp án được tính từ lời giải mẫu; số của ML05 đối chiếu bảng trong `HANDOVER-THIET-KE-BAI-HOC.md`; nhiệm vụ vặn phải làm được và không đạt sẵn lúc mở; trang đã dựng phải khớp nguồn. Với `--primm`, bộ số phải khớp phiếu gốc. Đã cố ý gài 7 lỗi, cổng báo đỏ cả 7.

## Mở rộng ra khoá Machine Learning (dự kiến, chưa dựng)

| Kiểu cảnh | Bài dự kiến | Trạng thái |
|---|---|---|
| Bảng dự báo: điểm, đường, phần dư, ly thừa và khách đợi | ML04–ML08, ML14, ML17, ML18 | Có, mới thử ML05 |
| Ngưỡng ở quầy: điểm của từng khách, kéo ngưỡng phát phiếu giảm giá | ML09, ML10, ML15, ML16 | Chưa |
| Xếp bàn khách: hàng xóm, cụm, đường chia | ML12, ML23, ML24, ML26, ML27 | Chưa |
| Dây chuyền pha: lan truyền tiến và ngược | ML19–ML22 | Chưa |
| Sổ kho: bảng dữ liệu, chuẩn hoá, chia tập | ML01–ML03, ML13, ML25 | Chưa |
| Không cảnh | ML11, ML28 | — |

Python đã có trục chuyện quán cà phê trong `CAU-CHUYEN.md`, nên gắn tự nhiên: quầy (chặng nền tảng, đã thử PY14), kệ ly (NumPy), sổ bán hàng (pandas), nhiều quầy (đa luồng). Database có sẵn trang [lab-sql AD01](https://www.programmingedu.io.vn/lab-sql/ad01.html) dùng cùng bộ vẽ.

## Đo xem có đáng làm không

Bản HTML PRIMM hiện tại của ML05 là nhóm đối chứng sẵn có, cùng đề và cùng số.

1. Mời 3–5 người đã học lập trình nhập môn; một phần làm bản PRIMM, một phần làm ca Quán Mây.
2. Ghi: đạt E (ít nhất 3/4, đề 2 bắt buộc), đạt S hôm sau, thời gian, chỗ kẹt, họ tự kể lại một bước cập nhật.
3. Số người ít nên báo cáo từng người, không kết luận thống kê. Nếu cảnh không giúp ở E và S mà tốn thêm thời gian thì bỏ.

## Giới hạn của bản thử

- Chưa người học nào làm.
- Chưa có phần C (lần theo mã) và F (vận dụng) của phiếu; bộ D chỉ dùng D2 và ý đổi `lr` của D1.
- Ở bước không cảnh vẫn quay lại được các bước trước, nên chưa "đóng mẫu" như phiếu yêu cầu.
- Tiến độ chỉ lưu trong trình duyệt.
- Mới thử trên Chromium ở 1280 và 390 điểm ảnh, chưa thử điện thoại thật, chưa thử trình đọc màn hình.
- `iso.js` và `quan-may.css` là bản chép từ pe-usth `53adf32`. Khi làm thật phải dùng một nguồn.
- Cách chạy Python trong bản thử chỉ hợp để mở từ tệp; đưa lên nền tảng thì dùng bộ chạy Python sẵn có ở đó.

## Cần bạn quyết

1. Chuyện quán giúp hay làm xao nhãng bài ML? Bảng kiểu cảnh ở trên có hợp không?
2. Thứ tự bước: giữ "Viết mã" trước "Đề không cảnh" như bản thử, hay làm E trước khi viết hàm?
3. Ca có cần thêm C và F không?
4. Ai tổ chức cho 3–5 người làm thử?

## Tệp trong thư mục

| Tệp | Là gì |
|---|---|
| `demo/quan-may-bai-hoc.html` | Bản thử một tệp (dựng từ `nguon/`) |
| `demo/nguon/bai-ml05.json`, `bai-py14.json` | Hai kịch bản ca |
| `demo/nguon/may.js`, `canh.js`, `them.css` | Bộ máy, hai kiểu cảnh, phần giao diện thêm |
| `demo/nguon/quan-may/` | Bộ vẽ và giao diện chép từ Quán Mây |
| `demo/dung.py` | Dựng và kiểm (cần numpy) |
