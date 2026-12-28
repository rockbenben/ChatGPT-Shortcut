---
sidebar_label: Bộ sưu tập của tôi
title: Bộ sưu tập của tôi trên AI Short | Thẻ tùy chỉnh và kéo thả sắp xếp
description: Lưu những prompt AI bạn yêu thích và quản lý bằng thẻ tùy chỉnh. Hỗ trợ kéo thả sắp xếp, tìm kiếm và lọc để tạo thư viện prompt riêng cho bạn.
---

# Bộ sưu tập của tôi

Sau khi đăng nhập, chế độ xem **Bộ sưu tập của tôi** cho phép bạn tổ chức những prompt yêu thích như quản lý dấu trang — kéo thả sắp xếp, gắn thẻ tùy chỉnh, lọc theo thẻ để gọi ra nhanh chóng. Những prompt bạn tự tạo cũng hiển thị tại đây.

:::tip[Phiên bản trực tuyến và phiên bản ngoại tuyến]

Ở phiên bản trực tuyến, dữ liệu yêu thích được lưu trên máy chủ (cần đăng nhập); ở [phiên bản triển khai ngoại tuyến](../deploy/offline), dữ liệu yêu thích được lưu ngay trong trình duyệt (localStorage, không cần đăng nhập), với tính năng cơ bản tương đương.

:::

## Chuyển đổi chế độ xem

Nút chuyển chế độ xem ở đầu trang có hai lựa chọn:

- **Khám phá**: duyệt các prompt tuyển chọn công khai
- **Bộ sưu tập của tôi**: hiển thị mục yêu thích + prompt tùy chỉnh của bạn

Trình duyệt ghi nhớ lựa chọn của bạn và tự động quay lại chế độ xem lần trước khi truy cập tiếp. Bạn cũng có thể chỉ định trực tiếp bằng liên kết `/?view=explore` và `/?view=collection`.

![Chế độ xem Bộ sưu tập của tôi](/img/docs/my-collection-view.webp)

## Tổng quan bộ sưu tập

Trên máy tính, số liệu thống kê và huy hiệu cấp độ nằm ở đầu bộ sưu tập.

- Bốn chỉ số: **Tổng** / **Prompt của tôi** / **Yêu thích** / **Thẻ tùy chỉnh**
- Một **huy hiệu cấp độ** (L0–L9, hiển thị là L00–L09) — tăng theo **số prompt bạn đã chia sẻ công khai**; nhấp vào huy hiệu để mở [Tài khoản của tôi](./account) xem chi tiết cấp độ

## Thêm vào yêu thích

Nhấp nút hình trái tim "Lưu vào yêu thích" trên thẻ prompt hoặc trong trang chi tiết để thêm vào bộ sưu tập của bạn.

Lưu prompt cộng đồng vào yêu thích sẽ tự động bỏ một phiếu thuận, giúp nội dung chất lượng có thêm độ phủ.

## Lọc và tìm kiếm

Thanh công cụ ở đầu chế độ xem bộ sưu tập giúp nhanh chóng xác định nội dung:

- Ba mức chuyển đổi **Tất cả / Prompt / Yêu thích** để lọc theo loại
- Nhấp chip thẻ tùy chỉnh để lọc theo thẻ (mỗi lần chỉ một thẻ có hiệu lực, nhấp lại để bỏ)
- Ô tìm kiếm theo từ khóa (trên máy tính nhấn **`Ctrl + K`** để đặt con trỏ, **`Esc`** để thoát)

Khi không bật bộ lọc và bộ sưu tập không có kết quả phù hợp, hệ thống sẽ tìm trong các prompt tuyển chọn trước, rồi đến prompt cộng đồng. Nếu không tải được gợi ý, nhấn **Thử lại** để tìm lại mà không cần nhập lại từ khóa.

![Không có kết quả trong bộ sưu tập. Không tải được gợi ý.](/img/docs/collection-retry/collection-retry-vi.png)

## Thẻ tùy chỉnh

Gắn thẻ cho những prompt đã lưu để phân loại thuận tiện.

### Thêm thẻ

1. Nhấp "**Quản lý thẻ**" trên thanh công cụ
2. Nhập tên thẻ, nhấp chấm tròn màu để chọn một trong **11 màu có sẵn**
3. Nhấp "Thêm", sau khi lưu có thể lọc theo thẻ đó trên thanh lọc

### Quản lý thẻ

Trong cửa sổ "Quản lý thẻ tùy chỉnh" bạn có thể:

- Đổi tên thẻ
- Đổi màu thẻ (11 màu có sẵn)
- Xóa thẻ

Tên thẻ không được để trống; nếu có thẻ chưa đặt tên, nút "Lưu" sẽ bị vô hiệu hóa. Xóa thẻ chỉ xóa bản thân thẻ, không ảnh hưởng đến prompt và mục yêu thích.

![Cửa sổ quản lý thẻ](/img/docs/my-collection-tag.png)

Tên thẻ không được trùng nhau. Nếu không có kết quả, hãy bỏ bộ lọc để tìm tiếp với cùng từ khóa.

Chạm vào thông báo gần nút Lưu để chuyển đến tên thẻ bị trống hoặc trùng.

![Chạm vào thông báo gần nút Lưu để chuyển đến tên thẻ bị trống hoặc trùng.](/img/docs/tag-validation.png)

### Gán thẻ cho prompt

Nhấp biểu tượng thẻ trên thẻ prompt (màu xám khi chưa gắn thẻ), đánh dấu trong danh sách thả xuống những thẻ cần gắn:

- Có thể chọn nhiều thẻ cùng lúc
- Tự động lưu khi đóng danh sách thả xuống
- Khi chưa có thẻ tùy chỉnh nào, nhấp biểu tượng thẻ sẽ mở thẳng cửa sổ "Quản lý thẻ"

## Sắp xếp bằng kéo thả

Trong chế độ xem Bộ sưu tập của tôi, bạn có thể kéo thả để điều chỉnh thứ tự thẻ:

1. Kéo tay cầm ở bên trái thẻ
2. Thả ra ở vị trí mong muốn
3. Thứ tự mới được lưu tự động (phiên bản trực tuyến lưu trên máy chủ, phiên bản ngoại tuyến lưu trong trình duyệt)

Khi đang lọc, kéo thả chỉ điều chỉnh thứ tự tương đối giữa các thẻ đang hiển thị. Nếu lưu thất bại, vị trí sẽ tự động quay về trước khi kéo và có thông báo. Người dùng bàn phím cũng có thể dùng Space/Enter để nhấc thẻ, phím mũi tên để di chuyển, rồi Space/Enter để thả.

![Thao tác kéo thả sắp xếp](/img/docs/my-collection-drag.webp)

## Xóa khỏi yêu thích và mục không còn khả dụng

Nhấp biểu tượng hình trái tim trên thẻ để bỏ yêu thích. Khi tác giả của một prompt cộng đồng ngừng chia sẻ, thẻ sẽ hiển thị thông báo:

- **Lưu riêng tư**: sao chép nội dung prompt đó thành một prompt riêng tư của bạn, rồi xóa khỏi yêu thích
- **Bỏ khỏi yêu thích**: chỉ xóa mục yêu thích này

Những mục không còn khả dụng và không có bộ nhớ đệm cục bộ chỉ có thể xóa, không thể chuyển thành riêng tư.

## Tài liệu liên quan

- [Prompt tùy chỉnh](./user-prompts) - Tạo và quản lý prompt
- [Hướng dẫn giao diện](./interface) - Tìm kiếm và lọc
- [Quản lý tài khoản](./account) - Đăng nhập và cài đặt
