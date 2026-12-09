---
sidebar_label: ব্রাউজার এক্সটেনশন ইনস্টল করুন
title: AI Short এক্সটেনশন | ChatGPT/Gemini/Claude সাইডবার · Chrome/Edge/Firefox
description: ব্রাউজারের সাইডবার থেকে সরাসরি AiShort প্রম্পট ব্যবহার করুন, ChatGPT, Gemini, Claude-এর চ্যাট পেজের পাশে, ট্যাব না বদলে কপি-পেস্ট করুন। Chrome, Edge, Firefox-এ এক-ক্লিক ইনস্টল।
---

# ব্রাউজার এক্সটেনশন ইনস্টল করুন

AI Short (ChatGPT Shortcut) এক্সটেনশন ৫০০০+ প্রম্পট নিজের সাথে স্থানীয়ভাবে প্যাক করে এবং **সাইডবার, পপআপ, আলাদা উইন্ডো** তিনটি রূপে ChatGPT, Gemini, Claude, DeepSeek-এর মতো চ্যাট পেজের সাথে ব্যবহার হয় — আর aishort.top-এ ফিরে কপি-পেস্ট করার দরকার নেই। Chrome, Edge, Firefox সমর্থিত; `Alt + Shift + S` দিয়ে দ্রুত খোলুন।

## ইনস্টল করার পদ্ধতি

### 1. অ্যাপ স্টোর (প্রস্তাবিত, এক-ক্লিক ইনস্টল)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (v4.4.0 থেকে Chrome সংস্করণের সাথে সামঞ্জস্যপূর্ণ, পার্থক্য দেখুন [Firefox এক্সটেনশন সেটিংস](./firefox-extension-setting))

### 2. স্টোর খুলছে না? স্থানীয় ইনস্টল প্যাকেজ

নিচের চ্যানেল থেকে ডাউনলোড করুন, তারপর সংশ্লিষ্ট টিউটোরিয়াল অনুসারে ইনস্টল করুন:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **চীনের মিরর**: [Alist ক্লাউড ড্রাইভ](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension); [Lanzou Cloud (পাসওয়ার্ড: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 ইনস্টল টিউটোরিয়াল: [CRX ফাইল](./manual-chrome-extension) · [ZIP ফাইল](./manual-chrome-extension-zip)

## ইনস্টলের পরে

`Alt + Shift + S` চেপে খুলুন, বা টুলবার আইকনে ক্লিক করুন। বিস্তারিত ব্যবহারের জন্য দেখুন [ব্যবহারের টিউটোরিয়াল](./usage)।

## গোপনীয়তা নোট

- এক্সটেনশনে প্রম্পট লাইব্রেরি অন্তর্নির্মিত; ব্রাউজ, অনুসন্ধান ও কপির জন্য অ্যাকাউন্টের প্রয়োজন নেই, এবং এটি আপনার খোলা ওয়েবসাইটে কোনো বিষয়বস্তু ঢোকায় না
- ভাষা, থিম, প্রদর্শন মোডের মতো পছন্দ ব্রাউজারের এক্সটেনশন স্থানীয় স্টোরেজে থাকে
- কেবল লগইন, কমিউনিটি, সংগ্রহ সিঙ্কের মতো অ্যাকাউন্টভিত্তিক বৈশিষ্ট্যই AiShort API-তে অনুরোধ করে; আপনি যে পেজ খোলেন তার বিষয়বস্তু পড়া বা বদলানো হয় না (প্রতিটি অ্যাপ স্টোরের অনুমতি বিবরণ অনুসারে)
- ডেটা প্রসেসিংয়ের বিস্তারিত বিবরণ [গোপনীয়তা নীতি](../privacy-policy)-তে

## Tampermonkey স্ক্রিপ্ট (ইউজারস্ক্রিপ্ট)

এক্সটেনশনের পাশাপাশি আমরা [**ChatGPT Shortcut Anywhere Tampermonkey স্ক্রিপ্ট**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere)ও দিয়েছি।
Tampermonkey একটি ব্রাউজার এক্সটেনশন, যা ব্যবহারকারীদের ওয়েবপেজের কার্যকারিতা বাড়াতে নিজের স্ক্রিপ্ট চালাতে দেয়।

এই স্ক্রিপ্ট দিয়ে আপনি যেকোনো ওয়েবসাইটে AiShort সাইডবার খুলতে পারবেন। লক্ষ্য করুন, ChatGPT-এর অফিসিয়াল পেজ স্ক্রিপ্ট ইনজেকশনে সীমাবদ্ধতা রাখে, তাই সেই পেজে স্ক্রিপ্ট সাইডবারের বদলে **পপআপ** হিসেবে চলবে।

AiShort সাইডবার চালু করলে সমর্থিত ওয়েবপেজের নিচে ডানদিকে একটি সবুজ আইকন সুইচ দেখবেন। সেখানে ক্লিক করে সাইডবার খুলতে বা বন্ধ করতে পারবেন। এখন ডিফল্টভাবে ChatGPT, Gemini, Claude, Doubao ইত্যাদি সমর্থিত।

![](/img/docs/extension-sidebar.webp)
