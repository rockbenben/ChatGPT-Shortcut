---
sidebar_label: Triển khai tiêu chuẩn
title: Triển khai tiêu chuẩn AI Short | Build cục bộ, Vercel, Cloudflare, Docker
description: Hướng dẫn triển khai tiêu chuẩn AI Short, dùng chung backend chính thức, hỗ trợ build cục bộ, triển khai một cú nhấp trên Vercel, Cloudflare Pages và Docker, dùng được ngay.
---

# Triển khai tiêu chuẩn

Dùng chung backend chính thức, dùng được ngay. Trước tiên hãy fork dự án, sau đó chọn một cách triển khai.

**Yêu cầu môi trường**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) trở lên, hỗ trợ macOS, Windows (bao gồm WSL) và Linux. Khi build còn cần truy cập mạng (để lấy ảnh chụp nhanh prompt cộng đồng; nếu không lấy được sẽ dùng ảnh chụp cục bộ, không ảnh hưởng đến việc build thành công).

![Sơ đồ triển khai tiêu chuẩn: sau khi fork dự án, triển khai bằng build cục bộ, Vercel, Cloudflare Pages hoặc Docker, dùng ngay backend chính thức dùng chung (đăng nhập, yêu thích, cộng đồng, bình luận, đồng bộ giữa thiết bị)](/img/docs/standard-deploy-topology.svg)

## Build cục bộ

```shell
# cài đặt phụ thuộc
yarn

# phát triển cục bộ
yarn start

# build: build toàn bộ 18 ngôn ngữ theo từng khối (build một lần sẽ hết bộ nhớ), sản phẩm trong thư mục build; chỉ cần một ngôn ngữ xem --locale bên dưới
yarn build
```

> **Chỉ build một số ngôn ngữ**: dùng `yarn build --locale <locale>` (ví dụ `zh-Hans`, `en`, `ja`… danh sách locale đầy đủ xem trong `scripts/i18nLocales.mjs`).
>
> ⚠ Khi chỉ định **một locale không phải mặc định**, ngôn ngữ đó sẽ thành gốc của trang (sản phẩm nằm trực tiếp trong `build/`, URL không có tiền tố `/en/`). Muốn tạo nhiều ngôn ngữ cùng lúc, hãy liệt kê tất cả locale trong **cùng một** lệnh, ngôn ngữ mặc định đứng trước: `yarn build --locale zh-Hans --locale en` (→ `build/` gốc tiếng Trung + `build/en/`). Với toàn bộ 18 ngôn ngữ, dùng trực tiếp `yarn build` (tự động chia khối + gộp sitemap).

Sau khi build xong, `build/` là sản phẩm có thể triển khai lên bất kỳ máy chủ tĩnh nào; tại máy cục bộ có thể chạy `yarn serve` để xem trước.

> Hook pre trước khi build tự động chạy `scripts/generate.mjs`: tạo kiểu tĩnh cho antd, vỏ của hơn 5000 trang chi tiết prompt, ảnh chụp nhanh cộng đồng… Lần build đầu chậm hơn là bình thường.

## Triển khai trên Vercel

Nhấp nút bên dưới để triển khai lên Vercel chỉ với một cú nhấp:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **Lưu ý**: bản miễn phí của Vercel có thể báo lỗi do thiếu bộ nhớ. Hãy chuyển sang triển khai một ngôn ngữ — vào **Settings → Build & Deployment → Build Command** của dự án, nhấp **Override** và đổi thành lệnh cho một ngôn ngữ (tiếng Trung `yarn build --locale zh-Hans`, tiếng Bồ Đào Nha `yarn build --locale pt`, các ngôn ngữ khác tương tự).
>
> Nếu muốn sau này theo dõi cập nhật upstream chỉ với một cú nhấp, hãy dùng Fork thay vì tạo kho mới, chi tiết xem [Bật cập nhật đồng bộ](./sync-updates).

## Triển khai trên Cloudflare Pages

Trước tiên 👉 [fork dự án](https://github.com/rockbenben/ChatGPT-Shortcut/fork), sau đó làm theo các bước:

1. Mở [trang tạo Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages), chọn **Connect to Git**. Nếu bị đưa đến trang Create a Worker, lối vào Pages nằm ở mục **Get started** phía dưới
2. Liên kết kho vừa fork
3. Cấu hình build:
   - **Build command**: `yarn build --locale zh-Hans` (đổi locale theo ngôn ngữ cần triển khai, tiếng Bồ Đào Nha dùng `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. Nhấp **Triển khai** và chờ Cloudflare Pages build xong

> **Không thể bỏ qua `YARN_VERSION`**: hệ thống build v3 của Cloudflare mặc định dùng Yarn 4.9.1 và không còn suy ra phiên bản từ `yarn.lock` như v2. Kho này dùng lockfile của Yarn Classic v1, nếu không khóa phiên bản sẽ bị Yarn 4 tiếp quản. Không cần đặt Node — v3 mặc định dùng 22.16.0, đã vượt yêu cầu 22.12 trở lên của dự án.

Từ đó, mỗi lần đẩy mã mới sẽ tự động kích hoạt build và triển khai.

## Triển khai bằng Docker

Triển khai bằng một dòng lệnh:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

Hoặc dùng `docker-compose`:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

Image được build và đẩy lên khi GitHub phát hành phiên bản, hỗ trợ cả amd64 và arm64; `latest` cập nhật theo bản chính thức. Bạn cũng có thể build trực tiếp trong thư mục gốc của kho này:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## Tài liệu liên quan

- [Cấu hình và tùy chỉnh](./configuration) - Sửa tiêu đề, prompt và backend của trang
- [Phiên bản triển khai ngoại tuyến](./offline) - Giải pháp ngoại tuyến cho môi trường không có Internet
- [Bật cập nhật đồng bộ](./sync-updates) - Giúp bản fork theo kịp upstream
