# 📝 PROJECT DOCUMENTATION: MINI-TOEIC GRADE 8 BUILDER (V1.0)

## 1. PHÂN TÍCH HỆ THỐNG (SYSTEM OVERVIEW)
- **Mục tiêu:** Tạo đề thi trắc nghiệm tiếng Anh lớp 8 (Unit 1) theo format TOEIC.
- **Môi trường:** Ubuntu 24.04.
- **Địa chỉ Server:** http://192.168.1.46:5555
- **Công nghệ:** Python (Generator), HTML/JS/CSS (Frontend), Markdown (Database).

## 2. CẤU TRÚC THƯ MỤC (DIRECTORY TREE)
/root/05.TOEIC/TOEIC_E8_U1
├── data/
│   ├── exam1.md          <-- Kho câu hỏi (30 câu hiện tại)
├── resources/            <-- Assets gốc (Ảnh, Audio)
├── dist/                 <-- Thư mục chạy Web (Production)
│   ├── assets/js/        <-- questions.js (sinh ra từ gen-exam.py)
│   ├── index.html        <-- Giao diện (sinh ra từ gen-index.py)
│   └── resources -> link <-- Symlink để Web Server truy cập được Assets
├── gen-exam.py           <-- Tool chuyển đổi MD -> JS (Database pack)
└── gen-index.py          <-- Tool cấu hình số câu, thời gian -> HTML

## 3. QUY TRÌNH VẬN HÀNH (WORKFLOW)
1. **Update Data:** Sửa nội dung câu hỏi trong `data/exam1.md`.
2. **Build Data:** Chạy `python3 gen-exam.py`.
3. **Build Frontend:** Chạy `python3 gen-index.py` (Cấu hình N_QUESTIONS, TIME).
4. **Deploy:** `cd ~ && python3 -m http.server 5555` (Chạy từ Root để tránh lỗi path).

## 4. QUY ƯỚC DỮ LIỆU (DATA CONVENTION - exam1.md)
Định dạng: `ID | Image | Audio | Diff | Question | A | B | C | D | Correct | Rationale`
- **Diff:** 1 (Dễ - 50%), 2 (Trung bình - 30%), 3 (Khó - 20%).
- **Media:** Nếu không có thì để `None`. Nếu có, để đường dẫn `resources/...`.

## 5. CÁC CONCEPT ĐÃ INJECT (KNOWLEDGE BASE)
- **Grammar:** Gerunds after verbs of liking/disliking (Enjoy, Love, Hate, Detest, Fancy, Mind...).
- **Vocabulary:** Leisure activities, DIY, Socializing, Cloud watching, Addicted to, Hooked on.
- **Skills:** Listening (Part 1, 2), Reading (Part 5).

## 6. LƯU Ý KỸ THUẬT (SYSADMIN NOTES)
- **Pathing:** Luôn chạy Server từ thư mục gốc để `dist/index.html` gọi được `resources/` mà không cần nhảy folder cha (`../`).
- **Security:** Chạy Web Server bằng quyền root (như hiện tại) giúp access mọi tài nguyên nhưng cần cẩn thận với Symlinks trỏ ra ngoài project.
- **UI:** Đã tích hợp Feedback Đúng/Sai (Màu xanh/đỏ) và Highlight đáp án đúng khi làm sai.
