---
sidebar_label: স্ট্যান্ডার্ড স্থাপনা
title: AI Short স্ট্যান্ডার্ড স্থাপনা | স্থানীয় বিল্ড, Vercel, Cloudflare, Docker
description: AI Short স্ট্যান্ডার্ড স্থাপনা টিউটোরিয়াল — অফিসিয়াল শেয়ার্ড ব্যাকএন্ড পুনরায় ব্যবহার, স্থানীয় বিল্ড, Vercel এক-ক্লিক স্থাপনা, Cloudflare Pages ও Docker-এ সরাসরি প্রস্তুত।
---

# স্ট্যান্ডার্ড স্থাপনা

অফিসিয়াল শেয়ার্ড ব্যাকএন্ড পুনরায় ব্যবহার করুন, সরাসরি প্রস্তুত। আগে এই প্রজেক্টটি Fork করুন, তারপর স্থাপনার একটি পদ্ধতি বেছে নিন।

**পরিবেশের প্রয়োজনীয়তা**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) বা নতুন সংস্করণ; macOS, Windows (WSL সহ) ও Linux সমর্থিত। বিল্ডের সময় নেটওয়ার্কে পৌঁছানোও প্রয়োজন (কমিউনিটি প্রম্পট স্ন্যাপশট আনতে; না পেলে স্থানীয় স্ন্যাপশট ব্যবহার হয় এবং বিল্ড সফলই থাকে)।

![স্ট্যান্ডার্ড স্থাপনার টোপোলজি: প্রজেক্ট Fork করার পরে স্থানীয় বিল্ড, Vercel, Cloudflare Pages বা Docker-এর যেকোনো একটি পদ্ধতি বেছে নিন; অফিসিয়াল শেয়ার্ড ব্যাকএন্ড (লগইন, সংগ্রহ, কমিউনিটি, মন্তব্য, ক্রস-ডিভাইস সিঙ্ক) সরাসরি ব্যবহৃত হয়](/img/docs/standard-deploy-topology.svg)

## স্থানীয় বিল্ড

```shell
# নির্ভরতা ইনস্টল করুন
yarn

# স্থানীয় ডেভেলপমেন্ট
yarn start

# বিল্ড: সব ১৮ ভাষা ধাপে ধাপে বিল্ড করে (একসাথে করলে OOM হতে পারে), আউটপুট build ফোল্ডারে; কেবল একটি ভাষার জন্য নিচে দেখুন --locale
yarn build
```

> **কেবল কিছু ভাষা বিল্ড করা**: `yarn build --locale <locale>` ব্যবহার করুন (যেমন `zh-Hans`, `en`, `ja`…… সম্পূর্ণ locale তালিকা `scripts/i18nLocales.mjs`-এ)।
>
> ⚠ কেবল **একটি অ-ডিফল্ট** locale দিলে সেই ভাষাই সাইটের মূল হয়ে যায় (আউটপুট সরাসরি `build/`-এ, URL-এ `/en/` উপসর্গ নেই)। একসাথে কয়েকটি ভাষা তৈরি করতে সব locale **একই** কমান্ডে দিন, ডিফল্ট ভাষা আগে: `yarn build --locale zh-Hans --locale en` (→ `build/` চীনা মূল + `build/en/`)। সব ১৮ ভাষার জন্য সরাসরি `yarn build` (স্বয়ংক্রিয়ভাবে ধাপে ধাপে + sitemap একীভূত)।

বিল্ড শেষে `build/` যেকোনো স্ট্যাটিক সার্ভারে স্থাপনযোগ্য আউটপুট; স্থানীয়ভাবে `yarn serve` দিয়ে প্রিভিউ করা যায়।

> বিল্ডের আগে pre হুক স্বয়ংক্রিয়ভাবে `scripts/generate.mjs` চালায়: antd স্ট্যাটিক স্টাইল, 5000+ প্রম্পটের বিস্তারিত পেজ শেল, কমিউনিটি স্ন্যাপশট ইত্যাদি তৈরি করে। প্রথম বিল্ড ধীর হওয়া স্বাভাবিক।

