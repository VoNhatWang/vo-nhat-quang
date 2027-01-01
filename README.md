# Võ Nhật Quang — Portfolio

Portfolio tĩnh dùng Astro, TypeScript, Tailwind CSS và Markdown. URL triển khai là
https://vonhatwang.github.io/vo-nhat-quang/.

## Chạy local

Dùng Node.js 24 trở lên và npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Astro dùng đường dẫn gốc `/vo-nhat-quang/` ở cả dev và production. Terminal báo
địa chỉ preview, ví dụ `http://localhost:4321/vo-nhat-quang/`.

## Sửa nội dung

| Nội dung | Vị trí |
| --- | --- |
| Giới thiệu và liên kết | `src/data/profile.ts` |
| CTF write-ups | Mỗi bài một file Markdown trong `src/content/writeups/` |
| CVE công khai | `src/data/cves.json`, mỗi mục có `cve`, `title` và `url` |
| Chứng chỉ | `src/data/certificates.json`, mỗi mục có `title`, `issuer`, `issued` và tùy chọn `url` |
| Thành tích WangDefender | `src/data/profile.ts` và `src/pages/achievements/wangdefender.astro` |
| Bảng màu tối | `src/styles/global.css` |

Đặt `issued` theo dạng `YYYY-MM-DD` để sắp xếp được theo thời gian. Với bài
Markdown, tăng `order` để bài xuất hiện trước trong danh sách. Bài KCSC là bản
biên tập tập trung vào tổng quan và bài học phòng thủ.

## Deploy

Trong repo GitHub, mở **Settings → Pages → Build and deployment** và chọn
**GitHub Actions**. Workflow `.github/workflows/deploy.yml` kiểm tra kiểu,
build và publish thư mục `dist/` khi có push lên nhánh triển khai.

Khi dùng project Pages, `site` là host GitHub Pages và `base` là đường dẫn
repo. Giữ cấu hình này đồng nhất với URL thực tế để liên kết và sitemap hoạt động.

## Tham khảo UI

[Patchstack](https://patchstack.com/) là tham chiếu cho typography sans-serif,
bố cục và chuyển động. Portfolio dùng Geist, Doto, nền than pha đỏ và điểm nhấn đỏ gạch trầm.
Nội dung website viết bằng tiếng Anh.

Hàng Platforms dùng [Tabler Icons](https://tabler.io/icons) và [biểu tượng Patchstack](https://patchstack.com/favicon.png).

## Bộ đếm lượt ghé

Footer dùng [CounterAPI.com](https://counterapi.com/) với một bộ đếm chung cho toàn
site. Lượt mở đầu tiên của mỗi phiên tab trên GitHub Pages được ghi nhận. Các lần
điều hướng tiếp theo và bản preview chỉ đọc. Bộ đếm là ước lượng lượt ghé và dùng
session storage để hạn chế đếm lặp trong cùng tab.
