CREATE DATABASE IF NOT EXISTS jackvision_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE jackvision_db;

-- 1. Bảng users: Tài khoản Nông dân, Admin
CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  role ENUM('ADMIN', 'FARMER') DEFAULT 'FARMER',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Bảng gardens: Thông tin vườn mít
CREATE TABLE IF NOT EXISTS gardens (
  garden_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  location VARCHAR(255),
  area_sqm FLOAT,
  num_trees INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 3. Bảng diagnoses: Lịch sử nhận diện bệnh hại và độ chín
CREATE TABLE IF NOT EXISTS diagnoses (
  diagnosis_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  garden_id INT NULL,
  image_url TEXT NOT NULL,
  diagnosis_type ENUM('DISEASE', 'RIPENESS') NOT NULL,
  result_label VARCHAR(100) NOT NULL,
  confidence FLOAT,
  recommendation TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (garden_id) REFERENCES gardens(garden_id) ON DELETE SET NULL
);

-- 4. Bảng chat_sessions & messages: Lịch sử tư vấn với Chatbot AI
CREATE TABLE IF NOT EXISTS chat_sessions (
  session_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  diagnosis_id INT NULL,
  title VARCHAR(150) DEFAULT 'Chat Session',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (diagnosis_id) REFERENCES diagnoses(diagnosis_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS messages (
  message_id INT AUTO_INCREMENT PRIMARY KEY,
  session_id INT NOT NULL,
  sender ENUM('USER', 'BOT') NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (session_id) REFERENCES chat_sessions(session_id) ON DELETE CASCADE
);

-- 5. Bảng care_logs: Nhật ký chăm sóc vườn
CREATE TABLE IF NOT EXISTS care_logs (
  log_id INT AUTO_INCREMENT PRIMARY KEY,
  garden_id INT NOT NULL,
  activity_type ENUM('WATERING', 'FERTILIZING', 'PESTICIDE', 'PRUNING', 'HARVEST', 'OTHER') NOT NULL,
  description TEXT,
  activity_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (garden_id) REFERENCES gardens(garden_id) ON DELETE CASCADE
);

-- Insert Seed Data
INSERT INTO users (email, password_hash, full_name, role) VALUES 
('admin@jackvision.vn', '$2b$10$z04YEefPoGr2UnW5g.aS9uGaSqO0I.PelKqY0FH4nNVSs9M/W3VP.', 'Admin Hệ Thống', 'ADMIN'),
('nongdan1@jackvision.vn', '$2b$10$z04YEefPoGr2UnW5g.aS9uGaSqO0I.PelKqY0FH4nNVSs9M/W3VP.', 'Nguyễn Văn A', 'FARMER');

INSERT INTO gardens (user_id, name, location, area_sqm, num_trees) VALUES
(2, 'Vườn Mít Thái A', 'Cái Bè, Tiền Giang', 5000, 300);

INSERT INTO diagnoses (user_id, garden_id, image_url, diagnosis_type, result_label, confidence, recommendation) VALUES
(2, 1, 'https://res.cloudinary.com/demo/image/upload/sample.jpg', 'DISEASE', 'Bệnh thối nhũn', 0.92, 'Cắt bỏ phần thối, dùng thuốc Aliette 800WG.'),
(2, 1, 'https://res.cloudinary.com/demo/image/upload/sample2.jpg', 'RIPENESS', 'Đã chín', 0.95, 'Có thể thu hoạch ngay hôm nay.');
