# Bài cần học trước và mức độ của 181 bài Database

[Bảng lộ trình](database.html) · [Dữ liệu JSON](database.json) · [Script kiểm tra](kiem_tra_database.py) · [Issue #18](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/issues/18)

## Dùng dữ liệu để ghép lộ trình

Mỗi bài có ba trường. `bai_id` là mã duy nhất, `can_hoc_truoc` liệt kê các mã cần học trước và `muc_do` nhận một trong ba giá trị `cơ bản`, `trung cấp`, `nâng cao`. Tên trường mức độ và nhãn trung cấp theo #18. Bản đồ Python #13 dùng `bac` và nhãn `vừa`.

```json
{
  "bai_id": "Z03",
  "can_hoc_truoc": ["S18", "D09", "A04", "A05", "B03"],
  "muc_do": "nâng cao"
}
```

Bắt đầu từ bài đích, lần ngược **tất cả** điều kiện của mỗi bài đến khi gặp `F01`. Giữ mỗi mã một lần, sau đó lấy các bài đã tìm được theo thứ tự trong JSON. Với nhiều đích, gộp các tập mã rồi mới đếm bài. Mức độ dùng để mô tả từng bài. Lọc theo mức độ trước khi tìm bài cần học có thể làm mất kiến thức nền.

## Nguồn và cách phân mức

Mức độ là đề xuất biên soạn theo thao tác mà người học phải tự làm. Tên khóa cho biết bài nằm ở đâu. Chẳng hạn AD67 thuộc khóa nâng cao và được xếp trung cấp vì người học so sánh kiến trúc, đọc câu lệnh mẫu và giải thích một tình huống ứng dụng.

Nguồn là [gói Advanced_DB tại 03d8950](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/tree/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced). Danh mục 85 bài trong [baseline/manifest.json](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/manifest.json) trùng với `baselineLessons` của [manifest tổng](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/manifest.json), nên chỉ tính một lần. Khóa nâng cao gồm 85 bài AD và 11 bài bổ trợ USTH.

| Nhóm | Cơ bản | Trung cấp | Nâng cao | Tổng bài | Quan hệ trực tiếp |
|---|---:|---:|---:|---:|---:|
| Database | 14 | 39 | 32 | 85 | 360 |
| Database nâng cao · AD | 0 | 1 | 84 | 85 | 246 |
| Database nâng cao · USTH | 0 | 8 | 3 | 11 | 29 |
| **Tổng** | **14** | **48** | **119** | **181** | **635** |

- **Cơ bản** gồm F01–F02, M01–M04, C01–C02 và S01–S06. Người học đọc bảng nhỏ, mô tả dữ liệu, tạo bảng và thực hiện truy vấn đầu tiên.
- **Trung cấp** gồm các bài còn lại về mô hình, SQL, thiết kế và hệ thống trước phần chuyên sâu, hai dự án Z01–Z02, AD67, USTH01–06 và USTH08–09. M05 và M06 thuộc chặng nền tảng nhưng yêu cầu dùng đồ thị, xác suất hoặc ước tính chi phí.
- **Nâng cao** gồm D07–D08, A01–A05, B01–B04, I06, T05, T07, P01–P09, O01–O07, Z03–Z04, AD01–AD66, AD68–AD85 và USTH07, USTH10–11. Các bài này yêu cầu phân tích cơ chế, kiểm tra tình huống biên hoặc phối hợp nhiều phần trong cùng hệ thống.

## Bốn dự án

Bốn tệp nguồn đều có dòng “Học trước” ở đầu bài. Trong [đồ thị thử nghiệm của nhóm web](https://github.com/ProgrammingEdu-USTH/pe-usth/blob/dd578127cb627b053b72972c846c4437d26124fb/frontend/src/lib/lo-trinh/can-hoc-truoc.json), danh sách của cả bốn mã đang rỗng. Bảng dưới ghi riêng số điều kiện nêu trực tiếp và số bài cần đi qua, **tính cả bài đích**.

| Đích và nguồn | Học trước | Trực tiếp | Cả lộ trình |
|---|---|---:|---:|
| [Z01 · Company](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/Z01.md#L3) | S01–S03, S12, D01–D06 | 10 | 30 |
| [Z02 · Northwind](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/Z02.md#L3) | S01–S17, D01–D06 | 23 | 35 |
| [Z03 · Ứng dụng và phân tích](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/Z03.md#L3) | S18, D09, A04–A05, B03 | 5 | 41 |
| [Z04 · Hệ thống](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/Z04.md#L3) | I01–I06, Q01–Q04, T01–T07, P01–P09 | 26 | 66 |

Học cả bốn dự án cần **74 bài khác nhau**, gồm 70 bài chuẩn bị và 4 dự án. Chẳng hạn S12 là điều kiện trực tiếp của Z01 và Z02. Trong lộ trình chung, người học chỉ cần học S12 một lần.

## Cách kiểm tra

Chạy trong thư mục `docs/ml` với Python 3.9 trở lên. Có thể thêm đường dẫn tệp JSON sau tên script để kiểm bản khác.

```sh
python3 kiem_tra_database.py
```

Mã thoát 0 cho biết dữ liệu hợp lệ. Với bản này, script báo 181 bài, 635 quan hệ, đủ bốn dự án và không có vòng lặp. Mã thoát 1 kèm thông báo lỗi khi thiếu bài, thừa hoặc trùng mã, sai mức, trỏ tới mã lạ, lặp điều kiện, thiếu điều kiện của dự án hoặc có chu trình. Script dùng danh mục độc lập với tệp đầu vào. Kiểm tra tự động chỉ xác nhận cấu trúc và các điều kiện đã quy định.

Chạy `python3 thu_loi_database.py` để thử [bộ kiểm tra](thu_loi_database.py) với hai tệp hợp lệ và 82 tệp lỗi, trong đó có 64 lần bỏ riêng từng điều kiện của Z01–Z04. Script tạo dữ liệu thử trong thư mục tạm.

## Cách xác định bài cần học trước

1. Dùng các mã bắt buộc ở đầu bài, mở rộng cả hai đầu của dải mã. Giữ mã được ghi rõ kể cả khi người học cũng đi qua nó ở một bước trung gian. Chỉ gắn mã cho kiến thức viết bằng lời nếu có bài dạy đúng thao tác đó.
2. Với AD01–AD61, đối chiếu cả `before` và đầu bài. Chẳng hạn [AD61](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD61.md#L163) cũng dùng SQL đệ quy ở AD10. Với AD62–AD85, [script tách 24 bài](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/research/finalize_proposal.py#L14-L42) chép `before` của bài gốc cho bài mới. Cả 24 cặp đều có cùng danh sách trong manifest. Dùng các mã bắt buộc viết riêng ở đầu bài mới. Tổng cộng 37 trong 85 bài AD có danh sách trực tiếp khác `before`.
3. Phân biệt “học sau” với “học cùng”, “nên” và “khi cần”. Với bài bổ trợ chỉ gợi ý học song song, chọn kiến thức nền để làm bài tập và ghi lý do ở bảng dưới. Các bài ôn thêm không tự động trở thành điều kiện bắt buộc.

## Kết quả soát 25 bài

Giữ nguyên 22 bài. Đổi mức của **AD67**, điều chỉnh các bài cần học trước của **AD78** và **USTH10**. Mỗi mã ở cột đầu dẫn đến phần mở đầu của bài. Liên kết ở cột cuối dẫn đến bài tập đã dùng để đối chiếu.

| Bài | Cần học trước | Mức độ | Căn cứ lựa chọn |
|---|---|---|---|
| [A03](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/A03.md#L3) | S04, S05 | nâng cao | Giữ S04 và S05. Đầu bài cho phép ôn chỉ mục ngay tại chỗ. Bài tập về khoảng cách và hộp bao chỉ cần hiểu cách lọc ứng viên, nên I05 là lựa chọn ôn thêm. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/A03.md#L28) |
| [B01](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/B01.md#L3) | S07, S08 | nâng cao | Giữ S07 và S08. Bài có phần ôn kiến trúc trước khi mô phỏng map, shuffle, reduce và tính trung bình từ nhiều nhóm. P01 là lựa chọn ôn thêm. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/B01.md#L30) |
| [I03](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/I03.md#L3) | I01, I02, S07 | trung cấp | Cụm “biết phép nhóm/tổng” ứng với GROUP BY và SUM ở S07. Người học cần hiểu cách tổng hợp khi so sánh lượng dữ liệu đọc theo hàng và theo cột. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/I03.md#L33) |
| [I04](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/I04.md#L3) | M06, I02, S04 | trung cấp | S04 dạy SELECT và WHERE. Hai thao tác này dùng để chọn giá trị hoặc một khoảng khi đối chiếu kết quả tìm trên cây với EXPLAIN. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/I04.md#L60) |
| [Q01](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/Q01.md#L3) | I01, I02, I03, I04, M06, S04 | trung cấp | Dùng S04 cho yêu cầu “SQL cơ bản”. Bài tập so sánh quét bảng với tra chỉ mục theo độ chọn lọc của điều kiện WHERE. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/Q01.md#L33) |
| [Q02](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/Q02.md#L3) | Q01, I02, M06, S08 | trung cấp | S08 dạy phép nối và số dòng kết quả. Bài tập đếm cặp khớp khi một khóa xuất hiện nhiều lần ở cả hai bảng cần đúng kiến thức này. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/Q02.md#L53) |
| [Q04](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/Q04.md#L3) | Q01, Q02, Q03, I04, S07, S08 | trung cấp | S07 bao quát nhóm và tổng hợp, S08 bao quát phép nối. Cả hai cần cho việc đối chiếu kết quả truy vấn, bảng tổng hợp và kế hoạch thực thi. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/Q04.md#L64) |
| [T01](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/T01.md#L3) | M02, M05, S12 | trung cấp | S12 dạy INSERT, UPDATE, DELETE và giao dịch đầu tiên. Bài tập yêu cầu theo dõi số dư, cập nhật đồng thời và kết quả sau ROLLBACK. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/baseline/lessons/T01.md#L43) |
| [AD54](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD54.md#L3) | P09, AD51, AD81 | nâng cao | Đầu bài ghi rõ AD81. Người học cần hiểu cách kiểm tra giao dịch trước khi xét cách chọn lịch sử chung. Giữ thứ tự AD81 rồi AD54. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD54.md#L57) |
| [AD57](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD57.md#L3) | AD55, AD14, S18, O07 | nâng cao | Đầu bài liệt kê cả S18 và O07 sau dấu chấm phẩy. Giữ đủ bốn mã để học về kiểu dữ liệu, hàm mở rộng và truy cập bảng ngoài. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD57.md#L174) |
| [AD67](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD67.md#L3) | C01 | trung cấp | Giữ C01 và xếp trung cấp. Sáu bài tập yêu cầu so sánh CSV với DBMS, đọc SQL có sẵn và mô tả kiến trúc ứng dụng. Chuỗi SQL trong manifest được chép từ AD01. Người học cần biết ứng dụng cơ bản, nhưng đầu bài không chỉ định thêm mã cụ thể. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD67.md#L112) |
| [AD78](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD78.md#L3) | AD01, S10, S11, AD35 | nâng cao | Giữ AD01, S10, S11 và AD35 theo đầu bài. Các bài tập xét EXISTS, NULL, nhóm rỗng và tính tương đương khi viết lại truy vấn. Bỏ Q04, AD36 và AD18 do chép từ AD37. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD78.md#L84) |
| [AD81](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD81.md#L3) | P09, AD51 | nâng cao | Giữ P09 và AD51. Đầu bài chỉ dẫn sang AD54 khi cần tìm hiểu đồng thuận. Đặt AD54 làm điều kiện ở đây sẽ gây vòng lặp vì AD54 đã yêu cầu AD81. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD81.md#L75) |
| [AD82](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD82.md#L3) | P09, AD51 | nâng cao | Giữ P09 và AD51 cho bài theo dõi biến đổi trạng thái và truy vấn sổ cái. Đề bài khuyên học AD81 trước, còn AD54 là tài liệu về đồng thuận. Cả hai đều là gợi ý. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD82.md#L105) |
| [USTH01](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH01.md#L3) | C01 | trung cấp | Chọn C01 làm nền về DBMS để so sánh kiến trúc và phân loại công việc của hệ dữ liệu. Đầu bài cho học song song với AD67. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH01.md#L77) |
| [USTH02](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH02.md#L3) | C02, C03, C04 | trung cấp | Đầu bài yêu cầu học sau C02–C04. Bài tập dùng miền giá trị, khóa, đại số quan hệ và số lần xuất hiện của dòng. Có thể học song song với AD01 và AD03. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH02.md#L124) |
| [USTH03](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH03.md#L3) | F02, S01, S02, S03, S04, S05, S06 | trung cấp | Chọn F02 và S01–S06 cho thao tác MySQL, kiểu dữ liệu, tạo bảng, khóa ngoại và NULL. Bài tự hướng dẫn cập nhật dữ liệu. AD01 và AD10–AD12 có thể học song song. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH03.md#L204) |
| [USTH04](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH04.md#L3) | USTH02, USTH03 | trung cấp | Dùng USTH02 cho đại số quan hệ và USTH03 cho SQL. Bài tập yêu cầu viết phép nối theo cả hai cách và kiểm tra dòng trùng. Đầu bài cũng cho phép dùng nền tảng tương đương. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH04.md#L125) |
| [USTH05](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH05.md#L3) | D04 | trung cấp | D04 cung cấp phụ thuộc hàm, bao đóng và khóa ứng viên để giải bài tập. Bài có phần hướng dẫn chuẩn hóa, nên có thể học D05, D06 và AD03–AD08 bổ sung. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH05.md#L108) |
| [USTH06](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH06.md#L3) | D01, C02 | trung cấp | Chọn D01 và C02 để xác định thực thể, khóa, vai trò và số lượng liên kết. Đầu bài chỉ đề nghị ôn AD03 hoặc USTH05 khi cần. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH06.md#L102) |
| [USTH07](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH07.md#L3) | I04, S12, S13, S14, S15 | nâng cao | I04 cung cấp kiến thức chỉ mục. S12–S15 bao quát cập nhật, view, thủ tục và trigger cho bài thực hành nhiều dòng. AD27–AD30, AD53 và AD85 có thể học song song. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH07.md#L244) |
| [USTH08](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH08.md#L3) | USTH06 | trung cấp | Dùng USTH06 làm nền để đọc sơ đồ Chen, phân biệt thực thể yếu và chuyển ví dụ Music, University sang bảng có đủ khóa. Có thể học AD09 song song. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH08.md#L80) |
| [USTH09](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH09.md#L3) | D09, S12 | trung cấp | D09 dạy cách chuyển yêu cầu thành thiết kế và kiểm thử. Giữ cả S12 cho tình huống sửa dữ liệu có điều kiện. S12 đã nằm trong lộ trình D09 nên chỉ học một lần. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH09.md#L80) |
| [USTH10](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH10.md#L3) | USTH03, USTH04, S14 | nâng cao | Giữ USTH03 và USTH04 cho phần tạo bảng, khóa ngoại, phép nối và báo cáo. Giữ S14 vì P3.11 yêu cầu viết thủ tục. Cả 36 nhiệm vụ đều dùng lược đồ cho sẵn, nên có thể học USTH05 song song. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH10.md#L41) |
| [USTH11](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH11.md#L3) | USTH04, USTH09 | nâng cao | Dùng USTH04 cho truy vấn và USTH09 cho yêu cầu báo cáo. Bài tập cần xác định mỗi dòng đại diện cho gì, cách tính với NULL và cách xử lý đồng hạng. Hai view mẫu được phép thay bằng truy vấn tương đương. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH11.md#L51) |

## Bảy bài khác được soát theo cùng cách

Khi kiểm tra toàn bộ các bài tách từ bài gốc, có thêm bảy trường hợp cần bỏ điều kiện chép thừa. AD62–AD66 vẫn đi qua đủ các bài cũ. Chỉ AD77 và AD80 trong nhóm này có lộ trình ngắn hơn.

| Bài | Bỏ khỏi danh sách trực tiếp | Căn cứ lựa chọn |
|---|---|---|
| [AD62](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD62.md#L3) | P07 | Giữ AD51 và AD52 theo đầu bài. P07 đã có trong lộ trình AD51. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD62.md#L74) |
| [AD63](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD63.md#L3) | T04, AD38 | Giữ AD39, AD41 và AD42. T04 và AD38 đã có trong lộ trình đến các bài này. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD63.md#L94) |
| [AD64](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD64.md#L3) | P02, AD46 | Giữ AD47 và AD31. Lộ trình AD47 đã bao gồm P02 và AD46. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD64.md#L112) |
| [AD65](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD65.md#L3) | P07 | Giữ đủ dải AD39–AD42 cùng AD50 và AD51. P07 đã có trong lộ trình AD51. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD65.md#L105) |
| [AD66](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD66.md#L3) | P07, AD42 | Giữ AD51 và AD47. P07 và AD42 đã có trong lộ trình AD51. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD66.md#L98) |
| [AD77](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD77.md#L3) | AD32 | Giữ Q02, AD76 và AD30. Bài tập tính chi phí nối bằng vòng lặp và chỉ mục. Phần sắp xếp ngoài ở AD32 thuộc lộ trình bài gốc AD33. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD77.md#L85) |
| [AD80](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD80.md#L3) | AD47 | Giữ AD33–AD36 và P04–P05. Bài tập xét lập lịch, trao đổi dữ liệu và chạy lại tác vụ. AD47 về phân vùng và chuyển dữ liệu thuộc lộ trình bài gốc AD48. [Bài tập](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/AD80.md#L115) |

## Điểm còn phân vân

**[USTH04](https://github.com/ProgrammingEdu-USTH/Giao_Trinh_PE/blob/03d8950a348fd374db8ac99ea670de1ac9ac0553/PE_Database_Advanced/lessons/USTH04.md#L3) có hai cách vào bài.** Phần mở đầu chấp nhận USTH02 và USTH03 hoặc nền tảng tương đương. Bản này dùng cả hai mã làm đường mặc định cho người học mới. Danh sách `can_hoc_truoc` chỉ biểu diễn các điều kiện phải cùng thỏa mãn. Nếu nhóm muốn miễn một trong hai bài, cần thống nhất cách xác nhận người học đã có kiến thức tương đương. Chưa có quy tắc miễn tự động trong dữ liệu này.
