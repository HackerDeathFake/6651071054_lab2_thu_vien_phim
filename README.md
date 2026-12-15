# Thư viện phim (6651071054_LAB2)

Bài thực hành buổi 2 môn Thiết kế web. Sinh viên: Phạm Minh Phúc, MSSV 6651071054.

- S = 35, D = 5 (Thư viện phim), F = 4, C = 1 (Emerald #059669)
- 3 tính năng bắt buộc: kéo-thả sắp xếp (dnd-kit), CRUD cục bộ hoàn chỉnh, Toast thông báo
- Công nghệ: Vite, React 18, TypeScript (strict), Tailwind CSS 3, React Router v6, Vitest, ESLint

## Chạy dự án

```bash
npm install
npm run dev        # chạy thử
npm run test       # chạy Vitest
npx tsc --noEmit   # kiểm tra kiểu
npx eslint .       # kiểm tra lint
npm run build      # build production
```

Dữ liệu mẫu nằm ở `src/data/data.json` (22 phim). Mọi thay đổi (thêm, sửa, xóa, sắp xếp) được lưu vào `localStorage`.
