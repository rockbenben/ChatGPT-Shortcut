---
sidebar_label: Phiên bản ngoại tuyến (mạng nội bộ)
title: Triển khai ngoại tuyến AI Short | Mạng nội bộ doanh nghiệp không cần máy chủ ngoài
description: Phiên bản ngoại tuyến của AI Short dành cho doanh nghiệp và nhóm không thể truy cập Internet. Không cần máy chủ backend, không cần đăng ký tài khoản, dữ liệu lưu trong trình duyệt và dùng được ngay.
---

# Phiên bản triển khai ngoại tuyến

> **Đối tượng độc giả**: quản trị viên IT hoặc người phụ trách kỹ thuật chịu trách nhiệm triển khai. Người dùng thông thường chỉ cần truy cập địa chỉ mạng nội bộ do quản trị viên triển khai, không cần đọc trang này.

**Tình huống áp dụng**: mạng nội bộ doanh nghiệp, mạng chính phủ, môi trường bảo mật, mạng trường học… những môi trường **không thể hoặc không thuận tiện truy cập Internet**.

Không backend, không cần đăng ký — mọi dữ liệu lưu trong trình duyệt. Sau khi triển khai, nhóm nội bộ mở trình duyệt là dùng được.

## Cách nhóm sử dụng

Phiên bản ngoại tuyến là trang web tĩnh thuần túy. Sau khi triển khai lên máy chủ nội bộ, thành viên truy cập địa chỉ nội bộ bằng trình duyệt là dùng được:

1. **Quản trị viên** triển khai phiên bản ngoại tuyến lên máy chủ nội bộ (ví dụ `http://192.168.1.100:3000`)
2. **Thành viên trong nhóm** mở địa chỉ đó bằng trình duyệt để duyệt, tìm kiếm và sao chép prompt
3. **Mục yêu thích và prompt tự tạo của mỗi người lưu trong trình duyệt của chính họ**, không ảnh hưởng lẫn nhau
4. Không cần đăng ký tài khoản, không cần cài phần mềm, mở là dùng

![Kiến trúc dữ liệu phiên bản ngoại tuyến: một máy chủ nội bộ lưu thư viện prompt chia sẻ chỉ đọc, còn yêu thích, prompt, thứ tự và thẻ của mỗi người nằm trong localStorage của trình duyệt riêng, độc lập và không cần tài khoản](/img/docs/offline-architecture.svg)

:::tip[Lưu ý]

Thư viện prompt (prompt tuyển chọn) là dữ liệu tĩnh được đóng gói khi build, mọi người dùng đều thấy nội dung giống nhau. Mục yêu thích, prompt tự tạo, thứ tự và thẻ của mỗi người được lưu trong localStorage của trình duyệt tương ứng, độc lập với nhau.

:::

## Khác biệt so với phiên bản trực tuyến

| Tính năng | Phiên bản trực tuyến | Phiên bản ngoại tuyến |
| ---- | ------ | ------ |
| Duyệt/tìm kiếm/lọc prompt | ✅ | ✅ |
| Sao chép prompt / điền biến số | ✅ | ✅ |
| Quản lý yêu thích | Lưu trên máy chủ | Lưu trong trình duyệt |
| Prompt tùy chỉnh | Lưu trên máy chủ | Lưu trong trình duyệt |
| Bộ sưu tập của tôi (kéo thả sắp xếp, thẻ 11 màu) | ✅ | ✅ |
| Trang Tài khoản của tôi (tên hiển thị cục bộ/cấp độ/quản lý dữ liệu) | ✅ | ✅ (không mật khẩu, không đăng nhập) |
| Hệ thống cấp độ (L00–L09) | ✅ | ✅ |
| Hỗ trợ đa ngôn ngữ (18 ngôn ngữ) | ✅ | ✅ |
| Nhập/xuất dữ liệu | ✅ | ✅ (định dạng tương thích) |
| Trang chi tiết prompt | ✅ | ✅ (dữ liệu tĩnh, không bình luận) |
| Đăng ký/đăng nhập người dùng | ✅ | ❌ (không cần tài khoản) |
| Danh sách prompt cộng đồng / bỏ phiếu | ✅ | ❌ (trang danh sách báo chỉ dùng được trực tuyến) |
| Bình luận, thảo luận, trả lời AI | ✅ | ❌ |

## Lưu trữ dữ liệu

Dữ liệu của mỗi người được lưu trong localStorage của **trình duyệt của chính họ**, độc lập với máy chủ:

