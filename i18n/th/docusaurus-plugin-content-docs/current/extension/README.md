---
sidebar_label: ติดตั้งส่วนขยายเบราว์เซอร์
title: ส่วนขยาย AI Short | แถบด้านข้าง ChatGPT/Gemini/Claude · Chrome/Edge/Firefox
description: เรียกใช้พรอมต์ AiShort จากแถบด้านข้างเบราว์เซอร์ เคียงข้าง ChatGPT, Gemini, Claude โดยไม่ต้องสลับแท็บคัดลอก ติดตั้งในคลิกเดียวบน Chrome, Edge และ Firefox
---

# ติดตั้งส่วนขยายเบราว์เซอร์

ส่วนขยาย AI Short (ChatGPT Shortcut) บรรจุพรอมต์กว่า 5000 รายการไว้ในส่วนขยายเอง ใช้งานได้ใน**สามรูปแบบ: แถบด้านข้าง หน้าต่างเล็ก และหน้าต่างแยกอิสระ** วางเคียงกับหน้าสนทนา ChatGPT, Gemini, Claude, DeepSeek ฯลฯ ไม่ต้องกลับไปคัดลอกวางที่ aishort.top อีก รองรับ Chrome, Edge, Firefox กด `Alt + Shift + S` เพื่อเรียกใช้อย่างรวดเร็ว

## วิธีติดตั้ง

### 1. ร้านค้าแอป (แนะนำ ติดตั้งในคลิกเดียว)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (ตั้งแต่ v4.4.0 ปรับให้ตรงกับเวอร์ชัน Chrome แล้ว ดูความแตกต่างที่[การตั้งค่าส่วนขยาย Firefox](./firefox-extension-setting))

### 2. เปิดร้านค้าไม่ได้? แพ็กเกจติดตั้งในเครื่อง

ดาวน์โหลดจากช่องทางต่อไปนี้แล้วติดตั้งตามบทเรียนที่ตรงกัน:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **มิเรอร์ในประเทศ**: [Alist cloud drive](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension); [Lanzou Cloud (รหัสผ่าน: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 บทเรียนการติดตั้ง: [ไฟล์ CRX](./manual-chrome-extension) · [ไฟล์ ZIP](./manual-chrome-extension-zip)

## หลังติดตั้ง

กด `Alt + Shift + S` เพื่อเรียกใช้ หรือคลิกไอคอนบนแถบเครื่องมือ วิธีใช้โดยละเอียดดูที่[บทเรียนการใช้งาน](./usage)

## ความเป็นส่วนตัว

- ส่วนขยายมีไลบรารีพรอมต์ในตัว การเรียกดู ค้นหา และคัดลอกไม่ต้องใช้บัญชี และไม่แทรกเนื้อหาลงในเว็บไซต์ที่คุณเยี่ยมชม
- ภาษา ธีม โหมดแสดงผล ฯลฯ ถูกเก็บไว้ในที่เก็บภายในของส่วนขยาย
- เฉพาะฟังก์ชันที่ต้องใช้บัญชี เช่น การเข้าสู่ระบบ ชุมชน และการซิงค์รายการโปรด จึงจะเรียก API ของ AiShort; ไม่มีการอ่านหรือแก้ไขเนื้อหาหน้าเว็บที่คุณเยี่ยมชม (ดูคำอธิบายสิทธิ์ของแต่ละร้านค้าแอป)
- รายละเอียดการประมวลผลข้อมูลดูที่[นโยบายความเป็นส่วนตัว](../privacy-policy)

## สคริปต์ Tampermonkey

นอกจากส่วนขยาย เรายังมี [**สคริปต์ Tampermonkey ChatGPT Shortcut Anywhere**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere)
Tampermonkey เป็นส่วนขยายเบราว์เซอร์ที่ให้ผู้ใช้รันสคริปต์กำหนดเองเพื่อเสริมฟังก์ชันของหน้าเว็บ

ด้วยสคริปต์นี้ คุณสามารถเรียกแถบด้านข้าง AiShort บนเว็บไซต์ใดก็ได้ แต่ต้องระวัง: เนื่องจากหน้าอย่างเป็นทางการของ ChatGPT จำกัดการแทรกสคริปต์ ในหน้านั้นสคริปต์จะทำงานในรูปแบบ**หน้าต่างเล็ก**แทนแถบด้านข้าง

หลังจากเปิดใช้แถบด้านข้าง AiShort แล้ว มุมขวาล่างของเว็บที่รองรับจะมีไอคอนสีเขียวสำหรับสลับเปิด-ปิด คลิกไอคอนนี้เพื่อเปิดหรือปิดแถบด้านข้าง ปัจจุบันรองรับ ChatGPT, Gemini, Claude, Doubao ฯลฯ เป็นค่าเริ่มต้น

![](/img/docs/extension-sidebar.webp)
