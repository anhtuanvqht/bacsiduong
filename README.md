# Website BS. Nguyễn Hồng Dương

Landing page giới thiệu **BS. Nguyễn Hồng Dương** — Khoa Phẫu thuật Thẩm mỹ, Bệnh viện Da liễu Đà Nẵng,
và Phòng khám Thẩm mỹ BS Nguyễn Dương (346 Nguyễn Tri Phương, P. Hoà Cường, TP. Đà Nẵng).

## Đặc điểm

- Trang tĩnh thuần HTML/CSS/JS, không cần build, không phụ thuộc framework
- **4 ngôn ngữ**: Tiếng Việt · English · 한국어 · 中文 — chuyển ngữ tức thời, tự nhận diện ngôn ngữ trình duyệt, ghi nhớ lựa chọn trong `localStorage`
- Tối ưu riêng cho điện thoại: thanh hành động cố định (Gọi / Zalo / Đặt lịch), quy trình dạng vuốt ngang
- Mục đánh giá lấy số liệu từ Google Maps (4,8★ / 163 lượt)

## Cấu trúc

```
index.html      Toàn bộ nội dung trang
style.css       Giao diện + phần tối ưu mobile
i18n.js         Từ điển 4 ngôn ngữ (sửa nội dung ở đây)
app.js          Chuyển ngữ, menu, hiệu ứng, form
img/            Ảnh bác sĩ, phòng khám, thiết bị
.nojekyll       Tắt Jekyll khi chạy GitHub Pages
```

## Chỉnh nội dung

Mọi chữ hiển thị nằm trong `i18n.js`, gom theo 4 khối `vi` / `en` / `ko` / `zh`.
Sửa giá trị của key nào thì cả 4 ngôn ngữ cần sửa key đó cho khớp.

## Deploy bằng GitHub Pages

1. Settings → Pages → Source: **Deploy from a branch**
2. Branch: `main`, thư mục `/ (root)` → Save
3. Vài phút sau trang chạy tại `https://<tài-khoản>.github.io/<tên-repo>/`

Gắn tên miền riêng: thêm file `CNAME` chứa đúng một dòng là tên miền, rồi trỏ DNS về GitHub Pages.

## Việc còn lại

- [ ] Form đăng ký hiện chỉ hiện màn hình cảm ơn, **chưa gửi dữ liệu đi đâu** — cần nối Google Sheet / Zalo OA / Pancake
- [ ] Số "3.000+ ca điều trị da mỗi năm" ở thanh thống kê là số tạm, cần thay bằng số thật
- [ ] Danh mục phẫu thuật mí cần bác sĩ duyệt lại, bỏ mục không thực hiện
- [ ] Điểm Google 4,8 / 163 lượt là số tĩnh, cập nhật định kỳ
