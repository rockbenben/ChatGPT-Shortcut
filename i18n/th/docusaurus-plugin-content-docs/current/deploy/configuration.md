---
sidebar_label: การกำหนดค่าและการปรับแต่ง
title: การกำหนดค่าและการปรับแต่ง AI Short | เปลี่ยนชื่อ เว็บ พรอมต์ และ backend
description: ปรับแต่ง AI Short — แก้ชื่อและคำอธิบายเว็บ เพิ่มพรอมต์หน้าแรก เชื่อมต่อ backend ที่กำหนดเอง พร้อมคำอธิบายไฟล์ที่สร้างตอน build และโครงสร้างโมดูล API
---

# การกำหนดค่าและการปรับแต่ง

AI Short เป็นโอเพนซอร์ส คุณสามารถแก้ไขชื่อเว็บ คำอธิบาย พรอมต์ และ backend ได้อย่างอิสระ

## ชื่อและคำอธิบายเว็บไซต์

แก้ไข `docusaurus.config.js`:

- `title` / `tagline`: ชื่อเรื่องและคำโปรยของทั้งเว็บ
- `url` / `baseUrl`: ที่อยู่ที่ติดตั้งใช้งาน
- `i18n`: ภาษาและภาษาเริ่มต้น

ชื่อเรื่อง SEO คำอธิบาย และสโลแกนของหน้าแรกอยู่ใน `src/data/constants.tsx` (`TITLE`, `DESCRIPTION`, `SLOGAN`, `SITE_NAME` ฯลฯ)

## คู่มือการใช้งานและบทนำ

แก้ไฟล์ที่เกี่ยวข้องในโฟลเดอร์ `docs/` ส่วนคำแปลภาษาอื่นอยู่ใน `i18n/<locale>/docusaurus-plugin-content-docs/current/` โครงสร้างแถบด้านข้างอยู่ใน `sidebars.js`

## พรอมต์หน้าแรก

ข้อมูลต้นทางอยู่ใน `src/data/prompt.json` — เป็นอาร์เรย์ แต่ละอ็อบเจกต์เก็บทุกเวอร์ชันภาษาไว้ใต้คีย์อย่าง `zh` / `en` / `ja` เมื่อเพิ่มพรอมต์ รูปแบบเป็นดังนี้:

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

- ค่าของ `tags` ดูได้ใน `src/data/tags.tsx` การเพิ่มแท็กใหม่ต้องเพิ่มคำแปลทั้ง 18 ภาษาด้วย (`i18n/<locale>/code.json`)
- `website` คือลิงก์แหล่งที่มา หากไม่มีให้ใส่ `null`
- `weight` คือค่าน้ำหนักการจัดเรียง ลำดับเริ่มต้นของหน้าแรกยังขึ้นอยู่กับ `ALL_IDS` ใน `src/data/constants.tsx` ด้วย

หลังแก้ไขแล้วรัน `python CodeUpdateHandler.py` สคริปต์จะ:

1. แยกและสร้าง `src/data/prompt_<locale>.json` ตามภาษา
2. สร้าง `src/data/cards/<id>_<locale>.json` สำหรับแต่ละพรอมต์และแต่ละภาษา (พร้อมพรอมต์ที่เกี่ยวข้อง meta title/description, FAQ, เวลาที่เผยแพร่)
3. สร้างชุดรายการโปรด / พรอมต์อื่นเริ่มต้นใน `src/data/default/`
4. แปลงตัวย่อ/ตัวเต็มด้วย OpenCC
5. สร้างไฟล์ห่อหน้าแรกของแต่ละภาษา `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` (ภาษาเริ่มต้นใช้ `src/pages/index.tsx` โดยตรง)

