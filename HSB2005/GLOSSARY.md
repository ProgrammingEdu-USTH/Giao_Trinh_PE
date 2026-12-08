# Tổng quan CNTT (HSB2005)

Ngôn ngữ miền dùng chung cho khóa học tương tác nhập môn công nghệ thông tin dành cho sinh viên năm nhất không chuyên tại HSB, xây dựng quanh bối cảnh **Quán Cà Phê Sách** và nhân vật Minh.

## Language

### Cấu trúc khóa học và học tập

**Chương (Chapter)**:
Nhóm chủ đề lớn của khóa học, tương ứng với một phân nhóm kiến thức trong **Ngân hàng câu hỏi (Question Bank)**.
_Avoid_: Học phần, phần học, module

**Bài học (Lesson)**:
Đơn vị học ngắn từ 5 đến 8 phút tập trung vào một chủ đề con thuộc một **Chương (Chapter)**, gắn với bối cảnh **Quán Cà Phê Sách**.
_Avoid_: Tập, chuyên đề, bài giảng

**Ngân hàng câu hỏi (Question Bank)**:
Tập hợp 416 câu trắc nghiệm chuẩn của môn Tổng quan CNTT, đóng vai trò thước đo kết quả học tập cho toàn khóa.
_Avoid_: Bộ đề, kho đề thi

**Câu phủ (Covered Question)**:
Câu hỏi trong **Ngân hàng câu hỏi (Question Bank)** (định danh bằng số thứ tự STT) mà nội dung của một **Bài học (Lesson)** chuẩn bị trực tiếp cho người học.
_Avoid_: Câu liên quan, câu đính kèm

**Lịch ôn câu sai (Spaced Review)**:
Cơ chế nhắc người học ôn lại các câu từng trả lời sai sau các mốc 1 ngày, 3 ngày và 7 ngày.
_Avoid_: Bài tập về nhà, kiểm tra lại

**Quán Cà Phê Sách**:
Bối cảnh đời thường xuyên suốt khóa học gắn với nhân vật Minh và chiếc máy tính thu ngân, trong đó mỗi **Bài học (Lesson)** bắt đầu từ một câu hỏi thực tế của Minh.
_Avoid_: Kịch bản phụ, ví dụ minh họa rời rạc

### Chương 2 — Bài 1: Bên trong thùng máy

**Đơn vị hệ thống (System unit)**:
Vỏ máy chứa các thành phần điện tử của máy tính được sử dụng để xử lý dữ liệu.
_Avoid_: Cục CPU, cây máy tính

**Bo mạch chủ (Motherboard)**:
Bo mạch chính bên trong **Đơn vị hệ thống (System unit)**, là nền kết nối toàn bộ các thành phần điện tử của máy tính lại với nhau.
_Avoid_: Bảng chính, mạch tổng

**Chip máy tính (Computer chip)**:
Mảnh vật liệu bán dẫn nhỏ, thường làm từ silicon, trên đó các mạch tích hợp được khắc lên.
_Avoid_: Con chip, vi mạch chung chung

**Khe mở rộng (Expansion slot)**:
Khe cắm trên **Bo mạch chủ (Motherboard)** dùng để lắp các **Card mở rộng (Adapter card)**.
_Avoid_: Khe cắm chung chung, ổ cắm

**Card mở rộng (Adapter card)**:
Bảng mạch phụ gắn vào **Khe mở rộng (Expansion slot)** nhằm bổ sung hoặc nâng cấp tính năng cho máy tính.
_Avoid_: Thẻ cắm thêm, bo phụ

**Cổng (Port)**:
Điểm kết nối trên **Đơn vị hệ thống (System unit)** nơi một thiết bị ngoại vi gắn vào hoặc giao tiếp với máy tính.
_Avoid_: Giắc cắm chung chung, khe nối

**Kênh truyền (Bus)**:
Kênh điện bên trong mạch máy tính nơi các **Bit** dữ liệu truyền đi giữa các thành phần.
_Avoid_: Dây dẫn, cáp nối

**Độ rộng bus (Bus width)**:
Số **Bit** mà một **Kênh truyền (Bus)** có thể vận chuyển đồng thời trong cùng một lúc, chẳng hạn 64 bit đối với bus hệ thống 64-bit.
_Avoid_: Tốc độ bus, số cổng bus

### Chương 2 — Bài 2: CPU làm việc

