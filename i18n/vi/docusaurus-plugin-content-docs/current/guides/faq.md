---
sidebar_label: Câu hỏi thường gặp
title: Câu hỏi thường gặp về AI Short | Sử dụng, tối ưu, thương mại và quyền riêng tư
description: AiShort có miễn phí không? Dùng chung giữa các mô hình? Có được dùng cho mục đích thương mại? 14 câu hỏi thường gặp về sử dụng, tối ưu, cấp độ, cấp phép thương mại và quyền riêng tư dữ liệu.
---

# Câu hỏi thường gặp

## AiShort có phải là công cụ tạo prompt AI không?

Không. AiShort là thư viện mẫu prompt được **tuyển chọn và biên tập thủ công** theo tình huống, không phải công cụ dùng LLM để tự động tạo prompt. Mỗi prompt đều được chọn lọc và phân loại theo thẻ, chỉ cần sao chép rồi dán vào bất kỳ công cụ hội thoại AI nào như ChatGPT / Claude / Gemini / DeepSeek. Nếu bạn muốn công cụ kiểu "tự động sinh prompt từ yêu cầu", PromptPerfect và ChatGPT prompt generator là một nhóm sản phẩm khác.

## AiShort có tính phí không? Có cần API Key không?

Hoàn toàn miễn phí, **không cần API Key, không cần đăng ký**. Duyệt, tìm kiếm và sao chép prompt không cần tài khoản.

