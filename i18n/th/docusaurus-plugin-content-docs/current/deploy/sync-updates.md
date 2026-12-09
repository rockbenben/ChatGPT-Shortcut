---
sidebar_label: เปิดใช้การอัปเดตแบบซิงค์
title: การอัปเดตแบบซิงค์ AI Short | fork ตาม upstream อัตโนมัติ
description: ให้ fork AI Short ของคุณตามการอัปเดต upstream — แก้ปัญหา Vercel ไม่แจ้งการอัปเดต ใช้ Sync fork ของ GitHub หรือรวมด้วยตนเอง
---

# เปิดใช้การอัปเดตแบบซิงค์

เมื่อติดตั้งใช้งานบน Vercel ในคลิกเดียว Vercel จะ**สร้าง repository ใหม่**แทนการ fork จึงไม่รับรู้การอัปเดต upstream และโปรเจกต์จะหยุดอยู่ที่เวอร์ชันเก่าเสมอ วิธีแก้คือ fork ก่อนแล้วจึงนำ fork เข้า Vercel:

1. บนหน้า GitHub ของโปรเจกต์ คลิกปุ่ม **Fork** ที่มุมขวาบน
2. เปิด[หน้าสร้างโปรเจกต์ใหม่ของ Vercel](https://vercel.com/new) ที่ส่วน Import Git Repository เลือก repository ที่เพิ่ง fork แล้วติดตั้งใช้งาน
3. หลังจากนั้นทุกครั้งที่ซิงค์ upstream Vercel จะ build ใหม่ให้อัตโนมัติ

## ซิงค์โค้ด upstream

### วิธีที่ 1: ซิงค์ผ่านหน้า GitHub (แนะนำ)

1. เปิดหน้า repository ที่คุณ fork
2. เหนือตัวเลือกสาขา คลิก **Sync fork**
3. คลิก **Update branch**

หลังซิงค์ Vercel จะกระตุ้นการติดตั้งใช้งานใหม่หนึ่งครั้งโดยอัตโนมัติ นี่คือฟังก์ชันพื้นเมืองของ GitHub ไม่ต้องตั้งค่า Actions เพิ่มเติม

### วิธีที่ 2: รวมด้วยตนเองในเครื่อง

```bash
# เพิ่ม repository upstream (ครั้งเดียว)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# ดึงการอัปเดต upstream
git fetch upstream

# รวมเข้ากับสาขาของคุณ (เลือก main หรือ speedup/data-retrieval ตามสาขาที่ติดตั้งใช้งาน)
git checkout main
git merge upstream/main

# push กลับไปยัง fork ของคุณ
git push origin main
```

สามารถอ้างอิง[เอกสาร GitHub เรื่องการซิงค์ fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) เพิ่มเติมได้

## ข้อควรระวัง

- **การเลือกสาขา**: `main` คือฐานเปิดซอร์ส (ไม่มีโฆษณา/สถิติ), `speedup/data-retrieval` คือสาขาที่ติดตั้งใช้งานออนไลน์ ส่วนเวอร์ชันออฟไลน์ใช้ `offline` โปรดซิงค์สาขาที่ตรงกับวิธีติดตั้งใช้งานของคุณ
- **รวมเนื้อหาที่กำหนดเองให้มากที่สุด**: หลังจากแก้ชื่อเรื่องเว็บ พรอมต์ หรือการกำหนดค่า การซิงค์ upstream อาจเกิดข้อขัดแย้ง ให้แยกการแก้ไขที่กำหนดเองไว้ใน commit แยก เมื่อเกิดข้อขัดแย้งให้เก็บส่วนของคุณไว้
- **อย่าซิงค์ `gh-pages`**: นั่นคือสาขาผลิตภัณฑ์ที่ติดตั้งใช้งาน Actions อัปเดตให้อัตโนมัติ
- กด Star / Watch ให้โปรเจกต์เพื่อรับการแจ้งเตือนฟังก์ชันใหม่ได้ทันเวลา
