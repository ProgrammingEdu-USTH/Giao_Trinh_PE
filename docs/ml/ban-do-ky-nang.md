# Bản đồ kỹ năng Python phân tích dữ liệu

[Bản CSV](ban-do-ky-nang.csv) và [bản JSON](ban-do-ky-nang.json) có cùng 179 bài của `PE_Python_DA` theo cùng thứ tự. Mỗi dòng dữ liệu gắn một bài với một kỹ năng chính. Ví dụ, `PD14` dạy tổng hợp theo nhóm (`tong-hop-nhom`), bậc vừa, cần học `PD13` trước và dự kiến mất 11 phút.

Tệp CSV dùng UTF-8 và dấu phẩy để phân cách năm cột. Cột `can_hoc_truoc` chứa một mảng JSON trong mỗi ô, chẳng hạn `[]` cho PY01 và `["PY11","PY16"]` cho PY17. Trong Python, dùng `csv.DictReader` để đọc từng dòng, sau đó dùng `json.loads` cho cột này và `int` cho `thoi_luong_phut`.

## Cách đọc năm trường

- `bai_id` giữ nguyên `id` trong [giáo trình](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/dd2203f67b4571b59311fd9fd4b04069d7653d29/PE_Python_DA/source/course.json). Mỗi mã xuất hiện một lần.
- `ky_nang` mô tả việc người học phải làm được. Khi một bài có nhiều chủ đề, ưu tiên thao tác mà bài tập yêu cầu hoặc sản phẩm cuối bài.
- `bac` giữ độ khó do người soạn đặt trong `level`. Ba mức lần lượt là `Cơ bản` → `cơ bản` (54 bài), `Trung cấp` → `vừa` (81 bài) và `Nâng cao` → `nâng cao` (44 bài).
- `can_hoc_truoc` giữ các mã trực tiếp trong `before` (287 quan hệ). Chỉ `PY01` có danh sách rỗng. Để dựng lộ trình đến một bài, lần ngược các mã này, lấy mỗi bài một lần rồi giữ thứ tự trong bảng.
- `thoi_luong_phut` lấy `estimated_minutes` theo `lesson_code` từ [bản dựng pe-usth](https://github.com/ProgrammingEdu-USTH/pe-usth/blob/c8d2fe98f495358aff5621aa4451af8051b439cd/scripts/pe-da/out/lessons.json). [Công thức ước tính](https://github.com/ProgrammingEdu-USTH/pe-usth/blob/c8d2fe98f495358aff5621aa4451af8051b439cd/scripts/pe-da/build.py#L1532) dựa trên nội dung và bài tập, không dùng lịch sử học. Cả khóa có 2.435 phút, mỗi bài 8–22 phút.

## 29 kỹ năng

| Nhãn | Người học làm được gì? | Ví dụ | Số bài |
|---|---|---|---:|
| `moi-truong` | Chọn trình thông dịch, chạy notebook và quản lý phiên bản bằng Git | PY02 | 4 |
| `kieu-va-phep-tinh` | Gán biến, đổi kiểu và tính biểu thức Python | PY01 | 3 |
| `van-ban` | Tách, chuẩn hóa và tìm mẫu trong chuỗi | PY06 | 4 |
| `dieu-khien` | Rẽ nhánh, lặp và chọn điều kiện dừng | PY09 | 3 |
| `cau-truc-du-lieu` | Chọn và sử dụng list, tuple, bytes, dict hoặc set | PY10 | 5 |
| `ham-va-mo-dun` | Viết hàm, truyền hàm và tổ chức mã thành mô-đun, gói | PY16 | 4 |
| `xu-ly-loi` | Xác định lỗi thụt lề và xử lý ngoại lệ khi nhập dữ liệu | PY18 | 2 |
| `mang-numpy` | Tạo, chọn, đổi chiều và sắp xếp mảng theo chỉ số | NP01 | 12 |
| `tinh-tren-mang` | Tính theo phần tử, theo trục và bằng phép nhân ma trận | NP04 | 8 |
| `loc-va-gan-nhan` | Lọc theo điều kiện và gán nhãn theo khoảng | NP13 | 5 |
| `thong-ke` | Tính và diễn giải trung bình, phân bố, tỷ lệ và cỡ mẫu | NP16 | 5 |
| `lay-mau` | Sinh dữ liệu thử và lấy mẫu có thể lặp lại | NP22 | 3 |
| `nhap-xuat-bang` | Đọc bảng từ tệp, chọn cột và giữ đúng kiểu dữ liệu | NP21 | 8 |
| `bang-pandas` | Tạo bảng, chọn theo nhãn hoặc vị trí và biến đổi cột | PD01 | 6 |
| `kiem-tra-du-lieu` | Làm sạch dữ liệu, kiểm tra khóa, đơn vị và đối chiếu tổng | NP17 | 8 |
| `tong-hop-nhom` | Gom nhóm, tính chỉ số từng nhóm và lập bảng chéo | PD14 | 4 |
| `ghep-va-doi-dang` | Nối bảng, kiểm số dòng và chuyển đổi giữa dạng dài và rộng | PD16 | 5 |
| `thoi-gian` | Đọc mốc thời gian, đổi múi giờ và phân tích theo kỳ | PD21 | 6 |
| `sql-python` | Kết nối, truy vấn SQL và nhận kết quả trong Python | PD29 | 2 |
| `bieu-do` | Chọn và dựng biểu đồ từ bảng, chuỗi số hoặc lưới tọa độ | VZ01 | 10 |
| `trinh-bay-hinh` | Chọn trục, nhãn, màu, bố cục và kiểm tra hình khi xuất | VZ09 | 7 |
| `bieu-do-thong-ke` | Đọc phân bố, xu hướng và độ bất định trên biểu đồ | VZ06 | 7 |
| `bieu-do-tuong-tac` | Cập nhật biểu đồ theo sự kiện, bộ lọc hoặc khung hình | VZ20 | 6 |
| `bao-cao` | Trình bày kết luận, đơn vị và giới hạn của số liệu | PD32 | 4 |
| `doi-tuong` | Mô hình hóa đối tượng và tổ chức hành vi bằng lớp | SY05 | 7 |
| `tep-va-luu-tru` | Đọc, ghi, nén tệp và khôi phục trạng thái | SY15 | 9 |
| `tien-trinh` | Tạo, lập lịch, giám sát và nối các tiến trình | CT01 | 11 |
| `dong-thoi` | Phối hợp tác vụ, chia sẻ dữ liệu và đồng bộ luồng hoặc tiến trình | CT09 | 9 |
| `giao-dien` | Dựng giao diện, bố trí điều khiển và xử lý thao tác người dùng | SY14 | 12 |

## Những bài cần cân nhắc khi dùng nhãn

- **EX07, NP23.** EX07 có cả bytecode và số nguyên lớn. Chọn `xu-ly-loi` vì bài yêu cầu phân biệt lỗi thụt lề. NP23 có bước gán nhãn nhưng phần chính là tính tổng theo trục, nên chọn `tinh-tren-mang`.
- **SY26, GU11.** SY26 vừa chia gói vừa chuyển dữ liệu thành đối tượng, chọn `doi-tuong` theo yêu cầu đóng gói và đa hình. GU11 dùng giao diện để luyện chuyển kết quả từ luồng nền qua hàng đợi, nên chọn `dong-thoi`.
- **TH04, TH06, TH07.** Cả ba cùng dùng bảng bán hàng. TH04 yêu cầu diễn giải tỷ lệ (`thong-ke`), TH06 đối chiếu tổng nhóm với tổng bảng (`kiem-tra-du-lieu`), TH07 trình bày kết luận kèm giới hạn (`bao-cao`).

**Thứ tự học.** VZ03, VZ22, VZ24, VZ27, RC01, GU01, EX04 và TH01 đều có bài cần học trước ở bậc cao hơn. Khi xếp lộ trình, ưu tiên quan hệ học trước. Cả hai bản đặt EX08 trước VZ28 và VZ29, EX05 trước CT14 để thỏa cả 287 quan hệ.
