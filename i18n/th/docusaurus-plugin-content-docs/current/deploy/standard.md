---
sidebar_label: การติดตั้งใช้งานแบบมาตรฐาน
title: การติดตั้งใช้งาน AI Short แบบมาตรฐาน | Build ในเครื่อง, Vercel, Cloudflare, Docker
description: บทเรียนการติดตั้งใช้งาน AI Short แบบมาตรฐาน ใช้ backend ทางการร่วมกัน รองรับ build ในเครื่อง ติดตั้งบน Vercel ในคลิกเดียว Cloudflare Pages และ Docker พร้อมใช้งานทันที
---

# การติดตั้งใช้งานแบบมาตรฐาน

ใช้ backend ทางการร่วมกัน พร้อมใช้งานทันที ก่อนอื่นให้ fork โปรเจกต์แล้วเลือกวิธีติดตั้งใช้งานหนึ่งวิธี

**ข้อกำหนดสภาพแวดล้อม**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) ขึ้นไป รองรับ macOS, Windows (รวม WSL) และ Linux ขณะ build ยังต้องเข้าถึงเครือข่าย (เพื่อดึง snapshot พรอมต์ชุมชน หากดึงไม่ได้จะใช้ snapshot ในเครื่อง ไม่กระทบความสำเร็จของการ build)

![โทโพโลยีการติดตั้งใช้งานแบบมาตรฐาน: หลัง fork โปรเจกต์ ติดตั้งใช้งานด้วย build ในเครื่อง, Vercel, Cloudflare Pages หรือ Docker แล้วใช้ backend ทางการร่วมกันได้ทันที (เข้าสู่ระบบ รายการโปรด ชุมชน ความคิดเห็น การซิงค์ข้ามอุปกรณ์)](/img/docs/standard-deploy-topology.svg)

## Build ในเครื่อง

```shell
# ติดตั้ง dependencies
yarn

# พัฒนาในเครื่อง
yarn start

# build: build ทั้ง 18 ภาษาตามบล็อก (build ครั้งเดียวจะหน่วยความจำไม่พอ) ผลลัพธ์อยู่ในโฟลเดอร์ build; ต้องการภาษาเดียวดู --locale ด้านล่าง
yarn build
```

> **build เฉพาะบางภาษา**: ใช้ `yarn build --locale <locale>` (เช่น `zh-Hans`, `en`, `ja`… รายการ locale ทั้งหมดดูใน `scripts/i18nLocales.mjs`)
>
> ⚠ เมื่อระบุ **locale ที่ไม่ใช่ค่าเริ่มต้นเพียงตัวเดียว** ภาษานั้นจะกลายเป็นรากของเว็บ (ผลลัพธ์อยู่ใน `build/` โดยตรง URL ไม่มีคำนำหน้า `/en/`) หากต้องการสร้างหลายภาษาพร้อมกัน ให้ระบุ locale ทั้งหมดใน**คำสั่งเดียว** โดยค่าเริ่มต้นอยู่ข้างหน้า: `yarn build --locale zh-Hans --locale en` (→ `build/` รากภาษาจีน + `build/en/`) สำหรับทั้ง 18 ภาษาใช้ `yarn build` โดยตรง (แบ่งบล็อกอัตโนมัติ + รวม sitemap)

หลัง build เสร็จ `build/` คือผลลัพธ์ที่ติดตั้งบนเซิร์ฟเวอร์สแตติกใดก็ได้ ในเครื่องสามารถรัน `yarn serve` เพื่อดูตัวอย่าง

> hook ก่อน build จะรัน `scripts/generate.mjs` โดยอัตโนมัติ: สร้างสไตล์สแตติกของ antd, เปลือกหน้ารายละเอียดพรอมต์กว่า 5000 หน้า, snapshot ชุมชน ฯลฯ การ build ครั้งแรกจะช้ากว่าเป็นเรื่องปกติ

## ติดตั้งใช้งานบน Vercel

คลิกปุ่มด้านล่างเพื่อติดตั้งใช้งานบน Vercel ในคลิกเดียว:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **หมายเหตุ**: แพ็กเกจฟรีของ Vercel อาจแจ้งข้อผิดพลาดเพราะหน่วยความจำไม่พอ ให้เปลี่ยนเป็นการติดตั้งใช้งานภาษาเดียว — ไปที่ **Settings → Build & Deployment → Build Command** ของโปรเจกต์ คลิก **Override** แล้วเปลี่ยนเป็นคำสั่งภาษาเดียว (จีน `yarn build --locale zh-Hans`, โปรตุเกส `yarn build --locale pt`, ภาษาอื่นทำนองเดียวกัน)
>
> หากต้องการติดตามการอัปเดต upstream ในคลิกเดียวในภายหลัง โปรดใช้ Fork แทนการสร้าง repository ใหม่ รายละเอียดดูที่[เปิดใช้การอัปเดตแบบซิงค์](./sync-updates)

## ติดตั้งใช้งานบน Cloudflare Pages

ก่อนอื่น 👉 [fork โปรเจกต์](https://github.com/rockbenben/ChatGPT-Shortcut/fork) แล้วทำตามขั้นตอน:

1. เปิด[หน้าสร้าง Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) เลือก **Connect to Git** หากถูกพาไปที่หน้า Create a Worker ทางเข้า Pages อยู่ที่ **Get started** ด้านล่าง
2. เชื่อมโยง repository ที่เพิ่ง fork
3. กำหนดค่า build:
   - **Build command**: `yarn build --locale zh-Hans` (เปลี่ยน locale ตามภาษาที่จะติดตั้งใช้งาน โปรตุเกสใช้ `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. คลิก **Deploy** และรอ Cloudflare Pages build เสร็จ

> **`YARN_VERSION` ขาดไม่ได้**: ระบบ build v3 ของ Cloudflare ใช้ Yarn 4.9.1 เป็นค่าเริ่มต้น และไม่อนุมานเวอร์ชันจาก `yarn.lock` เหมือน v2 อีกต่อไป repository นี้ใช้ lockfile ของ Yarn Classic v1 หากไม่ล็อกเวอร์ชันจะถูก Yarn 4 เข้าควบคุม ไม่ต้องตั้ง Node — v3 ใช้ 22.16.0 เป็นค่าเริ่มต้น ซึ่งเกินข้อกำหนด 22.12 ขึ้นไปของโปรเจกต์แล้ว

หลังจากนั้นทุกครั้งที่ push โค้ดใหม่จะกระตุ้น build และติดตั้งใช้งานโดยอัตโนมัติ

## ติดตั้งใช้งานด้วย Docker

ติดตั้งใช้งานด้วยคำสั่งเดียว:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

หรือใช้ `docker-compose`:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

อิมเมจถูก build และ push เมื่อ GitHub ออกรีลีส รองรับทั้ง amd64 และ arm64; `latest` อัปเดตตามเวอร์ชันทางการ คุณยัง build ได้โดยตรงในโฟลเดอร์รากของ repository นี้:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## เอกสารที่เกี่ยวข้อง

- [การกำหนดค่าและการปรับแต่ง](./configuration) - แก้ไขชื่อเรื่อง พรอมต์ และ backend ของเว็บ
- [เวอร์ชันติดตั้งใช้งานแบบออฟไลน์](./offline) - โซลูชันออฟไลน์สำหรับสภาพแวดล้อมที่ไม่มีอินเทอร์เน็ต
- [เปิดใช้การอัปเดตแบบซิงค์](./sync-updates) - ให้ fork ตาม upstream