![ไปป์ไลน์ข้อมูล: ข้อมูลหลัก prompt.json ถูกแยกตามภาษาด้วย python CodeUpdateHandler.py สร้างไฟล์พรอมต์ของแต่ละภาษาและ JSON การ์ดของแต่ละ id พร้อมแปลงตัวย่อ/ตัวเต็มด้วย OpenCC](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` เป็นต้นทางสำหรับแก้ไขชื่อเรื่อง/คำอธิบาย SEO ของแต่ละพรอมต์ `src/data/meta_faqs.json` เป็นต้นทางสำหรับ FAQ ของหน้ารายละเอียด ทั้งสองจะถูก `CodeUpdateHandler.py` ฝังลงในการ์ดที่ตรงกันตามภาษา

> **ข้อควรระวัง**: แนะนำให้ตั้ง `id` ตั้งแต่ 500 ขึ้นไป เพื่อหลีกเลี่ยงการชนกับ ID ของพรอมต์ที่มีอยู่หรือเนื้อหาชุมชน `CodeUpdateHandler.py` สร้างข้อมูลการ์ด ส่วนเปลือกหน้ารายละเอียดสร้างโดย `scripts/genPromptPages.mjs` — ทั้งสองรันอัตโนมัติผ่าน hook pre ด้วย `scripts/generate.mjs` ไม่ต้องสร้างไฟล์หน้าเอง พรอมต์ที่กำหนดเองจะไม่มี meta description ที่คัดสรรและข้อมูลความคิดเห็นเป็นค่าเริ่มต้น

## ไฟล์ที่สร้างขึ้นตอน build

ไฟล์ต่อไปนี้สร้างโดยสคริปต์ **ห้ามแก้ไขด้วยตนเอง** (ส่วนใหญ่ยังอยู่ใน `.gitignore` ด้วย):

| ผลลัพธ์ที่สร้าง | สคริปต์ที่สร้าง |
| --- | --- |
| `src/css/antd.dark.css` (สไตล์ antd สว่างและมืด) | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` และเปลือกของแต่ละภาษา | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json` (snapshot หน้าแรกของชุมชน) | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/` (คลังเนื้อหาชุมชนทั้งหมด เฉพาะสาขาที่ติดตั้งใช้งาน) | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` (ชิ้นส่วน same-origin) | `plugin-community-shards.js` (`postBuild`) |

`scripts/generate.mjs` เป็นจุดประสานงานเพียงจุดเดียว: `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` ล้วนเป็นเพียง `node scripts/generate.mjs [--prod]` สคริปต์จะข้าม generator ที่ไม่มีในสาขาปัจจุบัน โค้ดชุดเดียวกันจึงใช้ได้บนสาขา `speed` / `main` / `offline` ในโหมดพัฒนาจะเขียน snapshot ชุมชนเป็น stub ว่าง (ไม่เชื่อมต่อเครือข่าย) เฉพาะ `--prod` เท่านั้นที่จะดึงข้อมูลจริง

## Backend ที่กำหนดเอง

โปรเจกต์เชื่อมต่อ backend ร่วมกันเป็นค่าเริ่มต้น (เข้าสู่ระบบ รายการโปรด ชุมชน ความคิดเห็น การซิงค์ข้ามอุปกรณ์ ล้วนพึ่งพา backend นี้) `src/api` มีสัญญาส่วนติดต่อครบถ้วนให้อ้างอิง บริการ backend เองยังไม่เปิดซอร์สโค้ด หากต้องการ**ติดตั้งใช้งานเต็มรูปแบบพร้อม backend** ดูที่[เลือกรูปแบบการติดตั้งใช้งาน](../deploy#เลือกรูปแบบการติดตั้งใช้งาน)

โครงสร้างโมดูล API:

```
src/api/
├── index.ts        # จุดส่งออกแบบรวมศูนย์
├── config.ts       # การกำหนดค่า URL ของ API
├── client.ts       # ไคลเอนต์ Axios (พร้อม interceptor การยืนยันตัวตน)
├── token.ts        # อ่าน/เขียน token (แยกจาก axios เพื่อไม่ให้แพ็กเกจหลักนำเข้า axios)
├── auth.ts         # API การยืนยันตัวตน (เข้าสู่ระบบ/สมัคร/OAuth/ไม่ใช้รหัสผ่าน)
├── user.ts         # ข้อมูลผู้ใช้
├── prompts.ts      # CRUD พรอมต์ + ค้นหา + โหวต
├── favorites.ts    # อัปเดตส่วนเพิ่มของรายการโปรด
├── myspace.ts      # ข้อมูลพื้นที่ของฉัน (แหล่งข้อมูลหลัก)
├── comments.ts     # ระบบความคิดเห็น
├── homepage.ts     # ข้อมูลการ์ดหน้าแรก (อ่านจาก JSON สแตติก ไม่ผ่าน backend)
└── sessionCache.ts # ร่องรอยในเครื่องที่ต้องล้างตอนออกจากระบบ (ใช้ร่วมกันทั้งสามเส้นทาง)
```

กลไกแคช: ข้อมูล API ใช้ `lscache` ร่วมกับ ETag เพื่อแคชอย่างชาญฉลาด — เมื่อเซิร์ฟเวอร์ตอบ 304 Not Modified จะใช้แคชในเครื่องซ้ำทันที ลดการส่งข้อมูล ข้อมูลพรอมต์หน้าแรกถูกบรรจุเป็น JSON สแตติกตามภาษา ไม่ผ่าน backend

## ธีมและสไตล์

- Token ธีม Ant Design อยู่ใน `src/theme/antdTokens.mjs` ใช้ร่วมกันโดย `src/theme/Root.tsx` (`ConfigProvider` ตอนรัน) และ `scripts/genAntdCss.mjs` (ดึงแบบสแตติกตอน build)
- ตัวแปร CSS ระดับเว็บและสองชุดสีสว่าง/มืดอยู่ใน `src/css/custom.css`
- หลังแก้ไข token หรือวิธีใช้คอมโพเนนต์ ให้รัน `node scripts/genAntdCss.mjs --force` เพื่อบังคับสร้างสไตล์ใหม่ แล้วรัน `yarn start` เพื่อดูตัวอย่าง
