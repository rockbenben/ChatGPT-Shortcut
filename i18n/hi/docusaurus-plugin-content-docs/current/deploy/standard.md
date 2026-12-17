---
sidebar_label: मानक परिनियोजन
title: AI Short मानक परिनियोजन | स्थानीय निर्माण, Vercel, Cloudflare, Docker
description: AI Short मानक परिनियोजन ट्यूटोरियल — आधिकारिक साझा बैकएंड का पुनः उपयोग, स्थानीय निर्माण, Vercel एक-क्लिक परिनियोजन, Cloudflare Pages और Docker के साथ सीधे तैयार।
---

# मानक परिनियोजन

आधिकारिक साझा बैकएंड का पुनः उपयोग करें, सीधे तैयार। पहले इस परियोजना को fork करें, फिर परिनियोजन का कोई एक तरीका चुनें।

**पर्यावरण आवश्यकताएँ**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) या नया संस्करण; macOS, Windows (WSL सहित) और Linux समर्थित। निर्माण के समय नेटवर्क तक पहुँच भी ज़रूरी है (सामुदायिक प्रॉम्प्ट स्नैपशॉट लाने के लिए; न मिलने पर स्थानीय स्नैपशॉट उपयोग होता है और निर्माण सफल ही रहता है)।

![मानक परिनियोजन टोपोलॉजी: परियोजना fork करने के बाद स्थानीय निर्माण, Vercel, Cloudflare Pages या Docker में से कोई एक तरीका चुनें; आधिकारिक साझा बैकएंड (लॉगिन, संग्रह, समुदाय, टिप्पणियाँ, क्रॉस-डिवाइस सिंक) सीधे उपयोग होता है](/img/docs/standard-deploy-topology.svg)

## स्थानीय निर्माण

```shell
# निर्भरताएँ इंस्टॉल करें
yarn

# स्थानीय डेवलपमेंट
yarn start

# निर्माण: सभी 18 भाषाओं को चरणों में बनाएँ (एक साथ बनाने पर OOM हो सकता है), आउटपुट build फ़ोल्डर में; केवल एक भाषा के लिए नीचे देखें --locale
yarn build
```

> **केवल कुछ भाषाएँ बनाना**: `yarn build --locale <locale>` का उपयोग करें (जैसे `zh-Hans`, `en`, `ja`…… पूरी locale सूची `scripts/i18nLocales.mjs` में)।
>
> ⚠ केवल **एक गैर-डिफ़ॉल्ट** locale देने पर वही भाषा साइट की जड़ बन जाती है (आउटपुट सीधे `build/` में, URL में `/en/` प्रीफ़िक्स नहीं)। एक साथ कई भाषाएँ बनाने के लिए सभी locale **एक ही** कमांड में दें, डिफ़ॉल्ट भाषा सबसे पहले: `yarn build --locale zh-Hans --locale en` (→ `build/` चीनी जड़ + `build/en/`)। सभी 18 भाषाओं के लिए सीधे `yarn build` (अपने आप चरणों में + sitemap विलय)।

निर्माण पूरा होने पर `build/` किसी भी स्टैटिक सर्वर पर परिनियोजित करने योग्य आउटपुट है; स्थानीय रूप से `yarn serve` से पूर्वावलोकन कर सकते हैं।

> निर्माण से पहले pre हुक अपने आप `scripts/generate.mjs` चलाता है: antd स्टैटिक स्टाइल, 5000+ प्रॉम्प्ट विवरण पेज शेल, सामुदायिक स्नैपशॉट आदि बनाता है। पहली बार निर्माण धीमा होना सामान्य बात है।

## Vercel परिनियोजन

नीचे दिए बटन से एक क्लिक में Vercel पर परिनियोजित करें:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **ध्यान दें**: Vercel का मुफ़्त संस्करण मेमोरी कम पड़ने पर त्रुटि दे सकता है। एक भाषा में परिनियोजन कर लें — परियोजना की **Settings → Build & Deployment → Build Command** में जाकर **Override** पर क्लिक करें और एक-भाषा कमांड डालें (चीनी `yarn build --locale zh-Hans`, पुर्तगाली `yarn build --locale pt`, अन्य भाषाओं के लिए इसी तरह)।
>
> अगर आगे चलकर एक क्लिक में अपस्ट्रीम अपडेट के साथ चलना चाहते हैं, तो नया रिपॉज़िटरी बनाने के बजाय Fork करें; विवरण देखें [सिंक अपडेट चालू करें](./sync-updates)।

## Cloudflare Pages परिनियोजन

पहले 👉 [इस परियोजना को fork करें](https://github.com/rockbenben/ChatGPT-Shortcut/fork), फिर इन चरणों से परिनियोजित करें:

1. [Pages निर्माण पेज](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) खोलें और **Connect to Git** चुनें। यदि Create a Worker पेज पर पहुँच जाएँ, तो Pages का प्रवेश नीचे **Get started** में है
2. अभी fork किया गया रिपॉज़िटरी जोड़ें
3. निर्माण कॉन्फ़िगर करें:
   - **Build command**: `yarn build --locale zh-Hans` (परिनियोजित भाषा के अनुसार locale बदलें, पुर्तगाली के लिए `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. **परिनियोजित करें** पर क्लिक करें और Cloudflare Pages का निर्माण पूरा होने की प्रतीक्षा करें

> **`YARN_VERSION` नहीं छोड़ सकते**: Cloudflare की v3 निर्माण प्रणाली डिफ़ॉल्ट रूप से Yarn 4.9.1 उपयोग करती है और v2 की तरह `yarn.lock` से संस्करण नहीं निकालती। यह रिपॉज़िटरी Yarn Classic v1 का lockfile है; संस्करण नहीं बाँधा गया तो Yarn 4 उसे संभाल लेता है। Node सेट करने की ज़रूरत नहीं — v3 में डिफ़ॉल्ट 22.16.0 है, जो इस परियोजना की 22.12+ आवश्यकता पूरी करता है।

इसके बाद हर बार नया कोड push करने पर निर्माण और परिनियोजन अपने आप चलेगा।

## Docker परिनियोजन

एक कमांड में परिनियोजित करें:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

या `docker-compose` का उपयोग करें:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

इमेज GitHub पर रिलीज़ के समय बनकर push होती है, amd64 और arm64 दोनों समर्थित; `latest` स्थिर संस्करण के साथ अपडेट होता है। इस रिपॉज़िटरी की जड़ में सीधे भी बना सकते हैं:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## संबंधित दस्तावेज़

- [कॉन्फ़िगरेशन और अनुकूलन](./configuration) - साइट का शीर्षक, प्रॉम्प्ट और बैकएंड बदलें
- [ऑफ़लाइन परिनियोजन संस्करण](./offline) - बिना बाहरी नेटवर्क वाले वातावरण का ऑफ़लाइन समाधान
- [सिंक अपडेट चालू करें](./sync-updates) - अपने fork को अपस्ट्रीम के साथ चलाएँ