## Vercel স্থাপনা

নিচের বোতামে এক ক্লিকে Vercel-এ স্থাপন করুন:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **লক্ষ্য করুন**: Vercel-এর ফ্রি সংস্করণে মেমরি কম পড়লে ত্রুটি আসতে পারে। এক ভাষায় স্থাপন করুন — প্রজেক্টের **Settings → Build & Deployment → Build Command**-এ গিয়ে **Override**-এ ক্লিক করে এক-ভাষার কমান্ড দিন (চীনা `yarn build --locale zh-Hans`, পর্তুগিজ `yarn build --locale pt`, অন্যগুলো একইভাবে)।
>
> ভবিষ্যতে এক ক্লিকে আপস্ট্রিম হালনাগাদের সাথে চলতে চাইলে নতুন রিপোজিটরি না বানিয়ে Fork করুন, বিস্তারিত দেখুন [সিঙ্ক হালনাগাদ চালু করুন](./sync-updates)।

## Cloudflare Pages স্থাপনা

আগে 👉 [এই প্রজেক্টটি Fork করুন](https://github.com/rockbenben/ChatGPT-Shortcut/fork), তারপর এই ধাপগুলোতে স্থাপন করুন:

1. [Pages তৈরি পেজ](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) খুলে **Connect to Git** বেছে নিন। Create a Worker পেজে চলে গেলে Pages-এর প্রবেশপথ নিচে **Get started**-এ
2. এইমাত্র Fork করা রিপোজিটরি সংযুক্ত করুন
3. বিল্ড কনফিগার করুন:
   - **Build command**: `yarn build --locale zh-Hans` (স্থাপনের ভাষা অনুসারে locale বদলান, পর্তুগিজের জন্য `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. **স্থাপন করুন**-এ ক্লিক করে Cloudflare Pages-এর বিল্ড শেষ হওয়া পর্যন্ত অপেক্ষা করুন

> **`YARN_VERSION` বাদ দেওয়া যাবে না**: Cloudflare-এর v3 বিল্ড সিস্টেম ডিফল্টভাবে Yarn 4.9.1 ব্যবহার করে এবং v2-এর মতো `yarn.lock` থেকে সংস্করণ অনুমান করে না। এই রিপোজিটরি Yarn Classic v1-এর lockfile, সংস্করণ বেঁধে না দিলে Yarn 4 সেটি নিয়ে নেয়। Node সেট করার দরকার নেই — v3-এ ডিফল্ট 22.16.0, যা এই প্রজেক্টের 22.12+ চাহিদা পূরণ করে।

এর পরে প্রতিবার নতুন কোড push করলে বিল্ড ও স্থাপনা স্বয়ংক্রিয়ভাবে চলবে।

## Docker স্থাপনা

এক কমান্ডে স্থাপন করুন:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

অথবা `docker-compose` ব্যবহার করুন:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

ইমেজ GitHub-এ রিলিজের সময় বিল্ড করে push করা হয়, amd64 ও arm64 দুটোই সমর্থিত; `latest` স্থিতিশীল সংস্করণের সাথে হালনাগাদ হয়। এই রিপোজিটরির মূলে সরাসরি বিল্ডও করা যায়:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## সম্পর্কিত ডকুমেন্টেশন

- [কনফিগারেশন ও কাস্টমাইজেশন](./configuration) - সাইটের শিরোনাম, প্রম্পট ও ব্যাকএন্ড পরিবর্তন
- [অফলাইন স্থাপনা সংস্করণ](./offline) - বাইরের নেটওয়ার্কহীন পরিবেশের অফলাইন সমাধান
- [সিঙ্ক হালনাগাদ চালু করুন](./sync-updates) - আপনার Fork-কে আপস্ট্রিমের সাথে চালান
