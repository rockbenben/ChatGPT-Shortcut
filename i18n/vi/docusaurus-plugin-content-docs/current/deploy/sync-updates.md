---
sidebar_label: Bật cập nhật đồng bộ
title: Cập nhật đồng bộ AI Short | Bản fork tự theo kịp upstream
description: Giúp bản fork AI Short của bạn theo kịp cập nhật upstream — giải quyết việc Vercel không thông báo cập nhật, dùng Sync fork của GitHub hoặc hợp nhất thủ công.
---

# Bật cập nhật đồng bộ

Khi triển khai một cú nhấp bằng Vercel, Vercel mặc định **tạo một kho mới** thay vì fork, vì vậy nó không nhận biết được cập nhật upstream và dự án sẽ mãi dừng ở phiên bản cũ. Cách khắc phục là fork trước rồi mới nhập bản fork vào Vercel:

1. Trên trang GitHub của dự án, nhấp nút **Fork** ở góc trên bên phải
2. Mở [trang tạo dự án mới của Vercel](https://vercel.com/new), tại mục Import Git Repository chọn kho vừa fork và triển khai
3. Từ đó, mỗi lần đồng bộ upstream, Vercel sẽ tự động build lại

## Đồng bộ mã nguồn upstream

### Cách 1: Đồng bộ trên trang GitHub (khuyến nghị)

1. Mở trang kho bạn đã fork
2. Phía trên bộ chọn nhánh, nhấp **Sync fork**
3. Nhấp **Update branch**

Sau khi đồng bộ, Vercel sẽ tự động kích hoạt một lần triển khai. Đây là tính năng gốc của GitHub, không cần cấu hình thêm Actions.

### Cách 2: Hợp nhất thủ công tại máy

```bash
# thêm kho upstream (chỉ một lần)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# lấy cập nhật upstream
git fetch upstream

# hợp nhất vào nhánh của bạn (chọn main hoặc speedup/data-retrieval theo nhánh triển khai)
git checkout main
git merge upstream/main

# đẩy trở lại bản fork của bạn
git push origin main
```

Bạn cũng có thể tham khảo [tài liệu GitHub về đồng bộ fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork).

## Lưu ý

- **Chọn nhánh**: `main` là nền mã nguồn mở (không quảng cáo/thống kê), `speedup/data-retrieval` là nhánh triển khai trực tuyến, phiên bản ngoại tuyến dùng `offline`. Hãy đồng bộ nhánh tương ứng với cách triển khai của bạn.
- **Tập trung nội dung tùy chỉnh**: sau khi sửa tiêu đề trang, prompt hoặc cấu hình, đồng bộ upstream có thể phát sinh xung đột. Hãy đặt các thay đổi tùy chỉnh vào commit riêng, khi xung đột thì giữ lại phần của bạn.
- **Đừng đồng bộ `gh-pages`**: đó là nhánh sản phẩm triển khai, do Actions tự động cập nhật.
- Nhấp Star / Watch cho dự án để nhận thông báo tính năng mới kịp thời.
