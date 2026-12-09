---
sidebar_label: الإعدادات والتخصيص
title: إعدادات وتخصيص AI Short | تعديل العنوان والموجّهات والخادم الخلفي
description: خصّص AI Short — عدّل عنوان الموقع ووصفه، وأضف موجّهات إلى الصفحة الرئيسية، واربط خادمك الخلفي، مع شرح مخلفات البناء وبنية وحدات API.
---

# الإعدادات والتخصيص

AI Short مفتوح المصدر، ويمكنك تعديل اسم الموقع ووصفه والموجّهات والخادم الخلفي وغيرها بحرية.

## عنوان الموقع ووصفه

حرّر `docusaurus.config.js`:

- `title` / `tagline`: عنوان الموقع الكامل والعنوان الفرعي
- `url` / `baseUrl`: عنوان النشر
- `i18n`: اللغات واللغة الافتراضية

عنوان SEO ووصف الصفحة الرئيسية وشعارها النصي في `src/data/constants.tsx` (`TITLE` و`DESCRIPTION` و`SLOGAN` و`SITE_NAME` وغيرها).

## التوثيق والمقدمة

عدّل الملفات المقابلة في مجلد `docs/`؛ وترجمات اللغات الأخرى في `i18n/<locale>/docusaurus-plugin-content-docs/current/`. وبنية الشريط الجانبي في `sidebars.js`.

## موجّهات الصفحة الرئيسية

البيانات المصدرية في `src/data/prompt.json` — مصفوفة يخزّن كل كائن فيها نسخ جميع اللغات تحت مفاتيح مثل `zh` / `en` / `ja`. صيغة إضافة موجّه جديد:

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

- قيم `tags` موضحة في `src/data/tags.tsx`، وإضافة وسم جديد تتطلب إضافة ترجماته إلى 18 لغة (`i18n/<locale>/code.json`)
- `website` هو رابط المصدر، وضعه `null` عند عدم وجوده
- `weight` وزن الفرز؛ ويتأثر ترتيب الصفحة الرئيسية الافتراضي أيضاً بـ `ALL_IDS` من `src/data/constants.tsx`

بعد التعديل شغّل `python CodeUpdateHandler.py`، وسيقوم السكربت بما يلي:

1. تقسيم البيانات حسب اللغة وتوليد `src/data/prompt_<locale>.json`
2. توليد `src/data/cards/<id>_<locale>.json` لكل موجّه وكل لغة (يشمل الموجّهات المشابهة وعنوان/وصف meta والأسئلة الشائعة وتاريخ النشر)
3. توليد مجموعات المفضلة والبطاقات الافتراضية الأخرى في `src/data/default/`
4. تحويل الصينية المبسطة والتقليدية باستخدام OpenCC
5. توليد ملفات غلاف الصفحة الرئيسية لكل لغة `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` (وللغة الافتراضية يُستخدم `src/pages/index.tsx` مباشرة)

