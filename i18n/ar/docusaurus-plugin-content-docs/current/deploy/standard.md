---
sidebar_label: النشر القياسي
title: النشر القياسي لـ AI Short | البناء المحلي وVercel وCloudflare وDocker
description: "دليل النشر القياسي لـ AiShort على الخادم الرسمي المشترك: البناء المحلي، والنشر على Vercel بنقرة واحدة، وCloudflare Pages، وDocker — جاهز للعمل مباشرة."
---

# النشر القياسي

استخدام الخادم الرسمي المشترك — جاهز للعمل مباشرة. اعمل fork للمشروع أولاً، ثم اختر إحدى طرق النشر.

**المتطلبات**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) أو أحدث، مع دعم macOS وWindows (بما في ذلك WSL) وLinux. يحتاج البناء أيضاً إلى الوصول إلى الإنترنت (لجلب لقطة موجّهات المجتمع؛ وعند تعذّر الجلب تُستخدم اللقطة المحلية ولا يتأثر نجاح البناء).

![مخطط النشر القياسي: بعد عمل fork للمشروع انشره بالبناء المحلي أو Vercel أو Cloudflare Pages أو Docker — وكل الخيارات تستخدم الخادم الرسمي المشترك (تسجيل الدخول والمفضلة والمجتمع والتعليقات والمزامنة بين الأجهزة)](/img/docs/standard-deploy-topology.svg)

## البناء المحلي

```shell
# تثبيت التبعيات
yarn

# التطوير المحلي
yarn start

# البناء: بناء اللغات الـ18 على دفعات (البناء دفعة واحدة يستهلك ذاكرة كبيرة)، والمخرجات في مجلد build؛ ولغة واحدة راجع --locale أدناه
yarn build
```

> **بناء بعض اللغات فقط**: استخدم `yarn build --locale <locale>` (مثل `zh-Hans` و`en` و`ja`… القائمة الكاملة للغات في `scripts/i18nLocales.mjs`).
>
> ⚠ إذا حددت **لغة واحدة** غير اللغة الافتراضية، تصبح تلك اللغة جذر الموقع (تقع المخرجات مباشرة في `build/` والرابط بلا بادئة `/en/`). لإنتاج عدة لغات دفعة واحدة، اذكر جميع اللغات في **الأمر نفسه** مع تقديم اللغة الافتراضية: `yarn build --locale zh-Hans --locale en` (→ `build/` كجذر صيني مع `build/en/`). ولجميع اللغات الـ18 استخدم `yarn build` مباشرة (تقسيم تلقائي + دمج sitemap).

بعد اكتمال البناء يكون `build/` مخرجاً قابلاً للنشر على أي خادم استاتيكي؛ ويمكنك معاينته محلياً بـ `yarn serve`.

> خطاف pre قبل البناء يشغّل تلقائياً `scripts/generate.mjs`: يولّد أنماط antd الاستاتيكية وقوالب صفحات أكثر من 5000 موجّه ولقطة المجتمع وغيرها. بطء البناء الأول أمر طبيعي.

## النشر على Vercel

انقر الزر أدناه للنشر على Vercel بنقرة واحدة:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **ملاحظة**: قد تُخفق الخطة المجانية من Vercel بسبب نقص الذاكرة. انتقل إلى نشر لغة واحدة — افتح في المشروع **Settings → Build & Deployment → Build Command**، وانقر **Override**، وضع أمر لغة واحدة (للصينية `yarn build --locale zh-Hans`، وللبرتغالية `yarn build --locale pt`، وبالمثل لباقي اللغات).
>
> إذا أردت لاحقاً متابعة تحديثات المستودع الأصلي بنقرة واحدة، فاستخدم Fork وليس إنشاء مستودع جديد؛ التفاصيل في [تفعيل التحديث المتزامن](./sync-updates).

## النشر على Cloudflare Pages

أولاً 👉 [اعمل fork للمشروع](https://github.com/rockbenben/ChatGPT-Shortcut/fork)، ثم اتبع الخطوات:

1. افتح [صفحة إنشاء Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) واختر **Connect to Git**. إذا وصلت إلى صفحة Create a Worker، فمدخل Pages في الأسفل عبر **Get started**
2. اربط المستودع الذي عملت له fork للتو
3. أعدّ البناء:
   - **Build command**: `yarn build --locale zh-Hans` (استبدلها بلغة النشر، وللبرتغالية `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. انقر **النشر** وانتظر اكتمال بناء Cloudflare Pages

> **`YARN_VERSION` لا غنى عنها**: نظام البناء v3 في Cloudflare يستخدم Yarn 4.9.1 افتراضياً، ولم يعد يستنتج النسخة من `yarn.lock` كما كان في v2. هذا المستودع يستخدم lockfile بصيغة v1 من Yarn Classic، ودون تثبيت النسخة سيتولى Yarn 4 الأمر. لا حاجة لضبط Node — فالإصدار الافتراضي في v3 هو 22.16.0، وهو أعلى من الحد المطلوب 22.12.

بعد ذلك، كل دفع لكود جديد يُطلق البناء والنشر تلقائياً.

## النشر عبر Docker

النشر بأمر واحد:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

أو باستخدام `docker-compose`:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

يُبنى الصورة ويُدفع عند إصدار نسخة جديدة على GitHub، ويدعم amd64 وarm64؛ ويتحدث `latest` مع الإصدارات الرسمية. ويمكنك أيضاً البناء مباشرة في جذر المستودع:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## وثائق ذات صلة

- [الإعدادات والتخصيص](./configuration) — عنوان الموقع والموجّهات والخادم الخلفي
- [نسخة النشر دون اتصال](./offline) — حل للبيئات بلا إنترنت
- [تفعيل التحديث المتزامن](./sync-updates) — جعل الـ fork يتبع المستودع الأصلي
