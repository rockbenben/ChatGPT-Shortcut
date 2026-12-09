---
sidebar_label: ब्राउज़र एक्सटेंशन इंस्टॉल करें
title: AI Short एक्सटेंशन | ChatGPT/Gemini/Claude साइडबार · Chrome/Edge/Firefox
description: ब्राउज़र के साइडबार से सीधे AiShort प्रॉम्प्ट का उपयोग करें, ChatGPT, Gemini, Claude के चैट पेजों के साथ-साथ, बिना टैब बदलकर कॉपी-पेस्ट करें। Chrome, Edge, Firefox में एक-क्लिक इंस्टॉल।
---

# ब्राउज़र एक्सटेंशन इंस्टॉल करें

AI Short (ChatGPT Shortcut) एक्सटेंशन 5000+ प्रॉम्प्ट को अपने साथ स्थानीय रूप से पैक करता है और **साइडबार, पॉपअप, अलग विंडो** तीन रूपों में ChatGPT, Gemini, Claude, DeepSeek जैसे चैट पेजों के साथ उपयोग होता है — अब aishort.top पर लौटकर कॉपी-पेस्ट करने की ज़रूरत नहीं। Chrome, Edge, Firefox समर्थित; `Alt + Shift + S` से जल्दी खोलें।

## इंस्टॉल करने के तरीके

### 1. ऐप स्टोर (सुझाया गया, एक-क्लिक इंस्टॉल)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (v4.4.0 से Chrome संस्करण के साथ समान, अंतर देखें [Firefox एक्सटेंशन सेटिंग्स](./firefox-extension-setting))

### 2. स्टोर नहीं खुल रहा? स्थानीय इंस्टॉल पैकेज

नीचे दिए चैनलों से डाउनलोड करें, फिर संबंधित ट्यूटोरियल के अनुसार इंस्टॉल करें:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **चीन में मिरर**: [Alist क्लाउड डिस्क](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension); [Lanzou Cloud (पासवर्ड: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 इंस्टॉल ट्यूटोरियल: [CRX फ़ाइल](./manual-chrome-extension) · [ZIP फ़ाइल](./manual-chrome-extension-zip)

## इंस्टॉल होने के बाद

`Alt + Shift + S` दबाकर खोलें, या टूलबार आइकन पर क्लिक करें। विस्तृत उपयोग के लिए [उपयोग ट्यूटोरियल](./usage) देखें।

## गोपनीयता नोट

- एक्सटेंशन में प्रॉम्प्ट लाइब्रेरी अंतर्निहित है; ब्राउज़ करने, खोजने और कॉपी करने के लिए खाते की ज़रूरत नहीं, और यह आपके द्वारा खोले जाने वाले पेजों में सामग्री नहीं डालता
- भाषा, थीम, प्रदर्शन मोड जैसी प्राथमिकताएँ ब्राउज़र के एक्सटेंशन स्थानीय स्टोरेज में रहती हैं
- केवल लॉगिन, समुदाय, संग्रह सिंक जैसी खाते वाली सुविधाएँ ही AiShort API से अनुरोध करती हैं; आपके द्वारा खोले जाने वाले पेजों की सामग्री नहीं पढ़ी या बदली जाती (प्रत्येक ऐप स्टोर की अनुमति सूचना के अनुसार)
- डेटा प्रोसेसिंग की विस्तृत जानकारी [गोपनीयता नीति](../privacy-policy) में

## Tampermonkey स्क्रिप्ट (यूज़रस्क्रिप्ट)

एक्सटेंशन के अलावा हमने [**ChatGPT Shortcut Anywhere Tampermonkey स्क्रिप्ट**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere) भी उपलब्ध कराई है।
Tampermonkey एक ब्राउज़र एक्सटेंशन है जो उपयोगकर्ताओं को वेबपेज की कार्यक्षमता बढ़ाने के लिए अपनी स्क्रिप्ट चलाने देता है।

इस स्क्रिप्ट से आप किसी भी वेबसाइट पर AiShort साइडबार खोल सकते हैं। ध्यान दें कि ChatGPT का आधिकारिक पेज स्क्रिप्ट इंजेक्शन को सीमित करता है, इसलिए उस पेज पर स्क्रिप्ट साइडबार के बजाय **पॉपअप** के रूप में चलेगी।

AiShort साइडबार सक्षम करने के बाद समर्थित वेबपेजों के निचले दाईं ओर एक हरा आइकन स्विच दिखेगा। उस पर क्लिक करके साइडबार खोल या बंद कर सकते हैं। अभी डिफ़ॉल्ट रूप से ChatGPT, Gemini, Claude, Doubao आदि समर्थित हैं।

![](/img/docs/extension-sidebar.webp)
