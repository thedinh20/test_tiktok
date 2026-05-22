# 📱 Short Video Application (TikTok/Reels Clone)

Dự án ứng dụng xem video ngắn được xây dựng bằng **Next.js** và **Tailwind CSS**, mô phỏng trải nghiệm tương tự TikTok, Instagram Reels và YouTube Shorts với hệ thống Snap Scroll mượt mà, Auto Play/Pause và giao diện tối ưu cho thiết bị di động.

## 🚀 Getting Started

### Cài đặt dependencies

```bash
npm install
```

Hoặc:

```bash
yarn install
pnpm install
bun install
```

### Chạy Development Server

```bash
npm run dev
```

Hoặc:

```bash
yarn dev
pnpm dev
bun dev
```

Mở trình duyệt tại:

```bash
http://localhost:3000
```

Bạn có thể chỉnh sửa giao diện tại:

```bash
app/page.tsx
```
### Auto Play / Pause

Ứng dụng sử dụng `IntersectionObserver` để theo dõi video:

- Video hiển thị trên 60% màn hình → tự động `play()`
- Video bị cuộn khỏi màn hình → tự động `pause()`

## 🌐 Deploy on Vercel

1. Push source code lên GitHub/GitLab/Bitbucket

```bash
git push origin main
```

2. Truy cập:

```bash
https://vercel.com
```

3. Import repository và nhấn Deploy

Vercel sẽ tự động build và deploy ứng dụng Next.js.

## 📚 Documentation

- Next.js: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com
- Vercel: https://vercel.com/docs
