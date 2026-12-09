---
sidebar_label: Hướng dẫn giao diện
title: Hướng dẫn giao diện AI Short | Lọc theo thẻ và tìm kiếm thông minh
description: "Làm chủ giao diện AI Short: bố cục trang chủ, lọc theo thẻ, tìm kiếm từ khóa, chi tiết thẻ và cách điền biến số để tìm đúng prompt bạn cần."
---

# Hướng dẫn giao diện

Trang chủ AiShort được chia thành bốn khối từ trên xuống dưới: **khu thương hiệu**, **thanh lọc danh mục**, **ô tìm kiếm** và **danh sách thẻ prompt**. Sau khi đăng nhập còn có thêm nút chuyển chế độ xem, nút tạo prompt và menu tài khoản. Trang này hướng dẫn cách dùng chúng để nhanh chóng tìm thấy nội dung mong muốn.

![](/img/docs/interface-home.png)

## Khu thương hiệu

Phía trên trang là tên thương hiệu, một câu khẩu hiệu và các mô hình được hỗ trợ (ChatGPT, DeepSeek, Claude, Gemini…); bên dưới là các nút truy cập:

- **Chưa đăng nhập**: "Prompt Cộng đồng" + "Đăng nhập"
- **Đã đăng nhập**: chuyển chế độ xem ("Khám phá" ⇄ "Bộ sưu tập của tôi"), "Tạo prompt", và menu cài đặt bên phải ("Tài khoản của tôi", "Đăng xuất")

> 💡 Bạn có thể duyệt, tìm kiếm và sao chép toàn bộ prompt tuyển chọn mà không cần đăng nhập. Đăng nhập chỉ để dùng tính năng yêu thích, tạo prompt, đồng bộ và chia sẻ.

## Lọc theo danh mục

Lọc prompt theo lĩnh vực và chức năng. Mặc định hiển thị 8 danh mục dùng nhiều nhất, các danh mục còn lại được gom trong "**Thêm (17)**": mở ra để thấy toàn bộ 25 thẻ.

- Nhấp "**Tất cả**" để xóa bộ lọc thẻ
- Sau khi chọn thẻ, bên trái xuất hiện "**Xóa bộ lọc (n)**" để xóa thẻ và từ khóa chỉ với một cú nhấp
- Khi chọn **từ 2 thẻ trở lên**, góc trên bên phải xuất hiện nút chuyển **OR / AND**:
  - **OR** (mặc định): hiển thị prompt khớp với bất kỳ thẻ nào
  - **AND**: chỉ hiển thị prompt khớp với tất cả các thẻ

Trên di động, hàng thẻ có thể vuốt ngang; khi mở rộng, "Thêm (17)" sẽ xuống dòng.

![](/img/docs/interface-filter.png)

## Tìm kiếm từ khóa

Tìm kiếm hỗ trợ tiêu đề, mô tả, nội dung và ghi chú của prompt.

- Trên máy tính nhấn **`Ctrl + K`** (trên macOS là `⌘ + K`) để đặt con trỏ vào ô tìm kiếm, `Esc` để thoát
- Phạm vi tìm kiếm ở trang chủ là **prompt tuyển chọn**; sau khi đăng nhập còn tìm trong **mục yêu thích** và **prompt tùy chỉnh** của bạn
- Khi đã chọn thẻ, phạm vi tìm kiếm giới hạn trong các thẻ đó
- Kết quả tìm kiếm/lọc được sắp xếp theo **độ phổ biến khi sao chép**
- Nếu trang chủ không tìm thấy kết quả, AiShort tự động tìm thêm trong [Prompt Cộng đồng](./community); kết quả cộng đồng được ghi rõ nguồn

![](/img/docs/interface-search.png)

> "Tìm kiếm thất bại" (lỗi mạng hoặc dịch vụ) và "không có kết quả phù hợp" là hai trạng thái khác nhau: khi thất bại bạn sẽ thấy "Không thể tải dữ liệu" và nút "Thử lại", không bị giả vờ là không tìm thấy.

## Thẻ prompt

Prompt tuyển chọn mặc định được sắp xếp theo thứ tự biên tập đề xuất; sau khi tìm kiếm, lọc sẽ sắp xếp theo độ phổ biến khi sao chép.

### Thông tin trên thẻ

Mỗi thẻ hiển thị tiêu đề, mô tả, thẻ và liên kết nguồn. Biểu tượng ngọn lửa kèm con số ở góc trên bên phải là tổng số lần sao chép; prompt cộng đồng còn hiển thị tác giả và số lượt thích/không thích.

### Xem chi tiết

- Nhấp vào bất kỳ vị trí nào trên thẻ để mở **cửa sổ chi tiết**: xem toàn bộ nội dung, bản dịch, ghi chú, điền biến số và sao chép trực tiếp
- Nhấp tiêu đề thẻ để vào **trang chi tiết**: ngoài nội dung còn có gợi ý liên quan, câu hỏi thường gặp, nút chia sẻ và khu thảo luận

![](/img/docs/prompt-card.webp)

### Sao chép prompt

Nhấp nút "**Sao chép**" ở cuối thẻ hoặc trong trang chi tiết. Với prompt có `[placeholder]`, trong trang chi tiết bạn có thể điền "Điền biến số" trước rồi mới sao chép "nội dung đã điền".

### Lưu prompt vào yêu thích

Sau khi đăng nhập, trên mỗi thẻ sẽ có nút hình trái tim: nhấp để thêm prompt vào [Bộ sưu tập của tôi](./my-collection).

## Tải danh sách

Danh sách prompt tuyển chọn **tự động tải thêm khi cuộn xuống cuối**, không cần chuyển trang thủ công. Khi tải thất bại, cuối danh sách hiển thị "Không thể tải dữ liệu" và nút "Thử lại".

Nút chia sẻ nổi ở góc dưới bên phải cho phép chia sẻ AiShort với bạn bè: chia sẻ hệ thống, sao chép liên kết và X, Telegram, LinkedIn, WhatsApp, Facebook, Reddit, Weibo.

## Chế độ xem Bộ sưu tập của tôi

Sau khi đăng nhập, chuyển sang "**Bộ sưu tập của tôi**": bố cục khác với thư viện prompt. Phía trên là thống kê và huy hiệu cấp độ, bên dưới là bộ lọc loại, thẻ tùy chỉnh và ô tìm kiếm. Chi tiết xem tại [Bộ sưu tập của tôi](./my-collection).

## Tài liệu liên quan

- [Bắt đầu](./getting-started) - Cách sử dụng cơ bản
- [Bộ sưu tập của tôi](./my-collection) - Yêu thích, thẻ và sắp xếp
- [Prompt Cộng đồng](./community) - Khám phá và chia sẻ