![خط معالجة البيانات: يُقسَّم الملف الرئيسي prompt.json بواسطة python CodeUpdateHandler.py حسب اللغة، وتُولَّد ملفات الموجّهات وJSON البطاقات لكل id، ويقوم OpenCC بتحويل الصينية المبسطة والتقليدية](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` هو مصدر تحرير عنوان ووصف SEO للموجّهات، و`src/data/meta_faqs.json` هو مصدر تحرير الأسئلة الشائعة لصفحات الموجّهات؛ ويضمّن `CodeUpdateHandler.py` كليهما في البطاقات المقابلة حسب اللغة.

> **ملاحظة**: ننصح بضبط `id` على 500 أو أكثر لتفادي التعارض مع الموجّهات الحالية أو معرّفات محتوى المجتمع. يولّد `CodeUpdateHandler.py` بيانات البطاقات، أما قوالب صفحات الموجّهات فيولّدها `scripts/genPromptPages.mjs` — وكلاهما يعمل تلقائياً في خطافات pre عبر `scripts/generate.mjs`، فلا حاجة لإنشاء ملفات الصفحات يدوياً. الموجّهات المخصصة ليس لها افتراضياً وصف meta مختار ولا بيانات تعليقات.

## المخلفات المولّدة أثناء البناء

الملفات التالية يولّدها السكربتات، **ولا تحرّرها يدوياً** (ومعظمها في `.gitignore` أيضاً):

| المخلفات | سكربت التوليد |
| --- | --- |
| `src/css/antd.dark.css` (نمطا antd الفاتح والداكن) | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` وقوالب كل لغة | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json` (لقطة الشاشة الأولى للمجتمع) | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/` (المدونة الكاملة للمجتمع، فرع النشر فقط) | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` (الشرائح من نفس المصدر) | `plugin-community-shards.js` (`postBuild`) |

`scripts/generate.mjs` هو نقطة التنسيق الوحيدة: `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` كلها مجرد `node scripts/generate.mjs [--prod]`. ويتجاوز السكربت المولّدات غير الموجودة في الفرع الحالي، فيعمل الكود نفسه في فروع `speed` / `main` / `offline`. أثناء التطوير تُكتب لقطة المجتمع افتراضياً كبيان فارغ (بلا شبكة)، ولا تُجلب البيانات الحقيقية إلا مع `--prod`.

## خادم خلفي مخصص

يتصل المشروع افتراضياً بخادم خلفي مشترك (تعتمد عليه ميزات تسجيل الدخول والمفضلة والمجتمع والتعليقات والمزامنة بين الأجهزة وغيرها)، ويوفر `src/api` عقد الواجهات الكامل للرجوع إليه. خدمة الخادم الخلفي نفسها غير مفتوحة المصدر؛ وللحصول على **نشر كامل مستقل مع خادم خلفي** راجع [اختيار صيغة النشر](../deploy#اختيار-صيغة-النشر).

بنية وحدات API:

```
src/api/
├── index.ts        # نقطة التصدير الموحدة
├── config.ts       # إعدادات عنوان API
├── client.ts       # عميل Axios (مع اعتراضات المصادقة)
├── token.ts        # قراءة/كتابة token (مستقل عن axios لتفادي تضمينه في الحزمة الرئيسية)
├── auth.ts         # واجهات المصادقة (دخول/تسجيل/OAuth/بدون كلمة مرور)
├── user.ts         # معلومات المستخدم
├── prompts.ts      # CRUD الموجّهات + البحث + التصويت
├── favorites.ts    # التحديث التزايدي للمفضلة
├── myspace.ts      # بيانات مساحتي (المصدر الأساسي للبيانات)
├── comments.ts     # نظام التعليقات
├── homepage.ts     # بيانات بطاقات الصفحة الرئيسية (تُقرأ كلها من JSON استاتيكي دون خادم خلفي)
└── sessionCache.ts # الآثار المحلية التي تُمسح عند الخروج (مشتركة بين مسارات الخروج الثلاثة)
```

آلية التخزين المؤقت: تُخزَّن بيانات API مؤقتاً بـ `lscache` مع ETag — فعند إرجاع الخادم 304 Not Modified يُعاد استخدام التخزين المؤقت المحلي مباشرة، مما يقلل نقل البيانات. وبيانات موجّهات الصفحة الرئيسية محزومة كـ JSON استاتيكي حسب اللغة ولا تمر عبر الخادم الخلفي.

## السمة والأنماط

- رموز سمة Ant Design في `src/theme/antdTokens.mjs`، ويستخدمها كل من `src/theme/Root.tsx` (`ConfigProvider` وقت التشغيل) و`scripts/genAntdCss.mjs` (الاستخراج الاستاتيكي أثناء البناء)
- متغيرات CSS على مستوى الموقع واللوحتان الفاتحة والداكنة في `src/css/custom.css`
- بعد تعديل الرموز أو استخدام المكوّنات شغّل `node scripts/genAntdCss.mjs --force` لإعادة توليد الأنماط إجبارياً، ثم عاين بـ `yarn start`
