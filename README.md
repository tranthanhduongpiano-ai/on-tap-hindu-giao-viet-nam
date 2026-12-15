# Ôn tập Hindu giáo ở Việt Nam

Trang web học bài cho môn Hindu giáo ở Việt Nam (học kỳ 1, năm học 2026-2027). Mỗi chủ đề đi qua ba nhịp:

- **Chuyện**: một tình huống dẫn vào vấn đề, dựng lại từ chính dữ kiện trong bài ôn.
- **Hiểu**: nội dung đầy đủ của chủ đề, kèm một hình tương tác (tháp ba lớp, bậc thang chức sắc, máy đổi năm Saka, tang lễ như một lần sinh lại...).
- **Nhớ**: mẹo nhớ, khung “Nhớ nhanh”, dàn ý trả lời và câu hỏi tự kiểm tra.

Ngoài 14 chủ đề còn có: lịch ôn 5 ngày, 50 câu tự kiểm tra (tự chấm, lưu kết quả), 48 thẻ thuật ngữ lật được, niên biểu 31 mốc, trang “đêm trước ngày thi” và danh mục tài liệu tham khảo.

Tiến độ học (bài đã xong, kết quả tự chấm) chỉ lưu trong trình duyệt của máy đang dùng.

## Cấu trúc

- `index.html`: khung trang.
- `assets/css/site.css`: giao diện.
- `assets/js/data.js`: nội dung bài ôn, sinh tự động từ file Word.
- `assets/js/stories.js`: phần chuyện mở đầu và dữ liệu cho hình tương tác.
- `assets/js/app.js`: điều hướng, hình tương tác, tự kiểm tra, thẻ ghi nhớ.
- `assets/fonts/`: phông Literata và Bricolage Grotesque (giấy phép SIL OFL, kèm theo).
- `tools/`: công cụ chuyển file Word thành `data.js`.

Trang là web tĩnh, không cần cài đặt hay build; mở bằng GitHub Pages hoặc bất kỳ máy chủ web tĩnh nào.

Khi sửa CSS hoặc JS, tăng số `?v=` ở các đường dẫn trong `index.html` để trình duyệt lấy bản mới thay vì bản cũ còn lưu tạm.
