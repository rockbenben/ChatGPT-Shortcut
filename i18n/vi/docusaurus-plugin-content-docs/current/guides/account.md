---
sidebar_label: Quản lý tài khoản
title: Quản lý tài khoản AI Short | Đăng nhập Google và không cần mật khẩu
description: Đăng nhập bằng Google hoặc liên kết email không cần mật khẩu để truy cập bộ sưu tập cá nhân. Cấp độ, quản lý dữ liệu và cài đặt bảo mật ngay trong trang tài khoản.
---

# Quản lý tài khoản

AiShort dùng được ngay cả khi không đăng nhập — nhưng **sau khi đăng nhập** bạn có thể lưu những prompt yêu thích, tạo prompt của riêng mình, chia sẻ lên cộng đồng và đồng bộ giữa các thiết bị. Trang này hướng dẫn đăng nhập, đăng ký, trang tài khoản và quản lý dữ liệu.

## Phương thức đăng nhập

Nhấp "**Đăng nhập**" ở đầu trang chủ để mở cửa sổ đăng nhập: có hai phương thức cùng với đăng nhập Google một cú nhấp.

### Đăng nhập bằng mật khẩu

Chọn **Mật khẩu**, nhập tên người dùng hoặc email đã đăng ký và mật khẩu. Nếu không nhớ mật khẩu, hãy chọn **Quên mật khẩu**.

Khi đổi cách đăng nhập, tên người dùng hoặc email đã nhập sẽ được giữ lại. Để đặt lại mật khẩu, hãy nhập địa chỉ email hợp lệ đã đăng ký.

### Đăng nhập không cần mật khẩu

1. Chuyển sang "**Liên kết email**", nhập email đã đăng ký (cũng hỗ trợ tên người dùng)
2. Chọn **Nhận liên kết đăng nhập** để nhận liên kết qua email.
3. Mở liên kết trong email là có thể đăng nhập

Không cần nhớ mật khẩu, rất phù hợp khi bạn không đăng nhập thường xuyên. Liên kết có thời hạn, hãy mở càng sớm càng tốt sau khi nhận.

### Đăng nhập bằng Google

Nhấp nút Google ở cuối cửa sổ đăng nhập và hoàn tất cấp quyền trong cửa sổ hiện ra. Lần đăng nhập đầu tiên, tài khoản sẽ được tạo tự động.

![](/img/docs/account-login.png)

## Đăng ký tài khoản

1. Trong cửa sổ đăng nhập, nhấp "**Đăng ký ngay**" để chuyển sang đăng ký
2. Điền tên người dùng, email, mật khẩu và đánh dấu đồng ý "Điều khoản dịch vụ" cùng "Chính sách bảo mật"
3. Nhấp "Đăng ký", sau khi thành công hệ thống tự động đăng nhập

![](/img/docs/account-register.png)

## Trang Tài khoản của tôi

Sau khi đăng nhập, nhấp menu cài đặt ở đầu trang chủ → "**Tài khoản của tôi**" để vào trang tài khoản (cũng có thể mở trực tiếp `/user`). Trang được chia thành ba phần:

- **Thẻ tài khoản**: ảnh đại diện (chữ cái đầu của tên người dùng), tên người dùng, email và loại tài khoản (Tài khoản Google / Tài khoản email)
- **Thẻ cấp độ**: cấp độ hiện tại, tiến độ thăng cấp và gợi ý cho cấp tiếp theo
- **Thống kê dữ liệu**: prompt của tôi, đã chia sẻ, yêu thích, thẻ tùy chỉnh và lối tắt vào "Bộ sưu tập của tôi"

Bên dưới là hai thẻ "Quản lý dữ liệu" và "Cài đặt bảo mật".

![Trang Tài khoản của tôi](/img/docs/account-profile.png)

### Đổi tên người dùng

Nhấp biểu tượng chỉnh sửa bên cạnh tên người dùng, nhập tên mới rồi nhấn Enter hoặc nhấp nút lưu; nhấn `Esc` để hủy.

### Cấp độ của tôi

Cấp độ được tính tự động dựa trên **số prompt bạn đã chia sẻ công khai**, gồm 10 cấp (L0–L9, hiển thị trên trang là L00–L09):

| Cấp độ | Tên                | Số prompt đã chia sẻ công khai |
| ------ | ------------------ | ----------------------------- |
| L0     | Người mới khám phá | 0                             |
| L1     | Đồng               | 1                             |
| L2     | Bạc                | 3                             |
| L3     | Vàng               | 8                             |
| L4     | Bạch kim           | 18                            |
| L5     | Kim cương          | 35                            |
| L6     | Lam ngọc           | 60                            |
| L7     | Hồng ngọc          | 100                           |
| L8     | Ngọc lục bảo       | 160                           |
| L9     | Bụi sao            | 260                           |

Thẻ cấp độ hiển thị cấp hiện tại và tiến độ "chia sẻ thêm N để đạt ...". Nhấp vào thẻ cấp độ để mở cửa sổ "Xem tất cả cấp bậc", xem trước tên của 10 cấp, điều kiện mở khóa và tiến độ hiện tại.

### Quản lý dữ liệu

- **Xuất Prompt** — xuất prompt, mục yêu thích, thứ tự sắp xếp và thẻ tùy chỉnh ra tệp JSON (phía trên nút hiển thị có bao nhiêu prompt và mục yêu thích trong bản xuất)
- **Nhập Prompt** — nhấp nút và chọn tệp JSON, hoặc kéo thả trực tiếp tệp vào hàng này; hệ thống tự động hợp nhất dữ liệu (quy tắc xem tại [Prompt tùy chỉnh → Nhập prompt](./user-prompts#nhập-prompt))
- **Clear local data** — permanently deletes everything this site stores in your browser: favorites, prompts, tags, ordering, and your display name. There is no backup and no undo; export first.

### Cài đặt bảo mật

- **Mật khẩu → Chỉnh sửa** — mở cửa sổ đổi mật khẩu; tài khoản email cần nhập mật khẩu hiện tại trước, tài khoản Google thì đặt mật khẩu mới trực tiếp
- **Quên mật khẩu** — nhập email đã đăng ký, nhấp "Gửi Email Đặt lại" và làm theo liên kết trong email
- **Đăng xuất** — thoát trạng thái đăng nhập trên thiết bị này và xóa bộ nhớ đệm phiên cục bộ


## Mở trang tài khoản khi chưa đăng nhập

Khi truy cập trực tiếp `/user` mà chưa đăng nhập, trang sẽ hiển thị "Đăng nhập để xem tài khoản", kèm nút đăng nhập và lối về trang chủ. Nếu tải thất bại sẽ hiển thị "Thử lại", không giả vờ lỗi thành trang trống.

## Tài liệu liên quan

- [Bắt đầu](./getting-started) - Cách sử dụng cơ bản
- [Bộ sưu tập của tôi](./my-collection) - Quản lý yêu thích
- [Prompt tùy chỉnh](./user-prompts) - Tạo và quản lý
