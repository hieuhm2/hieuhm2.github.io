# Personal Portfolio

Trang portfolio cá nhân dựng bằng [Astro](https://astro.build), theo phong cách của
[michryan.com](https://michryan.com/): navbar cố định, trang Home dạng profile card + bio,
Research với danh sách công bố, Work dạng timeline, Projects có filter theo tag,
và Contact.

## Chạy thử

```sh
npm install
npm run dev
```

Mở http://localhost:4321

## Cách chỉnh sửa nội dung

Toàn bộ nội dung cá nhân nằm trong các file dữ liệu dưới `src/data/`, tách riêng khỏi giao diện —
sửa các file này là đủ, không cần đụng vào `.astro`:

| File | Nội dung |
| --- | --- |
| `src/data/profile.ts` | Tên, chức danh, trường, ảnh đại diện, social links, Interests, Education |
| `src/data/journey.ts` | Timeline tổng hợp ở trang Home, mỗi mốc link tới trang chi tiết |
| `src/data/research.ts` | Danh sách công bố khoa học (featured + đầy đủ) |
| `src/data/work.ts` | Kinh nghiệm làm việc (timeline) |
| `src/data/teaching.ts` | Kinh nghiệm giảng dạy / trợ giảng (timeline). Trang đang ẩn: đổi `src/pages/_teaching.astro` thành `teaching.astro` và thêm lại mục trong `Navbar.astro` để bật |
| `src/data/projects.ts` | Danh sách dự án + category để lọc |

Đoạn bio giới thiệu ở trang Home (`src/pages/index.astro`) và đoạn intro ở trang Contact
(`src/pages/contact.astro`) là văn xuôi nên được viết trực tiếp trong 2 file đó.

### Ảnh

- Ảnh đại diện: thay `public/profile.jpg` (jpg/png đều được), rồi đổi
  `photo` trong `profile.ts` cho khớp đường dẫn.
- Ảnh bài báo / dự án: bỏ vào `public/research/` hoặc `public/projects/`, rồi cập nhật
  trường `image` tương ứng trong `research.ts` / `projects.ts`.
- CV: `public/cv.pdf`, là bản công khai đã bỏ số điện thoại và vài chi tiết nội bộ của công ty.

## Build & Deploy

```sh
npm run build      # xuất ra ./dist
npm run preview    # xem thử bản build
```

Mỗi lần push lên `main`, GitHub Actions tự build và đăng lên https://hieuhm2.github.io
(xem `.github/workflows/deploy.yml`).

## Blog sau này

Dự án chọn Astro sẵn cho việc mở rộng viết blog kỹ thuật sau này qua
[Content Collections](https://docs.astro.build/en/guides/content-collections/) — khi cần,
chỉ cần tạo `src/content/blog/` với các file Markdown/MDX và một trang `src/pages/blog/[...slug].astro`
để render, không cần đổi stack.
