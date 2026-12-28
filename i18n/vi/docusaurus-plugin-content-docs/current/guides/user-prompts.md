---
sidebar_label: Prompt tùy chỉnh
title: Prompt tùy chỉnh trên AI Short | Tạo, chỉnh sửa và chia sẻ
description: Tạo prompt AI riêng và lưu vào tài khoản để dùng bất cứ lúc nào. Chia sẻ lên cộng đồng hoặc để riêng tư, xuất bản sao lưu chỉ với một cú nhấp.
---

# Prompt tùy chỉnh

Sau khi đăng nhập, bạn có thể tạo prompt của riêng mình, lưu vào tài khoản và gọi ra bất cứ lúc nào. Prompt tùy chỉnh sẽ xuất hiện trong chế độ xem "Bộ sưu tập của tôi".

## Tạo prompt

1. Sau khi đăng nhập, nhấp nút "**Tạo prompt**" ở đầu trang
2. Điền biểu mẫu trong cửa sổ "Tạo prompt":
   - **Tên** (bắt buộc): đặt tên cho prompt
   - **Nội dung Prompt** (bắt buộc): nội dung chính của prompt, phần trong ngoặc vuông `[...]` sẽ được nhận diện là biến số
   - **Công dụng** (tùy chọn): mô tả ngắn gọn prompt dùng để làm gì, tối đa 100 ký tự
   - **Ghi chú** (tùy chọn): nguồn, phiên bản ở ngôn ngữ khác hoặc ghi chú bổ sung, tối đa 2000 ký tự
3. Nhấn vào số ký tự bên dưới nội dung để xem các biến và số token ước tính. Nếu nội dung quá dài, cảnh báo sẽ tự động xuất hiện.
4. **Đăng công khai lên cộng đồng** được bật mặc định. Tắt để chỉ mình bạn xem được prompt.
5. Chọn **Tạo và công khai** để chia sẻ với cộng đồng hoặc **Tạo riêng tư** để giữ riêng tư.

![Cửa sổ tạo prompt](/img/docs/user-prompts-create.png)

Nếu đóng cửa sổ hoặc quay lại khi chưa lưu, bạn có thể tiếp tục chỉnh sửa hoặc bỏ các thay đổi. Trình duyệt có thể yêu cầu xác nhận.

> 💡 **Ví dụ** — một prompt "Trợ lý viết báo cáo tuần":
> - **Tên**: Trợ lý viết báo cáo tuần
> - **Nội dung Prompt**: Bạn là trợ lý viết chuyên nghiệp, hãy viết báo cáo công việc tuần này dựa trên các nội dung sau, yêu cầu mạch lạc và làm nổi bật trọng tâm: [các việc đã hoàn thành trong tuần này]
> - **Công dụng**: biến danh sách việc lộn xộn thành báo cáo tuần có cấu trúc
> - **Ghi chú**: dùng vào sáng thứ Hai hằng tuần

## Chỉnh sửa prompt

Trong chế độ xem Bộ sưu tập của tôi, nhấp nút chỉnh sửa (bút chì) trên thẻ prompt do bạn tạo để mở cửa sổ "Chỉnh sửa Prompt", tại đó bạn có thể:

- Sửa tên, nội dung, công dụng, ghi chú
- Để đặt prompt ở chế độ riêng tư, hãy tắt “Đăng công khai lên cộng đồng”.
- Nhấp "Lưu" để cập nhật

Nếu prompt đã được chia sẻ công khai, các thay đổi sẽ đồng bộ cả nội dung trong cộng đồng.

![Giao diện chỉnh sửa prompt](/img/docs/user-prompts-edit.png)

Trên điện thoại, bạn có thể cuộn qua các trường khi bàn phím đang mở. Nút gửi vẫn hiển thị ở dưới cùng.

![Trên điện thoại, bạn có thể cuộn qua các trường khi bàn phím đang mở. Nút gửi vẫn hiển thị ở dưới cùng.](/img/docs/user-prompts-mobile.png)

Trên điện thoại, biểu mẫu giữ nguyên vị trí chỉnh sửa khi bạn chuyển trường hoặc đóng bàn phím. Nhấn vào số ký tự để hiện hoặc ẩn chi tiết.

Trong lúc lưu, bạn không thể thay đổi nội dung hay chế độ hiển thị. Nếu lưu không thành công, nội dung và cài đặt vẫn được giữ lại để bạn chỉnh sửa và thử lại.