Sau khi đăng ký, bạn mở khóa thêm các tính năng như yêu thích kèm kéo thả sắp xếp, thẻ tùy chỉnh, tạo và quản lý prompt riêng, chia sẻ và bỏ phiếu trong cộng đồng, bình luận, xuất dữ liệu JSON, hệ thống cấp độ… — vẫn miễn phí. Toàn bộ mã nguồn mở trên [GitHub](https://github.com/rockbenben/ChatGPT-Shortcut).

Lưu ý: AiShort chỉ cung cấp prompt, **việc bản thân mô hình AI có tính phí hay không phụ thuộc vào dịch vụ AI bạn dùng** (ví dụ bản miễn phí/trả phí của ChatGPT, cách tính phí API…).

## Tổng cộng có bao nhiêu prompt? Bao gồm những lĩnh vực nào?

AiShort tổng hợp **hơn 5000 prompt**, chia thành hai thư viện:

- **Thư viện tuyển chọn** —— được chọn lọc thủ công, phân loại theo **25 thẻ tình huống**, dịch đầy đủ sang 18 ngôn ngữ. Các thẻ bao gồm: Hỗ trợ Viết, CNTT/Lập trình, Bài viết/Báo cáo, SEO, Chức năng Doanh nghiệp, Học thuật/Giáo viên, Giáo dục/Học sinh, Ngôn ngữ/Dịch thuật, Tâm lý/Xã hội, Rèn luyện Tư duy, Công cụ Năng suất, Terminal/Trình thông dịch, Tranh luận/Diễn thuyết, Đánh giá/Thẩm định, Kiến thức Thú vị, Bách khoa Cuộc sống, Y tế Sức khỏe, Cố vấn Tài chính, Âm nhạc & Nghệ thuật, Triết học/Tôn giáo, Văn bản/Từ ngữ, Trò chơi/Giải trí, Tư vấn Chuyên nghiệp…
- **[Thư viện cộng đồng](./community)** —— chiếm phần lớn, do người dùng liên tục đóng góp, có thể sắp xếp theo độ phổ biến hoặc mới nhất, hỗ trợ tìm kiếm và lọc; lĩnh vực chi tiết và rộng hơn thư viện tuyển chọn.

Nếu không tìm thấy prompt phù hợp trong thư viện tuyển chọn, hãy tìm thêm trong thư viện cộng đồng.

## Hỗ trợ những mô hình AI nào? Cùng một prompt có dùng được trên nhiều mô hình không?

Prompt của AiShort mang tính phổ quát, **phù hợp với mọi tình huống có thể nhập prompt** — không chỉ trang hội thoại mà còn công cụ lập trình như Cursor, lệnh gọi API, AI agent… Dưới đây là các mô hình hội thoại phổ biến:

- Quốc tế: ChatGPT, Gemini, Claude, Grok
- Trung Quốc: DeepSeek, Qwen, ERNIE Bot, Doubao, Kimi, ChatGLM, iFlytek Spark, Tencent Yuanbao
- Nền tảng API: OpenRouter, SiliconFlow, Groq

Danh sách đầy đủ hơn xem tại [Bắt đầu → Các mô hình AI phổ biến](./getting-started#các-mô-hình-ai-phổ-biến).

**Tính dùng chung giữa các mô hình**: prompt dạng văn bản về cơ bản không kén mô hình — với các tác vụ phổ biến như viết, dịch, lập trình, hỏi đáp, cùng một prompt đều cho kết quả tốt trên các mô hình ngôn ngữ lớn hàng đầu; mỗi prompt của AiShort mặc định không gắn với một mô hình cụ thể. Ngoại lệ duy nhất là prompt vẽ hình (Midjourney / Stable Diffusion / DALL·E), cần điều chỉnh theo cú pháp riêng của từng công cụ.

## Tại sao prompt lại dùng tiếng Anh?

Các mô hình AI hiểu tiếng Anh chính xác hơn và đầu ra ổn định hơn. Prompt tiếng Trung cũng dùng được, nhưng chạy nhiều lần cùng một prompt tiếng Trung sẽ cho kết quả khác nhau khá rõ. Với các tình huống quan trọng, nên dùng tiếng Anh.

> 💡 Muốn AI trả lời bằng tiếng Việt? Thêm vào cuối prompt câu `respond in Vietnamese`.

## Có phải lần nào cũng phải nhập lại prompt không?

**Gọi API**: đặt prompt làm `system prompt`, các cuộc hội thoại sau sẽ tự động áp dụng.

**Bản web**: nếu không chuyển cuộc hội thoại, ChatGPT sẽ nhớ prompt hiện tại. Nếu câu trả lời bắt đầu lệch hướng, nghĩa là nó đã "quên": chỉ cần dán lại một lần.

**Mẹo nhỏ**: lưu những cuộc hội thoại thường dùng thành dấu trang trình duyệt, hoặc lưu prompt thường dùng vào [Bộ sưu tập của tôi](./my-collection) để mở trực tiếp lần sau.

## Làm sao chọn được prompt phù hợp?

Hãy tìm ngược từ kết quả bạn muốn: cần viết bài thì dùng thẻ [`write`](/?tags=write) hoặc [`article`](/?tags=article); cần viết mã thì dùng [`code`](/?tags=code) hoặc [`interpreter`](/?tags=interpreter); cần dịch thì dùng [`language`](/?tags=language); cần nhập vai thì dùng [`games`](/?tags=games); nếu chưa quen thẻ, hãy tìm trực tiếp bằng từ khóa, hoặc nhấp "Thêm (17)" để xem toàn bộ thẻ. Mỗi thẻ prompt hiển thị độ phổ biến (số lần sao chép), prompt được sao chép nhiều thường ổn định hơn về chất lượng.

## Tại sao tìm không thấy prompt liên quan?

Phạm vi tìm kiếm ở trang chủ là **thư viện prompt tuyển chọn**; sau khi đăng nhập còn tìm trong yêu thích và prompt tùy chỉnh của bạn. Khi trang chủ không tìm thấy, AiShort tự động tìm thêm trong [Prompt Cộng đồng](./community) và kết quả cộng đồng được ghi rõ nguồn; bạn cũng có thể tìm trực tiếp trên trang cộng đồng, nơi **không cần đăng nhập**.

Nếu cả hai nơi đều không tìm thấy, hãy đổi sang từ khóa ngắn hơn, hoặc xóa bộ lọc thẻ rồi thử lại — thẻ đã chọn sẽ giới hạn phạm vi tìm kiếm trong các thẻ đó.

## AI trả về thông tin sai lệch thì phải làm sao?

AI đôi khi tạo ra "ảo giác", đưa ra thông tin trông hợp lý nhưng thực tế sai. Cách xử lý:

1. **Kiểm chứng thông tin then chốt**: đặc biệt là số liệu, trích dẫn, mã nguồn
2. **Tối ưu qua nhiều lượt**: yêu cầu AI kiểm tra lại và cải thiện câu trả lời
3. **Kiểm chứng chéo**: dùng prompt hoặc mô hình khác để xác minh những kết luận quan trọng

Prompt phù hợp có thể giảm ảo giác của AI.

## Prompt cho kết quả chưa tốt thì điều chỉnh thế nào?

Đừng vội đổi prompt, hãy thử điều chỉnh theo các hướng sau:

1. **Điền biến số cụ thể trước** — dùng "Điền biến số" ở trang chi tiết để bổ sung các `[placeholder]`, thêm chi tiết về phong cách, độ dài, lĩnh vực, chân dung độc giả… rồi sao chép "nội dung đã điền"
2. **Yêu cầu AI tối ưu**: với câu trả lời chưa hài lòng, hãy hỏi tiếp "hãy sửa cho X hơn" hoặc "hãy viết lại theo phong cách Y"; thường chỉ sau một hai vòng lặp AI đã tiến gần mục tiêu, cũng có thể nhờ AI tự chấm điểm và cải thiện câu trả lời
3. **Đổi mô hình để so sánh**: thử cùng prompt trên mô hình khác (Claude / ChatGPT / Gemini / DeepSeek…); mỗi mô hình có thế mạnh riêng, chênh lệch có thể khá lớn
4. **Thử cộng đồng**: trong [Prompt Cộng đồng](./community) có thể có phiên bản phù hợp hơn — và rất hoan nghênh bạn chia sẻ prompt hay của mình ở đó
5. **Góp ý phản hồi**: gặp vấn đề hoặc có đề xuất cải thiện? Hãy [gửi phản hồi](https://www.aishort.top/vi/feedback)

## Làm sao sao lưu prompt của tôi?

1. Vào "Tài khoản của tôi" → khu vực "Quản lý dữ liệu"
2. Nhấp "Xuất dữ liệu", hệ thống tự động tạo và tải về tệp JSON

Bản xuất bao gồm prompt, yêu thích, thứ tự sắp xếp và thẻ tùy chỉnh. Khi cần phục hồi, trong "Quản lý dữ liệu" nhấp "Nhập dữ liệu" hoặc kéo thả tệp JSON vào (quy tắc hợp nhất xem tại [Prompt tùy chỉnh → Nhập prompt](./user-prompts#nhập-prompt)).

> Ở phiên bản trực tuyến, nhập chỉ phục hồi prompt và yêu thích; các trường thứ tự sắp xếp và thẻ được giữ làm bản sao lưu, không ghi đè thứ tự và thẻ hiện tại của bạn.

## Prompt trên AiShort có được dùng cho dự án thương mại không?

Có, nhưng tùy trường hợp mà xét cấp phép:

1. Nội dung từ [Awesome ChatGPT Prompts](https://github.com/f/awesome-chatgpt-prompts) theo **CC0 phạm vi công cộng**, không có bất kỳ hạn chế nào
2. Nội dung do AiShort tự xây dựng và do cộng đồng đóng góp mặc định dùng giấy phép mở **CC BY-SA 4.0** — cho phép dùng thương mại, phân phối lại, chỉnh sửa, với điều kiện giữ ghi công AiShort / tác giả gốc và để sản phẩm phái sinh cũng mở tương tự
3. Bản quyền của **nội dung AI mà bạn tạo ra từ prompt** theo điều khoản sử dụng của nhà cung cấp AI bạn dùng (OpenAI / Anthropic / Google…), phần lớn trường hợp thuộc về bạn
4. Ngoại lệ là một số rất ít mục có ghi rõ "chỉ dùng cá nhân" trong mô tả thẻ prompt

## Làm sao tăng cấp độ? Cấp độ có tác dụng gì?

Cấp độ được tính tự động theo **số prompt bạn đã chia sẻ công khai lên cộng đồng**, gồm 10 cấp (L0–L9, hiển thị trên trang là L00–L09), từ Người mới khám phá đến Bụi sao, với các ngưỡng lần lượt là 0 / 1 / 3 / 8 / 18 / 35 / 60 / 100 / 160 / 260 prompt.

- Huy hiệu cấp độ ở đầu "Bộ sưu tập của tôi" trên trang chủ và trang [Tài khoản của tôi](./account#cấp-độ-của-tôi) hiển thị cấp độ hiện tại và tiến độ thăng cấp
- Cấp độ chỉ là thành tích trưng bày trong cộng đồng, không ảnh hưởng đến việc dùng, yêu thích hay xuất prompt

## Sao chép prompt từ AiShort có làm lộ dữ liệu của tôi không?

Không. Prompt của AiShort được đóng gói thành tài nguyên JSON tĩnh ngay trong trang, **thao tác sao chép diễn ra trên clipboard cục bộ trong trình duyệt của bạn**.

**Nội dung bạn điền vào placeholder trong ngoặc vuông cũng như câu trả lời AI dành cho bạn** đều được truyền trực tiếp giữa bạn và nền tảng AI bạn chọn (ChatGPT / Claude / Gemini / DeepSeek…), AiShort không thể thấy.

Cần nói rõ: khi sao chép **prompt tuyển chọn**, hệ thống gửi đến backend một **sự kiện đếm ẩn danh** (`POST /cards/<id>/copy`), chỉ dùng để thống kê độ phổ biến của từng prompt ("số lần sao chép" hiển thị trên thẻ). **Chỉ gửi ID thẻ, không bao gồm** nội dung bạn điền, không chứa thông tin cá nhân, không liên kết với danh tính người dùng. Việc sao chép prompt cộng đồng không được đếm.

**Sau khi đăng nhập tài khoản**, danh sách yêu thích, prompt tùy chỉnh và nội dung đóng góp cộng đồng mới được đồng bộ lên backend để đồng bộ giữa thiết bị, và có thể xuất JSON bất cứ lúc nào.

Trang trực tuyến còn thống kê nguồn truy cập ẩn danh (ví dụ đến từ dịch vụ AI nào) và lượt truy cập trang để cải thiện sản phẩm, không dùng để nhận diện cá nhân. Tiện ích trình duyệt lưu tùy chọn và trạng thái đăng nhập trong bộ nhớ cục bộ của tiện ích, không đọc nội dung trang bạn truy cập. Chi tiết xem [Chính sách bảo mật](../privacy-policy).

## Tài liệu liên quan

- [Bắt đầu](./getting-started) - Cách sử dụng cơ bản
- [Bộ sưu tập của tôi](./my-collection) - Yêu thích và quản lý thẻ
- [Prompt Cộng đồng](./community) - Khám phá và chia sẻ
- [Quản lý tài khoản](./account) - Đăng nhập, cấp độ và quản lý dữ liệu
