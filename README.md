# LƯỢT GIẶT — SKD1111 / Cinematic Web + Prototype

Website trình diễn đề án cải tiến dịch vụ máy giặt dùng chung tại nhà trọ/KTX, được dựng từ `SKD1111_De3_Bo_noi_dung.md`. Sản phẩm gồm hai web riêng như đặc tả Phần D của tài liệu:

- **W1 — Web trình diễn:** `index.html` kể câu chuyện dự án theo dạng scrollytelling; có quy trình Design Thinking, ba kỹ thuật Ideate, bảng điểm phương án, giải pháp ba lớp, bảng kiểm thử, lưới phản hồi và máy tính tác động ΔT. Toàn bộ Phần 0, A–G của Markdown được giữ bên dưới trong mục “Hồ sơ dự án”.
- **W2 — Prototype “Lượt Giặt”:** `prototype.html` mô phỏng trạng thái FREE/RUNNING/DONE, hàng chờ FIFO, thời gian ân hạn G, HOLD, báo sự cố và góc chủ trọ. Dữ liệu lưu bằng `localStorage` trên trình duyệt.

## Chạy

1. Giải nén ZIP.
2. Mở `index.html` bằng Chrome/Edge; nhấn “Mở prototype” để mở W2.
3. Để chạy bằng máy chủ cục bộ:

```bash
python -m http.server 8000
```

Mở `http://localhost:8000`.

## Chế độ prototype

- `prototype.html?demo=1&v=A`: demo ×60 (1 giây thật = 1 phút mô phỏng), bố cục A.
- `prototype.html?demo=1&v=B`: demo ×60, bố cục B.
- Bỏ `demo=1` để chạy thời gian tỷ lệ 1:1 trong bản mẫu cục bộ.
- Nút ↻ đặt lại dữ liệu trên trình duyệt hiện tại.

## Nội dung và nguồn

Nguồn nội dung duy nhất là `source-materials/SKD1111_De3_Bo_noi_dung.md`. Giữ nguyên các nhãn `[CẦN SỐ THẬT]`, `[GIẢ ĐỊNH]`, điểm số, tham số và ví dụ giả định. Không có số liệu khảo sát, phỏng vấn hay kết quả kiểm thử nào được tự điền.

Các điểm số A=65, B=87, C=58 và ví dụ tác động N=30, f=2, t_trước=15, t_sau=5 được hiển thị kèm cảnh báo rằng đây là dữ liệu giả định/minh họa trong nguồn.

## Giới hạn kỹ thuật

- Prototype không kết nối máy giặt thật, không đồng bộ giữa thiết bị và không có backend.
- Không gửi Web Push, SMS, Zalo, email hay thông báo cho chủ trọ; mọi “nhắc” chỉ là mô phỏng tại trang.
- Thời lượng chế độ giặt 30/45/75 phút là số mẫu của mô hình dữ liệu, phải đo trên máy thật trước khi dùng.
- Dữ liệu số phòng, hàng chờ và nhật ký sự cố chỉ lưu trên trình duyệt hiện tại; không lưu tên, số điện thoại hay thông tin cá nhân khác.
- `?demo=1` seed trạng thái máy đang chạy còn khoảng 23 phút mô phỏng để trình diễn nhanh; dữ liệu demo không phải dữ liệu thực.
- Chưa có thông báo đẩy chạy nền; nền tảng iOS/Android cần được thử thực tế như tài liệu gốc yêu cầu.

## Kiểm thử đã thực hiện khi đóng gói

Kiểm tra cú pháp JavaScript bằng `node --check`, HTML parse được, không có ID trùng, liên kết nội bộ và file tham chiếu cục bộ đều tồn tại; file MD được giữ nguyên byte trong gói. Đã thử mở bằng Chromium trong môi trường dựng nhưng điều hướng bị chính sách quản trị chặn (`ERR_BLOCKED_BY_ADMINISTRATOR`), vì vậy chưa xác nhận được tương tác end-to-end trên trình duyệt. Không tuyên bố đã kiểm thử với máy giặt hoặc người dùng thật; cần mở lại trên thiết bị thực tế để kiểm tra hiển thị, luồng thao tác và thời lượng giặt.