| Dữ liệu | Khóa lưu trữ | Mô tả |
| ---- | ------ | ---- |
| Danh sách yêu thích | `local_favorites` | Mảng ID các prompt đã lưu |
| Prompt tự tạo | `local_user_prompts` | Dữ liệu prompt do người dùng tạo |
| Thứ tự sắp xếp | `local_myspace_order` | Thứ tự thẻ trong Bộ sưu tập của tôi |
| Thẻ tùy chỉnh | `local_custom_tags` | Định nghĩa thẻ và quan hệ gán thẻ |
| Tên hiển thị cục bộ | `local_display_name` | Tên người dùng hiển thị trên trang Tài khoản của tôi |

:::caution[Chú ý]

- Bộ nhớ cục bộ của trình duyệt có giới hạn khoảng 5MB, đủ cho nhu cầu hằng ngày.
- Xóa dữ liệu trình duyệt sẽ mất dữ liệu cá nhân — khuyến nghị sao lưu định kỳ qua "Tài khoản của tôi → Quản lý dữ liệu → Xuất dữ liệu".
- Khi đổi máy tính hoặc trình duyệt cần nhập lại dữ liệu.
- **"Xóa Cache" của phiên bản ngoại tuyến sẽ xóa vĩnh viễn toàn bộ dữ liệu trong trình duyệt này** (yêu thích, prompt, thẻ, thứ tự, tên hiển thị), không thể khôi phục. Ý nghĩa khác với "Xóa Cache" của phiên bản trực tuyến — bản trực tuyến chỉ đồng bộ lại. Hãy xuất bản sao lưu trước khi thao tác.

:::

## Triển khai

Phiên bản ngoại tuyến dựa trên nhánh `offline`. Sau khi quản trị viên triển khai một lần, thành viên trong nhóm không cần làm gì thêm.

### Triển khai bằng Docker (khuyến nghị)

Cách đơn giản nhất, một dòng lệnh là chạy được trên máy chủ nội bộ:

```bash
# dùng image phiên bản ngoại tuyến đã build sẵn
docker run -d -p 3000:3000 --name aishort-offline ghcr.io/rockbenben/chatgpt-shortcut:offline

# hoặc dùng Docker Hub
docker run -d -p 3000:3000 --name aishort-offline rockben/chatgpt-shortcut:offline
```

Sau khi triển khai, thành viên truy cập `http://<IP máy chủ>:3000` là dùng được.

Dùng `docker-compose`:

```yml
services:
  aishort-offline:
    container_name: aishort-offline
    image: ghcr.io/rockbenben/chatgpt-shortcut:offline
    ports:
      - "3000:3000"
    restart: unless-stopped
```

### Build từ mã nguồn

Nếu cần tùy chỉnh nội dung prompt hoặc sửa cấu hình:

```bash
# clone nhánh phiên bản ngoại tuyến
git clone -b offline https://github.com/rockbenben/ChatGPT-Shortcut.git
cd ChatGPT-Shortcut

# cài đặt phụ thuộc
yarn

# phát triển cục bộ
yarn start

# build bản một ngôn ngữ (tiếng Trung)
yarn build --locale zh-Hans

# build tất cả ngôn ngữ
yarn build
```

Sản phẩm build nằm trong thư mục `build/`, có thể triển khai lên bất kỳ máy chủ tệp tĩnh nào (Nginx, Apache, Caddy…). Nhánh ngoại tuyến không có bước lấy dữ liệu cộng đồng, build không cần Internet.

### Ví dụ cấu hình Nginx

