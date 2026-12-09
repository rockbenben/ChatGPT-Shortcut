---
sidebar_label: تثبيت إضافة المتصفح
title: إضافة AI Short | شريط جانبي في ChatGPT/Gemini/Claude · التثبيت في Chrome/Edge/Firefox
description: استدعِ موجّهات AiShort مباشرة من الشريط الجانبي للمتصفح بجوار ChatGPT وGemini وClaude دون تبديل علامات التبويب والنسخ واللصق. تثبيت بنقرة واحدة في Chrome وEdge وFirefox.
---

# تثبيت إضافة المتصفح

تحزم إضافة AI Short (ChatGPT Shortcut) أكثر من 5000 موجّه محلياً داخل الإضافة، وتعمل في صورة **شريط جانبي ونافذة منبثقة ونافذة مستقلة** بجوار صفحات ChatGPT وGemini وClaude وDeepSeek وغيرها، فلا تحتاج إلى العودة إلى aishort.top للنسخ واللصق. تدعم Chrome وEdge وFirefox، ويمكن استدعاؤها سريعاً بـ `Alt + Shift + S`.

## طرق التثبيت

### 1. متاجر التطبيقات (موصى به، تثبيت بنقرة واحدة)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (متوافقة مع نسخة Chrome بدءاً من v4.4.0، وللاختلافات راجع [إعدادات إضافة Firefox](./firefox-extension-setting))

### 2. لا يفتح المتجر؟ حزمة تثبيت محلية

نزّل من المصادر التالية ثم ثبّت وفق الدليل المقابل:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **مرايا داخل الصين**: [قرص Alist السحابي](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension)；[Lanzou Cloud (كلمة المرور: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 أدلة التثبيت: [ملف CRX](./manual-chrome-extension) · [ملف ZIP](./manual-chrome-extension-zip)

## بعد التثبيت

اضغط `Alt + Shift + S` أو انقر أيقونة شريط الأدوات. للاستخدام المفصل راجع [دليل الاستخدام](./usage).

## ملاحظة الخصوصية

- تحتوي الإضافة على مكتبة موجّهات مدمجة، والتصفح والبحث والنسخ لا تحتاج إلى حساب، ولا تُحقن أي محتوى في المواقع التي تزورها
- تُحفظ تفضيلات اللغة والسمة ووضع العرض في التخزين المحلي للإضافة
- لا تطلب واجهة AiShort API إلا الوظائف التي تحتاج إلى حساب: تسجيل الدخول والمجتمع ومزامنة المفضلة وغيرها؛ ولا تُقرأ محتويات الصفحات التي تزورها أو تُعدَّل (وفق أوصاف الأذونات في كل متجر تطبيقات)
- لتفاصيل معالجة البيانات راجع [سياسة الخصوصية](../privacy-policy)

## سكربت Tampermonkey

بالإضافة إلى الإضافة، نوفر [**سكربت ChatGPT Shortcut Anywhere لـ Tampermonkey**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere).
Tampermonkey هو إضافة متصفح تتيح تشغيل سكربتات مخصصة لتحسين وظائف المواقع.

بهذا السكربت يمكنك استدعاء الشريط الجانبي لـ AiShort على أي موقع. لكن انتبه: لأن صفحة ChatGPT الرسمية تمنع حقن السكربتات، فإن السكربت يعمل هناك في صورة **نافذة منبثقة** لا شريط جانبي.

بعد تفعيل الشريط الجانبي لـ AiShort ستجد في أسفل يمين المواقع المدعومة أيقونة تبديل خضراء. انقرها لفتح الشريط الجانبي أو إغلاقه. المدعوم افتراضياً حالياً: ChatGPT وGemini وClaude وDoubao وغيرها.

![](/img/docs/extension-sidebar.webp)
