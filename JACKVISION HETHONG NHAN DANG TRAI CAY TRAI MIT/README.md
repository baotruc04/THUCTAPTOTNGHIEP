# JackVision – Hệ thống thông minh nhận dạng và phân tích cây/trái mít

Hệ thống ứng dụng Trí tuệ Nhân tạo (AI) và Xử lý ảnh để hỗ trợ nông dân nhận diện bệnh hại trên lá, thân cây mít và phân tích đánh giá độ chín của trái mít thông qua Camera/Hình ảnh.

## Yêu Cầu Hệ Thống

- Node.js (v18 trở lên)
- MySQL (v8.0 trở lên)

## Cách Vận Hành Dự Án JackVision

### 1. Cấu hình Cơ sở dữ liệu (Database)

Dự án sử dụng cơ sở dữ liệu có tên `jackvision_db`. Bạn cần đảm bảo đã chạy file SQL để tạo cơ sở dữ liệu (`database/jackvision_db.sql`).

Các thông tin kết nối CSDL được lưu trong file `server/.env`. Mặc định:
```env
PORT=5002
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Baotruc2004!
DB_NAME=jackvision_db
DB_PORT=3306
JWT_SECRET=jackvision_secret_123
```

### 2. Khởi chạy Server (Backend)

Mở một Terminal (hoặc Command Prompt) và chạy các lệnh sau:

```bash
cd "d:\VibeCoding\THUCTAPTOTNGHIEP\JACKVISION HETHONG NHAN DANG TRAI CAY TRAI MIT\server"
npm install
npm run dev
```

Server sẽ chạy ở địa chỉ: `http://localhost:5002`

### 3. Khởi chạy Client (Frontend)

Mở một Terminal khác (giữ nguyên Terminal của Server) và chạy các lệnh sau:

```bash
cd "d:\VibeCoding\THUCTAPTOTNGHIEP\JACKVISION HETHONG NHAN DANG TRAI CAY TRAI MIT\client"
npm install
npm run dev
```

Client sẽ chạy ở địa chỉ: `http://localhost:8081`. Bạn có thể mở trình duyệt và truy cập vào đường dẫn này.

## Tài Khoản Đăng Nhập Hệ Thống

Mật khẩu chung cho tất cả các tài khoản mặc định dưới đây là: **`123456`**

Dưới đây là các tài khoản mặc định:

| Vai trò | Email đăng nhập | Quyền hạn |
| :--- | :--- | :--- |
| **Quản trị viên (ADMIN)** | `admin@jackvision.vn` | Xem thống kê toàn hệ thống, quản lý người dùng và lịch sử phân tích AI. |
| **Nông dân (FARMER)** | `nongdan1@jackvision.vn` | Quản lý thông tin vườn mít, chụp ảnh/quét camera chẩn đoán bệnh, sử dụng Chatbot AI tư vấn chăm sóc. |

> **Mẹo:** Ngoài 2 tài khoản mặc định trên, hệ thống cũng có tính năng **Đăng ký (Register)**. Bạn hoàn toàn có thể tự tạo cho mình một tài khoản Nông dân riêng ngay trên màn hình Đăng nhập bằng cách chọn tính năng "Chưa có tài khoản? Đăng ký ngay".

## Các Tính Năng Chính
1. **Quét Camera AI:** Mở webcam hoặc tải ảnh lên để hệ thống phân tích bệnh hại hoặc độ chín của mít.
2. **Chatbot Nông nghiệp:** Tư vấn kiến thức trồng trọt và chữa bệnh cho cây.
3. **Lịch sử Chẩn đoán:** Xem lại các kết quả đã được AI phân tích.
4. **Quản lý Vườn:** Lưu trữ thông tin và trạng thái sức khỏe của từng vườn mít.
