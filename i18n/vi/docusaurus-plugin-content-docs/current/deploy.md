---
sidebar_label: Triển khai dự án
title: Hướng dẫn triển khai AI Short | Vercel và Docker cấu hình một chạm
description: Triển khai nhanh dự án AI Short! Hỗ trợ Vercel, Cloudflare, Docker với nhiều cách khác nhau, kèm hướng dẫn tùy chỉnh cấu hình và cập nhật tự động.
---

# Triển khai dự án

> **Đối tượng độc giả**: nhà phát triển muốn tự triển khai hoặc tùy chỉnh AiShort. Người dùng thông thường chỉ cần dùng [aishort.top](https://www.aishort.top), không cần đọc trang này.

## Chọn hình thức triển khai

Trước tiên hãy chọn một hình thức triển khai theo nhu cầu:

| Hình thức                            | Backend                        | Mô tả                                                                                                                                                |
| ------------------------------------ | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Triển khai tiêu chuẩn** (mặc định) | Dùng chung backend chính thức  | Sau khi fork có thể tùy chỉnh tên trang, mô tả, prompt… (xem [Cấu hình và tùy chỉnh](./deploy/configuration)); đăng nhập, yêu thích, cộng đồng, đồng bộ dùng được ngay |
| **Phiên bản triển khai ngoại tuyến** | Không backend, dữ liệu trong trình duyệt | Dành cho mạng nội bộ doanh nghiệp, mạng chính phủ… không có Internet, không cần tài khoản                                                  |
| **Tự triển khai đầy đủ có backend**  | Backend độc lập                | Cần hệ thống tài khoản riêng, dữ liệu tự chủ hoàn toàn, cộng đồng riêng                                                                             |

Hai hình thức đầu chỉ cần làm theo trang này. Với hình thức thứ ba, do dịch vụ backend chưa được mã nguồn mở, hãy [gửi email cho tác giả](mailto:qingwhat@gmail.com) mô tả ngắn gọn tình huống sử dụng và quy mô, bạn sẽ nhận được phương án triển khai và hỗ trợ.

## Tài liệu triển khai

Tài liệu được chia thành các trang theo quy trình triển khai, tra cứu khi cần:

- **[Triển khai tiêu chuẩn](./deploy/standard)** —— dùng chung backend chính thức, hỗ trợ bốn cách: build cục bộ, Vercel, Cloudflare Pages, Docker.
- **[Phiên bản triển khai ngoại tuyến](./deploy/offline)** —— giải pháp ngoại tuyến cho mạng nội bộ doanh nghiệp, mạng chính phủ và môi trường không có Internet, không cần backend và tài khoản.
- **[Cấu hình và tùy chỉnh](./deploy/configuration)** —— sửa tiêu đề, mô tả, prompt của trang và kết nối backend tùy chỉnh.
- **[Bật cập nhật đồng bộ](./deploy/sync-updates)** —— giúp bản fork theo kịp upstream, không bị tụt lại về tính năng.