![Đang lưu prompt](/img/docs/user-prompts-saving.png)

## Xóa prompt

Trong chế độ xem Bộ sưu tập của tôi, nhấp nút xóa (thùng rác) trên thẻ prompt do bạn tạo và xác nhận. Thao tác xóa không thể khôi phục, hãy cân nhắc kỹ.

## Chia sẻ lên cộng đồng

Khi tạo hoặc chỉnh sửa, **Đăng công khai lên cộng đồng** ở cuối điều khiển khả năng hiển thị:

- **Bật (mặc định)**: prompt hiển thị trên trang [Prompt Cộng đồng](./community), người dùng khác có thể xem, bỏ phiếu và lưu
- **Tắt**: prompt riêng tư, chỉ mình bạn nhìn thấy; bên cạnh tiêu đề thẻ sẽ có biểu tượng ổ khóa

Trạng thái chia sẻ có thể chuyển đổi bất cứ lúc nào. Prompt công khai tích lũy số lượt thích nhận được và được tính vào [cấp độ](./account#cấp-độ-của-tôi) của bạn.

## Biến số trong prompt

Trong nội dung prompt, đặt phần người dùng cần bổ sung vào trong ngoặc vuông, ví dụ `[chủ đề]`, `[đối tượng độc giả]`:

- Trang chi tiết biến chúng thành các ô "Điền biến số"; điền xong có thể sao chép thẳng bản hoàn chỉnh
- Tên biến nên ngắn gọn, rõ nghĩa để người dùng dễ hiểu

## Xuất bản sao lưu

1. Vào "Tài khoản của tôi" → khu vực "Quản lý dữ liệu"
2. Nhấp nút "**Xuất**"
3. Hệ thống tạo tệp JSON và tự động tải xuống

Nội dung xuất bao gồm:

- Tên, nội dung, công dụng, ghi chú và trạng thái chia sẻ của prompt
- Mục yêu thích của bạn (yêu thích tuyển chọn + yêu thích cộng đồng)
- Thứ tự yêu thích và thẻ tùy chỉnh (lưu dưới dạng trường sao lưu)

Nên xuất bản sao lưu định kỳ để tránh mất dữ liệu.

## Nhập prompt

Nhập prompt và mục yêu thích từ tệp JSON:

1. Vào "Tài khoản của tôi" → khu vực "Quản lý dữ liệu"
2. Nhấp nút "Nhập" để chọn tệp, hoặc kéo thả tệp JSON trực tiếp vào hàng đó
3. Hệ thống tự động hợp nhất dữ liệu:
   - **Trùng ID** với prompt đã có: nội dung thay đổi thì cập nhật, hoàn toàn giống thì bỏ qua
   - **Không có ID**: nhập thành prompt mới (theo trạng thái chia sẻ trong tệp, mặc định công khai)
   - **ID thuộc về người khác**: nhập thành prompt mới và buộc đặt riêng tư
   - Yêu thích: chỉ thêm mới, không ghi đè mục yêu thích đã có
4. Nhập xong, dữ liệu tự động được làm mới

> Ở phiên bản trực tuyến, nhập chỉ phục hồi prompt và mục yêu thích; các trường thứ tự sắp xếp và thẻ tùy chỉnh trong tệp xuất chỉ dùng để sao lưu, không ghi đè thứ tự và hệ thống thẻ hiện tại của bạn.

### Cộng tác trong nhóm

Quy trình khuyến nghị để chia sẻ prompt trong nội bộ nhóm:

1. **Lọc và chia sẻ**: sau khi xuất, xóa thủ công những mục yêu thích không cần, hoặc chỉ giữ lại những prompt cần chia sẻ, rồi gửi tệp cho thành viên trong nhóm
2. **Nhập**: các thành viên nhập từ "Tài khoản của tôi → Quản lý dữ liệu"; prompt có ID của người khác tự động chuyển thành riêng tư, dữ liệu của mỗi người không ảnh hưởng lẫn nhau
3. Kiểm tra cài đặt chia sẻ trước khi nhập. Để giữ riêng tư cho prompt không có ID, hãy đặt `"share": false`.

## Tài liệu liên quan

- [Bộ sưu tập của tôi](./my-collection) - Yêu thích và quản lý thẻ
- [Prompt Cộng đồng](./community) - Chia sẻ và bỏ phiếu
- [Quản lý tài khoản](./account) - Đăng nhập, cấp độ và quản lý dữ liệu