```nginx
server {
    listen 3000;
    server_name _;
    root /path/to/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Triển khai trên nền tảng

Khi triển khai trên các nền tảng như Vercel, Cloudflare Pages, chỉ cần chọn nhánh `offline`; các bước khác giống phiên bản trực tuyến, chi tiết xem [Triển khai dự án](../deploy).

## Trang Tài khoản của tôi

Phiên bản ngoại tuyến không có hệ thống tài khoản, nhưng vẫn giữ trang "Tài khoản của tôi" để quản lý hồ sơ cục bộ và sao lưu:

- **Hồ sơ cục bộ**: hiển thị tên hiển thị (có thể nhấp biểu tượng chỉnh sửa); không có mật khẩu, đăng nhập hay đăng xuất, email để trống
- **Thẻ cấp độ**: tính cấp độ theo số prompt **đã chia sẻ công khai** trong cục bộ, quy tắc giống phiên bản trực tuyến
- **Quản lý dữ liệu**: xuất, nhập, xóa dữ liệu cục bộ

## Nhập và xuất dữ liệu

### Xuất

Vào "Tài khoản của tôi → Quản lý dữ liệu → Xuất dữ liệu" để xuất mục yêu thích cá nhân và prompt tự tạo ra tệp JSON. Tệp xuất bao gồm prompt, yêu thích, thứ tự sắp xếp, thẻ tùy chỉnh và phân loại thẻ.

### Nhập

Hỗ trợ nhập tệp JSON theo các định dạng sau:

- **Bản sao lưu xuất từ máy này**: phục hồi prompt theo ID (nội dung đã sửa cũng khôi phục được), đồng thời phục hồi đầy đủ yêu thích, thứ tự, định nghĩa thẻ và phân loại thẻ
- **Tệp từ nguồn khác** (gồm bản xuất của phiên bản trực tuyến, bản xuất của phiên bản ngoại tuyến cũ, tệp người khác chia sẻ):
  - prompt người dùng → hợp nhất và loại trùng theo tiêu đề; mục cùng tên không ghi đè nội dung đã có trên máy
  - yêu thích tuyển chọn (card) → hợp nhất vào yêu thích cục bộ
  - yêu thích cộng đồng (community) → tự động chuyển thành prompt tự tạo cục bộ và giữ riêng tư
  - thứ tự MySpace → phục hồi về cục bộ
  - thẻ tùy chỉnh → hợp nhất thêm vào (không ghi đè thẻ đã có)

### Chuyển từ phiên bản trực tuyến

1. Xuất dữ liệu tại trang "Tài khoản của tôi" của phiên bản trực tuyến (aishort.top)
2. Nhập tệp JSON đó vào "Tài khoản của tôi → Quản lý dữ liệu" của phiên bản ngoại tuyến
3. Yêu thích cộng đồng sẽ tự động chuyển thành prompt cục bộ, yêu thích tuyển chọn đồng bộ bình thường

## Câu hỏi thường gặp

### Sau khi triển khai, nhóm sử dụng thế nào?

Sau khi quản trị viên triển khai lên máy chủ nội bộ, chỉ cần thông báo địa chỉ truy cập (ví dụ `http://192.168.1.100:3000`) cho thành viên. Mỗi người mở bằng trình duyệt, không cần cài đặt, không cần đăng ký.

### Dữ liệu của mỗi người có ảnh hưởng lẫn nhau không?

Không. Yêu thích và prompt tự tạo của mỗi người lưu trong localStorage của trình duyệt riêng, hoàn toàn độc lập. Trên máy chủ chỉ có thư viện prompt chia sẻ (chỉ đọc).

### Dữ liệu có bị mất không?

Các thao tác sau sẽ làm mất dữ liệu cá nhân:

- Xóa dữ liệu/bộ nhớ đệm trình duyệt
- Duyệt ở chế độ riêng tư/ẩn danh
- Đổi máy tính hoặc trình duyệt
- Nhấp "Xóa Tất cả Cache" trong "Tài khoản của tôi → Quản lý dữ liệu" (phiên bản ngoại tuyến xóa thẳng toàn bộ dữ liệu cục bộ)

Khuyến nghị sao lưu dữ liệu quan trọng định kỳ thành tệp JSON qua "Tài khoản của tôi → Quản lý dữ liệu → Xuất dữ liệu".

### Có thể chia sẻ prompt tự tạo trong nhóm không?

Có. Một người xuất tệp JSON, các thành viên khác nhập vào "Tài khoản của tôi → Quản lý dữ liệu → Nhập dữ liệu", hệ thống tự động loại trùng theo tiêu đề; nhập prompt từ tệp của người khác không ghi đè mục cùng tên bạn đã có.

### Cách cập nhật thư viện prompt?

Thư viện prompt là dữ liệu tĩnh đóng gói khi build. Cách cập nhật:

1. Quản trị viên kéo mã mới nhất của nhánh `offline`
2. Build lại và triển khai lại (hoặc kéo image Docker mới nhất)
3. Thành viên làm mới trình duyệt là thấy nội dung mới (dữ liệu cá nhân không bị ảnh hưởng)

### Định dạng dữ liệu của phiên bản ngoại tuyến có tương thích với phiên bản trực tuyến không?

Có. JSON xuất ra có thể nhập qua lại giữa hai phiên bản. ID prompt khác nhau (bản trực tuyến dùng ID máy chủ, bản ngoại tuyến dùng ID theo thời gian), khi nhập sẽ loại trùng theo tiêu đề nên không xung đột; bản sao lưu của riêng phiên bản ngoại tuyến được phục hồi nguyên trạng theo ID.
