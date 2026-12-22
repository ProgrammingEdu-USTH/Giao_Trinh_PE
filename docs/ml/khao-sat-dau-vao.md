# Khảo sát đầu vào và cách gợi ý bài đầu tiên

> Bạn muốn học gì và đã tự làm được những việc nào? Hãy chọn để xem thử lộ trình. Bạn có thể sửa câu trả lời trong Hồ sơ, thêm lại bài đã bỏ qua hoặc chọn **Để sau** để học ngay.

**Dành cho người soạn và đội web.** Bộ câu hỏi của [#14](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/issues/14) có 12 câu trong 6 nhóm của [màn khảo sát #109](https://github.com/ProgrammingEdu-USTH/pe-usth/issues/109). Chỉ người chọn nhiều mảng mới thấy câu 2. Câu 3–9 nằm chung trong một danh sách đánh dấu. Không cần 12 màn hình hay 12 trường dữ liệu.

Kết quả là gợi ý có thể sửa. Việc tự khai chỉ ảnh hưởng đến bài được đề xuất, không ghi nhận hoàn thành, công nhận năng lực hay cấp quyền lợi. Chỉ hỏi bằng lựa chọn có sẵn, không có ô nhập tên, email, trường, địa chỉ hoặc văn bản tự do.

## 1. Mục tiêu và thứ tự học

### Câu 1. Bạn muốn làm được gì trước tiên?

**Chọn một.** Câu này xác định đích đến. **Bỏ câu này thì mất gì?** Người chỉ muốn làm báo cáo cũng phải đi theo lộ trình khám phá nhiều mảng.

| Lựa chọn | `career_target` | Tác động lên lộ trình ban đầu |
|---|---|---|
| Phân tích dữ liệu và làm báo cáo | `du-lieu` | Đi tới báo cáo `TH07`, biểu đồ `VZ15` và truy vấn `S08`. |
| Học AI và học máy | `ai` | Sau nền chung, ưu tiên chặng AI của lộ trình nhiều mảng. |
| Học cơ sở dữ liệu và SQL | `database` | Sau nền chung, ưu tiên chặng SQL của lộ trình nhiều mảng. |
| Theo kịp môn học trên lớp | `mon-hoc` | Mở bản xem trước nhiều mảng, giữ nền chung trước và mời người học chọn lại phần trùng với môn đang học. |
| Thử nhiều mảng để chọn hướng | `nhieu-mang` | Hỏi câu 2 để xếp các chặng sau nền chung. |

Bộ ghép [PR #136](https://github.com/ProgrammingEdu-USTH/pe-usth/pull/136) mới có hai lộ trình riêng là `du-lieu` và `nhieu-mang`. Với ba mục tiêu còn lại, ghi rõ đang xem lộ trình nhiều mảng tạm thời. Hướng Web và DevOps chỉ hiện “Sắp có” kèm liên kết `/lo-trinh/backend`, không gửi mã mới.

### Câu 2. Bạn muốn thử những mảng nào trước?

**Chỉ hiện khi chọn “Thử nhiều mảng”.** Chọn một hoặc nhiều mục theo thứ tự thích. Có thể đổi thứ tự. Câu này đo ưu tiên trong cùng mục tiêu. **Bỏ câu này thì mất gì?** Người muốn thử SQL trước sẽ luôn gặp phần dữ liệu trước.

| Lựa chọn | Giá trị trong `areas` | Chặng được ưu tiên |
|---|---|---|
| Phân tích dữ liệu | `du-lieu` | Gom nhóm bằng pandas và vẽ biểu đồ, tới `PD14` và `VZ04`. |
| Cơ sở dữ liệu | `database` | Truy vấn theo nhóm, tới `S07`. |
| AI và học máy | `ai` | Thống kê và nhập môn học máy, tới `NP16`, `ML04`, `ML12`. |
| Chưa có ưu tiên | Bỏ trường | Giữ thứ tự dữ liệu → SQL → AI. |

Nền chung tới `PY18` luôn đứng trước các chặng còn lại. Mảng chưa chọn nối tiếp theo thứ tự mặc định. Ví dụ, `["ai","database"]` cho thứ tự AI → SQL → dữ liệu. “Chưa có ưu tiên” xóa thứ tự đã chọn. Đổi câu 1 sang mục tiêu khác thì xóa `areas`.

## 2. Kinh nghiệm và kiến thức nền

**Câu 3–9. Bạn đã tự làm được những việc nào?** Đánh dấu từng việc bạn có thể tự làm mà không cần xem lời giải từng bước. Nếu chưa làm hoặc chưa chắc, để trống. Chọn **Chưa làm được việc nào** để bỏ mọi dấu chọn. Khi đánh dấu một việc, bỏ lựa chọn này.

Mỗi hàng có hai khả năng. **Có** đáp ứng một điều kiện trong bảng tính mốc bên dưới. **Chưa hoặc chưa chắc** giữ lại phần cần học tương ứng. Không cộng điểm theo số ô đã chọn.

| Câu | Việc đã tự làm được | Đo điều gì? | Bỏ câu này thì mất gì? |
|---|---|---|---|
| 3 | Viết hàm Python dùng vòng lặp để cộng tiền từng đơn hàng. | Hàm, vòng lặp và biến tích lũy | Có thể bỏ nền Python khi người học mới biết gọi hàm thư viện. |
| 4 | Dùng `try/except` để xử lý khi người dùng nhập chữ vào ô số. | Xử lý dữ liệu không hợp lệ | Biết viết vòng lặp sẽ bị hiểu nhầm là đã biết xử lý lỗi. |
| 5 | Tạo mảng NumPy và lấy một phần tử theo vị trí. | Mảng và chỉ số | Thiếu căn cứ để bỏ các bài mảng cơ bản dùng chung cho NumPy và pandas. |
| 6 | Dùng NumPy tính giá trung bình mỗi cốc từ đơn giá và số cốc bán được của từng món. | Trung bình có trọng số | Biết lấy phần tử có thể bị tính thành biết tổng hợp số liệu. |
| 7 | Dùng pandas lọc các đơn trên 100.000 đồng. | Lọc hàng theo điều kiện | Không biết người học có tự chọn được các hàng cần tổng hợp hay chưa. |
| 8 | Dùng `groupby` trong pandas để tính doanh thu từng quầy. | Gom nhóm và tính tổng | Biết lọc hàng có thể làm mất bài luyện gom nhóm. |
| 9 | Viết SQL dùng `GROUP BY` và `HAVING` để tìm quầy có trên 10 đơn. | Tổng hợp và lọc nhóm trong SQL | Không phân biệt được người chỉ biết pandas với người đã làm được truy vấn SQL theo nhóm. |

### Từ dấu chọn đến `skill_detail`

Chỉ thêm mã khi **đủ tất cả** câu trong hàng. Duyệt các hàng độc lập, mỗi mã tối đa một lần. Nếu không đủ hàng nào, gửi `[]`. Cho xem các mốc được đề xuất bỏ qua trước khi bắt đầu.

| Các câu đã đánh dấu | Mã gửi | Bài mốc | Nếu thiếu một điều kiện |
|---|---|---|---|
| 3 và 4 | `ham-vong-lap` | `PY18` | Giữ bài xử lý lỗi nếu lộ trình có bài này. |
| 3, 5 và 6 | `numpy` | `NP16` | Giữ phần tính toán NumPy chưa được bao phủ. |
| 3, 5, 7 và 8 | `pandas` | `PD14` | Giữ phần pandas, kể cả khi đã biết NumPy. |
| 9 | `sql-group-by` | `S07` | Giữ phần SQL, kể cả khi đã biết gom nhóm bằng pandas. |

Quy tắc trên dựa vào các bài học trước của từng mốc trong [đồ thị #136](https://github.com/ProgrammingEdu-USTH/pe-usth/blob/dd578127cb627b053b72972c846c4437d26124fb/frontend/src/lib/lo-trinh/can-hoc-truoc.json). Cả `NP16` và `PD14` đều cần nền tới `PY16` và mảng `NP01`–`NP03`. Vì vậy cả hai cần câu 3 và 5. Không bắt người biết pandas phải biết trung bình có trọng số. Chỉ `PY18` cần câu 4.

Ví dụ, chọn 3, 5 và 7 thì chưa đủ mốc nào. Chọn thêm 8 thì gửi `["pandas"]`. Nếu chưa chọn 4, `PY18` vẫn nằm trong nền chung của lộ trình nhiều mảng. Khi người học mới làm được một phần, giải thích mốc nào còn thiếu và cho phép học lại.

Trước khi lưu, hiển thị lời nhắc “Chỉ những nhóm kỹ năng đã đủ điều kiện mới được lưu. Khi mở lại, bạn sẽ cần chọn lại các việc còn lẻ.” Nếu người học bỏ chọn một việc, tính lại cả bốn mốc. Những bài chung vẫn được bỏ qua nếu còn mốc khác bao phủ.

## 3. Thời gian, sở thích và năm học

### Câu 10. Mỗi tuần bạn có thể dành bao lâu để học?

**Chọn một.** Câu này giúp chia khối lượng học theo tuần. **Bỏ câu này thì mất gì?** Không có căn cứ để ước lượng số tuần hay chia nhiệm vụ theo quỹ thời gian. Mức kiến thức và bài đầu tiên giữ nguyên.

| Lựa chọn | `time` | Phút mỗi tuần dùng để minh họa |
|---|---|---:|
| Dưới 2 giờ | `duoi-2h` | 60 |
| Từ 2 giờ đến dưới 4 giờ | `2-4h` | 180 |
| Từ 4 đến 6 giờ, kể cả 6 giờ | `4-6h` | 300 |
| Trên 6 giờ | `tren-6h` | 420 |
| Chưa sắp xếp được | Bỏ trường | Không ước lượng |

Các số phút là giá trị đại diện đề xuất cho từng khoảng. Chỉ khi có thời lượng của **mọi bài còn lại** và biết khoảng thời gian học, lấy tổng phút chia cho số phút mỗi tuần rồi làm tròn lên. Nếu còn bài chưa biết thời lượng, chỉ hiện số bài. Không hẹn ngày hoàn thành.

### Câu 11. Bạn thích câu chuyện nào trong Quán Mây?

**Chọn một.** Đo sở thích để chọn bối cảnh theo [#110](https://github.com/ProgrammingEdu-USTH/pe-usth/issues/110). **Bỏ câu này thì mất gì?** Quán Mây không thể chọn sẵn bối cảnh theo sở thích. Câu này chỉ đổi câu chuyện, giữ nguyên bài đầu tiên và mức học.

| Lựa chọn | `interest` | Bối cảnh |
|---|---|---|
| Âm nhạc | `music` | Âm nhạc |
| Trò chơi | `game` | Trò chơi |
| Bóng đá | `football` | Bóng đá |
| Giữ chuyện quán nước | `cafe` | Quán Mây gốc |

### Câu 12. Bạn đang học năm mấy?

**Chọn một, có thể bỏ qua.** Dùng cho lời nhắc chuẩn bị thực tập trong Quán Mây. **Bỏ câu này thì mất gì?** Không thể đặt lời nhắc theo giai đoạn học. Không dùng năm học để suy ra trình độ hoặc bỏ bài.

| Lựa chọn | `year` dạng chuỗi | Cách hiển thị gợi ý |
|---|---|---|
| Năm 1 | `"1"` | Mốc tham khảo vào hè sau năm 3, còn hai năm học sau năm hiện tại. |
| Năm 2 | `"2"` | Cùng mốc tham khảo, còn một năm học sau năm hiện tại. |
| Năm 3 | `"3"` | Nhắc chuẩn bị cho kỳ hè của năm học này. |
| Năm 4 trở lên | `"4"` | Hiện gợi ý chuẩn bị thực tập, không đếm ngược. |
| Không áp dụng hoặc không muốn trả lời | Bỏ trường | Ẩn mốc thời gian và dùng lời nhắc chung. |

Mốc hè sau năm 3 là giả định của Quán Mây. Không coi đó là lịch thực tập của từng người.

## 4. Cách xác định mức khởi điểm và bài đầu tiên

1. Chọn đích ở câu 1, xếp chặng theo câu 2. Với mỗi chặng, lấy bài đích và lần ngược tất cả bài cần học trước. Mỗi bài chỉ xuất hiện một lần.
2. Từ các mã ở câu 3–9, lấy hợp của các bài mốc và toàn bộ bài cần học trước của chúng. Chỉ tạm ẩn những bài có trong lộ trình. Khi đã có tiến độ, bộ ghép còn loại bài đã học và phần đã vững riêng, không tính trùng.
3. Xếp bài cần học trước lên trước. Nếu có nhiều bài cùng sẵn sàng, dùng thứ tự trong khóa. Gợi ý bài còn lại đầu tiên, kèm lý do và lựa chọn xem lại các bài đã ẩn. Nếu đã hết bài, cho xem lại hoặc đổi mục tiêu.

| Mức khởi điểm gợi ý cho người mới | Điều kiện | Cách trình bày |
|---|---|---|
| Học từ đầu | Chưa đủ mốc nào | Giữ đủ các bài trong lộ trình đã chọn. |
| Học tiếp theo từng mảng | Đủ từ 1 đến 3 mốc | Nêu từng mốc được bỏ qua. Có thể vẫn bắt đầu từ `PY01` nếu mới biết SQL. |
| Học sau bốn mốc | Đủ cả 4 mốc | Bắt đầu từ bài còn thiếu đầu tiên, kể cả khi đó là một bài nền tảng. |

Đây là mô tả cách vào học. Hai người có cùng số mốc vẫn có thể bắt đầu ở hai bài khác nhau. Mức này không thay thế độ khó của bài học hoặc kết quả kiểm tra.

### Ví dụ để đối chiếu

Các ca dưới đây dùng người học giả định, chưa có tiến độ. Số bài theo [bộ ghép #136](https://github.com/ProgrammingEdu-USTH/pe-usth/blob/dd578127cb627b053b72972c846c4437d26124fb/frontend/src/lib/lo-trinh/ghep.ts).

| Mục tiêu | Câu đã chọn trong nhóm 3–9 | Mã kỹ năng | Bài đầu | Còn lại |
|---|---|---|---|---:|
| Dữ liệu | Không có | `[]` | `PY01` | 96 |
| Dữ liệu | 3, 4 | `ham-vong-lap` | `NP01` | 80 |
| Dữ liệu | 3, 5, 6 | `numpy` | `NP13` | 67 |
| Dữ liệu | 3, 5, 7, 8 | `pandas` | `NP04` | 63 |
| Dữ liệu | 9 | `sql-group-by` | `PY01` | 80 |
| Dữ liệu | 3–9 | Cả bốn mã | `NP13` | 37 |
| Nhiều mảng, SQL trước | 3, 4 | `ham-vong-lap` | `F01` | 49 |
| Nhiều mảng, mặc định | 3–9 | Cả bốn mã | `VZ01` | 6 |
| Để sau | Không áp dụng | Không gửi | `PY01` | 66 |

Ví dụ cuối của nhóm nhiều mảng còn 144 phút. Nếu chọn dưới 2 giờ, phép tính minh họa là 144 chia 60, làm tròn lên thành 3 tuần. Nếu chọn từ 2 đến dưới 4 giờ, 144 chia 180 cho 1 tuần. Hai lựa chọn cùng bắt đầu ở `VZ01`.

## 5. Đối chiếu với giao diện và API

Bảng mã trên là đề xuất cho [API #108](https://github.com/ProgrammingEdu-USTH/pe-usth/issues/108) và [SurveyDto trong PR #155](https://github.com/ProgrammingEdu-USTH/pe-usth/blob/9709a68c03133944f8024c63eabcddbd9a02bd0b/src/user/dto/user.dto.ts). Bản này đã giới hạn `career_target`, `areas` và `interest`. Ba trường `skill_detail`, `time`, `year` mới kiểm tra dạng mã. Khi chốt, dùng đúng các giá trị ở trên để giới hạn từng trường. Ví dụ `pandas-loc` trong test thử của #155 cần đổi thành `pandas` cho khớp bộ ghép.

- **Trả lời.** Gửi một `career_target`. Hai mảng `areas` và `skill_detail` không chứa mã trùng. Chỉ gửi `areas` cho `nhieu-mang`. Không gửi chuỗi rỗng, `null`, nhãn tiếng Việt, số câu, mức khởi điểm hay số phút quy đổi.
- **Ghép lộ trình.** Chuyển `career_target` sang `mucTieu`, `skill_detail` sang `daLam` và `time` sang `phutMoiTuan`. Với `nhieu-mang`, dùng `areas` làm `mang`. Để ưu tiên đúng mảng trong lộ trình tạm của `ai` hoặc `database`, đề xuất truyền `mang` bằng `[mucTieu]` ngay khi gọi bộ ghép, không thêm `areas` vào dữ liệu gửi API. Các trường hợp khác dùng thứ tự mặc định.
- **Sửa câu trả lời.** Chỉ lưu các mốc đã đủ điều kiện. Khi mở lại, đánh dấu các câu tạo nên những mốc đó. Các dấu chọn lẻ chưa đủ mốc không thể khôi phục từ bốn mã. Báo rõ điều này trước khi lưu.
- **Để sau.** Chỉ gửi `{"skipped":true}`. Không gửi lựa chọn dở dang, không tính là đã khảo sát. Cho học ngay theo lộ trình mặc định, dùng chuyện quán nước nếu chưa có lựa chọn cũ. Cho mở lại từ Hồ sơ thay vì hỏi lại mỗi lần đăng nhập.

Ví dụ dưới đây minh họa dữ liệu gửi khi người học muốn thử SQL rồi tới AI, tự làm được câu 3 và 4, học năm hai và thích bóng đá. Kết quả dự kiến bắt đầu ở `F01` với 49 bài còn lại.

```json
{
  "career_target": "nhieu-mang",
  "areas": ["database", "ai"],
  "skill_detail": ["ham-vong-lap"],
  "time": "2-4h",
  "interest": "football",
  "year": "2",
  "skipped": false
}
```

**Giới hạn sử dụng.** Theo [#106, điểm 1–2](https://github.com/ProgrammingEdu-USTH/pe-usth/issues/106#issuecomment-7895705017), khảo sát tự nguyện. Khách lưu trên máy, khi đăng ký mới chuyển lên tài khoản. Tài khoản thật lưu ở máy chủ. Theo [#29, điểm 3–4](https://github.com/ProgrammingEdu-USTH/pe-usth/issues/29#issuecomment-7487031525), không dùng khảo sát hay sự kiện học của người dùng PE để huấn luyện, không gửi dữ liệu người học cho chatbot. Tài liệu này chỉ đặc tả nội dung và cách quy đổi, không nạp dữ liệu vào DB.
