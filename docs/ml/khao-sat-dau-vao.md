# Khảo sát đầu vào và cách gợi ý bài đầu tiên

> Bạn muốn học gì và đã tự làm được những việc nào? Hãy chọn để xem thử lộ trình. Bạn có thể sửa câu trả lời trong Hồ sơ, thêm lại bài đã bỏ qua hoặc chọn **Để sau** để học ngay.

**Dành cho người soạn và đội web.** Bộ câu hỏi của [#14](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/issues/14) có 12 câu trong 6 nhóm của [màn khảo sát #109](https://github.com/ProgrammingEdu-USTH/pe-usth/issues/109). Người chọn nhiều mảng trả lời thêm câu 2. Các mục tiêu khác có 11 câu trên 5 màn hình. Câu 3–9 có lựa chọn riêng cho từng câu và cùng nằm trên một màn hình.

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

**Chọn Có hoặc Chưa cho từng câu.** Chọn **Có** nếu bạn tự làm được mà không cần xem lời giải từng bước. Nếu chưa làm hoặc chưa chắc, chọn **Chưa**. Nút **Chưa làm được việc nào** chọn Chưa cho cả bảy câu. Bạn vẫn có thể sửa từng câu sau đó.

| Câu | Câu hỏi | Mã lưu khi chọn Có | Đo điều gì? | Bỏ câu này thì mất gì? |
|---|---|---|---|---|
| 3 | Bạn có thể viết hàm Python dùng vòng lặp để cộng tiền các đơn hàng không? | `py-ham-lap` | Hàm, vòng lặp và biến tích lũy | Dễ bỏ qua nền Python khi người học mới biết gọi hàm thư viện. |
| 4 | Bạn có thể dùng `try/except` để xử lý trường hợp nhập chữ thay vì số không? | `py-xu-ly-loi` | Xử lý dữ liệu không hợp lệ | Biết viết vòng lặp có thể bị hiểu nhầm là đã biết xử lý lỗi. |
| 5 | Bạn có thể tạo mảng NumPy và lấy phần tử theo vị trí không? | `numpy-mang` | Mảng và chỉ số | Thiếu căn cứ để bỏ các bài mảng cơ bản dùng chung cho NumPy và pandas. |
| 6 | Bạn có thể dùng NumPy để tính giá trung bình mỗi cốc từ đơn giá và số lượng bán ra của từng món không? | `numpy-tb-trong-so` | Trung bình có trọng số | Biết lấy phần tử có thể bị tính thành biết tổng hợp số liệu. |
| 7 | Bạn có thể dùng pandas lọc các đơn trên 100.000 đồng không? | `pandas-loc` | Lọc hàng theo điều kiện | Không biết người học có tự chọn được các hàng cần tổng hợp hay chưa. |
| 8 | Bạn có thể dùng `groupby` trong pandas để tính doanh thu từng quầy không? | `pandas-gom-nhom` | Gom nhóm và tính tổng | Biết lọc hàng có thể làm mất bài luyện gom nhóm. |
| 9 | Bạn có thể dùng `GROUP BY` và `HAVING` trong SQL để tìm quầy có trên 10 đơn không? | `sql-nhom-having` | Tổng hợp và lọc nhóm trong SQL | Không phân biệt được người chỉ biết pandas với người đã làm được truy vấn SQL theo nhóm. |

### Lưu câu trả lời trong `skill_detail`

Ban đầu để trống cả bảy câu. Người học có thể chọn **Để sau** bất cứ lúc nào. Khi hoàn tất, cả bảy câu đều phải có câu trả lời. Ghi mã của từng câu **Có** theo thứ tự câu 3–9, mỗi mã một lần. Câu **Chưa** không thêm mã. Mảng `[]` nghĩa là cả bảy câu đều trả lời Chưa. Bản chưa hoàn tất không được tự đổi thành bảy câu Chưa.

Khi mở lại một bản hoàn tất, đặt **Có** nếu mã của câu nằm trong `skill_detail`, **Chưa** nếu vắng mã. Khi sửa, tạo lại danh sách từ bảy câu hiện tại. Cách này giữ được cả 128 tổ hợp trả lời, kể cả khi chưa đủ mốc nào.

### Tính các mốc cho `daLam`

Trước khi ghép lộ trình, chỉ thêm một mốc vào `daLam` khi **tất cả** câu trong hàng đều là Có. Duyệt bốn hàng độc lập, mỗi mốc tối đa một lần. Nếu chưa đủ mốc nào, dùng `daLam = []`. Giữ nguyên `skill_detail` để lần sau mở lại. Cho người học xem các bài mốc được đề xuất bỏ qua trước khi bắt đầu.

| Các câu trả lời Có | Mã dùng khi ghép bài | Bài mốc | Nếu thiếu một điều kiện |
|---|---|---|---|
| 3 và 4 | `ham-vong-lap` | `PY18` | Giữ bài xử lý lỗi nếu lộ trình có bài này. |
| 3, 5 và 6 | `numpy` | `NP16` | Giữ phần tính toán NumPy chưa được bao phủ. |
| 3, 5, 7 và 8 | `pandas` | `PD14` | Giữ phần pandas, kể cả khi đã biết NumPy. |
| 9 | `sql-group-by` | `S07` | Giữ phần SQL, kể cả khi đã biết gom nhóm bằng pandas. |

Quy tắc trên dựa vào các bài học trước của từng mốc trong [đồ thị #136](https://github.com/ProgrammingEdu-USTH/pe-usth/blob/dd578127cb627b053b72972c846c4437d26124fb/frontend/src/lib/lo-trinh/can-hoc-truoc.json). Cả `NP16` và `PD14` đều cần nền tới `PY16` và mảng `NP01`–`NP03`. Vì vậy cả hai cần câu 3 và 5. Không bắt người biết pandas phải biết trung bình có trọng số. Chỉ `PY18` cần câu 4.

**Ví dụ khi sửa trong Hồ sơ.** Chọn Có ở câu 3, 5 và 7, Chưa ở các câu còn lại. Lưu `["py-ham-lap","numpy-mang","pandas-loc"]`. Mở lại, ba câu này vẫn là Có dù `daLam = []`. Đổi câu 8 thành Có sẽ thêm `pandas-gom-nhom` vào danh sách lưu và cho `daLam = ["pandas"]`. Đổi câu 8 về Chưa chỉ bỏ mã của câu 8, giữ nguyên ba câu trước.

Sau mỗi lần sửa, tính lại cả bốn mốc. Những bài chung vẫn được bỏ qua nếu còn mốc khác bao phủ. Nếu câu 4 là Chưa, `PY18` vẫn nằm trong nền chung của lộ trình nhiều mảng.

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
2. Tính `daLam` theo bảng ở mục 2, rồi lấy hợp của các bài mốc và toàn bộ bài cần học trước của chúng. Chỉ tạm ẩn những bài có trong lộ trình. Khi đã có tiến độ, bộ ghép còn loại bài đã học và phần đã vững riêng, không tính trùng.
3. Xếp bài cần học trước lên trước. Nếu có nhiều bài cùng sẵn sàng, dùng thứ tự trong khóa. Gợi ý bài còn lại đầu tiên, kèm lý do và lựa chọn xem lại các bài đã ẩn. Nếu đã hết bài, cho xem lại hoặc đổi mục tiêu.

| Mức khởi điểm gợi ý cho người mới | Điều kiện | Cách trình bày |
|---|---|---|
| Học từ đầu | Chưa đủ mốc nào | Giữ đủ các bài trong lộ trình đã chọn. |
| Học tiếp theo từng mảng | Đủ từ 1 đến 3 mốc | Nêu từng mốc được bỏ qua. Có thể vẫn bắt đầu từ `PY01` nếu mới biết SQL. |
| Học sau bốn mốc | Đủ cả 4 mốc | Bắt đầu từ bài còn thiếu đầu tiên, kể cả khi đó là một bài nền tảng. |

Đây là mô tả cách vào học. Hai người có cùng số mốc vẫn có thể bắt đầu ở hai bài khác nhau. Mức này không thay thế độ khó của bài học hoặc kết quả kiểm tra.

### Ví dụ để đối chiếu

Các ca dưới đây dùng người học giả định, chưa có tiến độ. Số bài theo [bộ ghép #136](https://github.com/ProgrammingEdu-USTH/pe-usth/blob/dd578127cb627b053b72972c846c4437d26124fb/frontend/src/lib/lo-trinh/ghep.ts).

| Mục tiêu | Câu trả lời Có trong nhóm 3–9 | Mốc trong `daLam` | Bài đầu | Còn lại |
|---|---|---|---|---:|
| Dữ liệu | Không có | `[]` | `PY01` | 96 |
| Dữ liệu | 3, 5, 7 | `[]` | `PY01` | 96 |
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

Bảng mã trên là đề xuất cho [API #108](https://github.com/ProgrammingEdu-USTH/pe-usth/issues/108) và [SurveyDto trong PR #155](https://github.com/ProgrammingEdu-USTH/pe-usth/blob/9709a68c03133944f8024c63eabcddbd9a02bd0b/src/user/dto/user.dto.ts). Bản này đã giới hạn `career_target`, `areas` và `interest`. Ba trường `skill_detail`, `time`, `year` mới kiểm tra dạng mã. Khi chốt, giới hạn `skill_detail` theo bảy mã ở mục 2, `time` và `year` theo mục 3. Bốn mã mốc chỉ dùng trong bộ ghép.

- **Trả lời.** Gửi một `career_target`. Hai mảng `areas` và `skill_detail` không chứa mã trùng. Chỉ gửi `areas` cho `nhieu-mang`. Không gửi chuỗi rỗng, `null`, nhãn tiếng Việt, số câu, mức khởi điểm hay số phút quy đổi.
- **Ghép lộ trình.** Chuyển `career_target` sang `mucTieu` và `time` sang `phutMoiTuan`. Tính `daLam` từ `skill_detail` theo mục 2 mỗi lần gọi bộ ghép. Truyền thẳng bảy mã câu hỏi cho bộ ghép sẽ làm sai kết quả. Với `nhieu-mang`, dùng `areas` làm `mang`. Với `ai` hoặc `database`, truyền `mang` bằng `[mucTieu]` cho lộ trình tạm, không thêm `areas` vào dữ liệu gửi API. Các trường hợp khác dùng thứ tự mặc định.
- **Mở lại và chuyển tài khoản.** Dùng nguyên danh sách `skill_detail` khi lưu trên máy, chuyển từ khách lên tài khoản và đọc từ Hồ sơ. Nếu thiếu trường này hoặc gặp mã mốc của bản nháp cũ, mời trả lời lại nhóm 3–9 vì không thể suy ra chính xác từng câu.
- **Để sau.** Chỉ gửi `{"skipped":true}`. Không gửi lựa chọn dở dang, không tính là đã khảo sát. Cho học ngay theo lộ trình mặc định, dùng chuyện quán nước nếu chưa có lựa chọn cũ. Cho mở lại từ Hồ sơ thay vì hỏi lại mỗi lần đăng nhập.

Ví dụ dưới đây minh họa dữ liệu gửi khi người học muốn thử SQL rồi tới AI, trả lời Có ở câu 3 và 4, học năm hai và thích bóng đá. Bộ ghép nhận `daLam = ["ham-vong-lap"]`. Kết quả dự kiến bắt đầu ở `F01` với 49 bài còn lại.

```json
{
  "career_target": "nhieu-mang",
  "areas": ["database", "ai"],
  "skill_detail": ["py-ham-lap", "py-xu-ly-loi"],
  "time": "2-4h",
  "interest": "football",
  "year": "2",
  "skipped": false
}
```

**Giới hạn sử dụng.** Theo [#106, điểm 1–2](https://github.com/ProgrammingEdu-USTH/pe-usth/issues/106#issuecomment-7895705017), khảo sát tự nguyện. Khách lưu trên máy, khi đăng ký mới chuyển lên tài khoản. Tài khoản thật lưu ở máy chủ. Theo [#29, điểm 3–4](https://github.com/ProgrammingEdu-USTH/pe-usth/issues/29#issuecomment-7487031525), không dùng khảo sát hay sự kiện học của người dùng PE để huấn luyện, không gửi dữ liệu người học cho chatbot. Tài liệu này chỉ đặc tả nội dung và cách quy đổi, không nạp dữ liệu vào DB.
