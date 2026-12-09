---
sidebar_label: Cấu hình và tùy chỉnh
title: Cấu hình và tùy chỉnh AI Short | Tiêu đề, prompt, backend riêng
description: "Tùy chỉnh AI Short: đổi tiêu đề và mô tả trang, thêm prompt cho trang chủ, kết nối backend tùy chỉnh, kèm giải thích về sản phẩm build và cấu trúc module API."
---

# Cấu hình và tùy chỉnh

AI Short là mã nguồn mở, bạn có thể tự do sửa tên trang, mô tả, prompt và backend.

## Tiêu đề và mô tả trang web

Sửa `docusaurus.config.js`:

- `title` / `tagline`: tiêu đề và phụ đề toàn trang
- `url` / `baseUrl`: địa chỉ triển khai
- `i18n`: ngôn ngữ và ngôn ngữ mặc định

Tiêu đề SEO, mô tả và khẩu hiệu của trang chủ nằm trong `src/data/constants.tsx` (`TITLE`, `DESCRIPTION`, `SLOGAN`, `SITE_NAME`…).

## Tài liệu hướng dẫn và giới thiệu

Sửa tệp tương ứng trong thư mục `docs/`; bản dịch các ngôn ngữ khác nằm trong `i18n/<locale>/docusaurus-plugin-content-docs/current/`. Cấu trúc thanh bên nằm trong `sidebars.js`.

## Prompt trang chủ

Dữ liệu gốc nằm trong `src/data/prompt.json` — một mảng, mỗi đối tượng chứa tất cả phiên bản ngôn ngữ dưới các khóa như `zh` / `en` / `ja`. Khi thêm prompt, định dạng như sau:

```json
{
  "zh": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "en": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "website": null,
  "tags": ["music"],
  "id": 500,
  "weight": 1
}
```

- Giá trị `tags` xem trong `src/data/tags.tsx`; khi thêm thẻ mới cần bổ sung bản dịch cho 18 ngôn ngữ (`i18n/<locale>/code.json`)
- `website` là liên kết nguồn, nếu không có thì điền `null`
- `weight` là trọng số sắp xếp; thứ tự mặc định của trang chủ còn chịu ảnh hưởng của `ALL_IDS` trong `src/data/constants.tsx`

Sau khi sửa, chạy `python CodeUpdateHandler.py`, script sẽ:

1. tách và tạo `src/data/prompt_<locale>.json` theo ngôn ngữ
2. tạo `src/data/cards/<id>_<locale>.json` cho từng prompt và từng ngôn ngữ (kèm gợi ý liên quan, meta title/description, FAQ, thời gian đăng)
3. tạo bộ sưu tập yêu thích / thẻ mặc định trong `src/data/default/`
4. chuyển đổi giản thể/phồn thể bằng OpenCC
5. tạo tệp bao trang chủ cho từng ngôn ngữ `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` (ngôn ngữ mặc định dùng trực tiếp `src/pages/index.tsx`)

![Luồng dữ liệu: dữ liệu chính prompt.json được python CodeUpdateHandler.py tách theo ngôn ngữ, tạo tệp prompt từng ngôn ngữ và JSON thẻ theo từng id, dùng OpenCC chuyển đổi giản thể/phồn thể](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` là nguồn biên tập tiêu đề/mô tả SEO của từng prompt, `src/data/meta_faqs.json` là nguồn FAQ của trang chi tiết; cả hai đều được `CodeUpdateHandler.py` nhúng vào thẻ tương ứng theo ngôn ngữ.

> **Lưu ý**: nên đặt `id` từ 500 trở lên để tránh xung đột với ID của prompt hiện có hoặc nội dung cộng đồng. `CodeUpdateHandler.py` tạo dữ liệu thẻ, còn vỏ trang chi tiết do `scripts/genPromptPages.mjs` tạo — cả hai đều được chạy tự động bởi hook pre thông qua `scripts/generate.mjs`, không cần tự tạo tệp trang. Prompt tùy chỉnh mặc định không có meta description tuyển chọn và dữ liệu bình luận.

## Các tệp sinh ra khi build

Các tệp sau do script tạo, **không chỉnh sửa thủ công** (phần lớn cũng nằm trong `.gitignore`):

| Sản phẩm sinh ra | Script tạo |
| --- | --- |
| `src/css/antd.dark.css` (bộ kiểu antd sáng và tối) | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` và vỏ cho từng ngôn ngữ | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json` (ảnh chụp màn hình đầu của cộng đồng) | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/` (toàn bộ ngữ liệu cộng đồng, chỉ nhánh triển khai) | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` (các mảnh cùng nguồn) | `plugin-community-shards.js` (`postBuild`) |

`scripts/generate.mjs` là điểm điều phối duy nhất: `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` đều chỉ là `node scripts/generate.mjs [--prod]`. Script sẽ bỏ qua những generator không tồn tại ở nhánh hiện tại, nên cùng một mã nguồn dùng được trên các nhánh `speed` / `main` / `offline`. Khi phát triển, ảnh chụp nhanh cộng đồng mặc định là stub rỗng (không kết nối mạng), chỉ với `--prod` mới lấy dữ liệu thật.

## Backend tùy chỉnh

Dự án mặc định kết nối một backend dùng chung (đăng nhập, yêu thích, cộng đồng, bình luận, đồng bộ giữa thiết bị… đều phụ thuộc vào nó), `src/api` cung cấp đầy đủ hợp đồng giao diện để tham khảo. Bản thân dịch vụ backend chưa mã nguồn mở; nếu cần **tự triển khai đầy đủ có backend**, xem [Chọn hình thức triển khai](../deploy#chọn-hình-thức-triển-khai).

Cấu trúc module API:

```
src/api/
├── index.ts        # điểm xuất thống nhất
├── config.ts       # cấu hình URL API
├── client.ts       # client Axios (kèm interceptor xác thực)
├── token.ts        # đọc/ghi token (độc lập với axios, tránh đưa axios vào gói chính)
├── auth.ts         # API xác thực (đăng nhập/đăng ký/OAuth/không mật khẩu)
├── user.ts         # thông tin người dùng
├── prompts.ts      # CRUD prompt + tìm kiếm + bỏ phiếu
├── favorites.ts    # cập nhật tăng dần yêu thích
├── myspace.ts      # dữ liệu không gian của tôi (nguồn dữ liệu cốt lõi)
├── comments.ts     # hệ thống bình luận
├── homepage.ts     # dữ liệu thẻ trang chủ (đọc JSON tĩnh, không qua backend)
└── sessionCache.ts # dấu vết cục bộ cần xóa khi đăng xuất (dùng chung cho ba đường đăng xuất)
```

Cơ chế lưu đệm: dữ liệu API dùng `lscache` kết hợp ETag để lưu đệm thông minh — khi máy chủ trả về 304 Not Modified sẽ dùng trực tiếp bộ nhớ đệm cục bộ, giảm truyền dữ liệu. Dữ liệu prompt trang chủ được đóng gói theo ngôn ngữ thành JSON tĩnh, không đi qua backend.

## Giao diện và kiểu dáng

- Token chủ đề Ant Design nằm trong `src/theme/antdTokens.mjs`, dùng chung bởi `src/theme/Root.tsx` (`ConfigProvider` lúc chạy) và `scripts/genAntdCss.mjs` (trích xuất tĩnh lúc build)
- Biến CSS cấp trang và hai bảng màu sáng/tối nằm trong `src/css/custom.css`
- Sau khi sửa token hoặc cách dùng component, chạy `node scripts/genAntdCss.mjs --force` để buộc tạo lại kiểu, sau đó `yarn start` để xem trước