**Bộ xử lý (Processor / CPU)**:
Con **Chip máy tính (Computer chip)** trung tâm diễn giải và thực hiện hầu hết các chỉ thị để vận hành máy tính.
_Avoid_: Cục máy, thùng CPU

**Khối điều khiển (Control unit)**:
Thành phần bên trong **Bộ xử lý (Processor / CPU)** chỉ đạo, điều phối hầu hết các hoạt động và giải mã chỉ thị của máy tính.
_Avoid_: Bộ ra lệnh, bộ xử lý phụ

**Khối số học/logic (ALU)**:
Thành phần bên trong **Bộ xử lý (Processor / CPU)** thực hiện các phép toán số học, so sánh và các phép toán logic.
_Avoid_: Máy tính nhẩm, khối toán

**Thanh ghi (Register)**:
Vùng nhớ tạm dung lượng rất nhỏ và tốc độ cực cao nằm ngay trong **Bộ xử lý (Processor / CPU)** để giữ tạm dữ liệu đang xử lý.
_Avoid_: Bộ nhớ chính, ổ lưu tạm

**Chu kỳ máy (Machine cycle)**:
Vòng bốn bước lặp lại mà **Bộ xử lý (Processor / CPU)** thực hiện cho mỗi chỉ thị, theo thứ tự Nạp lệnh (Fetch), Giải mã (Decode), Thực thi (Execute) và Lưu trữ (Store).
_Avoid_: Vòng lặp CPU, chu kỳ đồng hồ

**Xử lý đường ống (Pipelining)**:
Kỹ thuật tổ chức **Chu kỳ máy (Machine cycle)** gối đầu, trong đó **Bộ xử lý (Processor / CPU)** bắt đầu nạp chỉ thị kế tiếp trước khi chỉ thị trước hoàn tất.
_Avoid_: Đa nhân, chạy tuần tự

**Đồng hồ hệ thống (System clock)**:
Mạch tinh thể thạch anh nhỏ phát xung nhịp đều đặn giúp **Bộ xử lý (Processor / CPU)** kiểm soát thời gian của mọi hoạt động máy tính.
_Avoid_: Đồng hồ xem giờ, pin CMOS

### Chương 2 — Bài 3: Máy tính đếm bằng 0 và 1

**Hệ nhị phân (Binary system)**:
Hệ thống số chỉ sử dụng hai chữ số duy nhất là 0 và 1 để biểu diễn hai trạng thái điện Tắt và Bật trong máy tính.
_Avoid_: Hệ hai số, mã máy chung chung

**Bit**:
Đơn vị dữ liệu nhỏ nhất trong máy tính, chỉ nhận một trong hai giá trị là 0 hoặc 1.
_Avoid_: Ký tự, byte

**Byte**:
Đơn vị dữ liệu gồm 8 **Bit** được nhóm lại thành một đơn vị, cung cấp 256 tổ hợp khác nhau để biểu diễn một ký tự.
_Avoid_: Từ khóa, cụm số

**Lược đồ mã hóa (Coding scheme)**:
Tiêu chuẩn quy ước cách đổi qua lại giữa ký tự và chuỗi nhị phân để các thành phần máy tính giao tiếp thống nhất, chẳng hạn **ASCII** hoặc **Unicode**.
_Avoid_: Giao thức mạng, loại bộ nhớ

**ASCII**:
Một **Lược đồ mã hóa (Coding scheme)** phổ biến dùng 8 **Bit** (1 **Byte**) để biểu diễn tối đa 256 ký tự, chủ yếu cho bảng chữ cái tiếng Anh, chữ số và dấu câu.
_Avoid_: Bộ nhớ ASCII, giao thức ASCII

**Unicode**:
Một **Lược đồ mã hóa (Coding scheme)** dùng từ 16 **Bit** trở lên, có khả năng biểu diễn hơn 65.000 ký tự của hầu hết ngôn ngữ trên thế giới bao gồm tiếng Việt có dấu.
_Avoid_: Phông chữ, bộ gõ

**Mã quét (Scan code)**:
Tín hiệu mã do bàn phím tạo ra khi nhấn một phím, được gửi đến **Đơn vị hệ thống (System unit)** để chuyển đổi thành mã nhị phân theo **ASCII**.
_Avoid_: Mã hiển thị màn hình, ký tự ROM
