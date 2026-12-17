---
sidebar_label: Standart Dağıtım
title: AI Short Standart Dağıtım | Yerel Derleme, Vercel, Cloudflare, Docker
description: AiShort standart dağıtım kılavuzu — ortak resmî arka ucu kullanır; yerel derleme, Vercel ile tek tıkla dağıtım, Cloudflare Pages ve Docker desteklenir, kurulumdan sonra hemen çalışır.
---

# Standart Dağıtım

Ortak resmî arka ucu kullanır ve kurulumdan sonra hemen çalışır. Önce projeyi fork'layın, ardından bir dağıtım yöntemi seçin.

**Gereksinimler**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) veya üzeri; macOS, Windows (WSL dahil) ve Linux desteklenir. Derleme sırasında ağa erişim de gerekir (topluluk promptlarının anlık görüntüsünü almak için; alınamazsa yerel anlık görüntü kullanılır ve derleme başarısı etkilenmez).

![Standart dağıtım topolojisi: projeyi fork'ladıktan sonra yerel derleme, Vercel, Cloudflare Pages veya Docker ile dağıtın; tüm yöntemler ortak resmî arka ucu kullanır (giriş, favoriler, topluluk, yorumlar, cihazlar arası senkronizasyon)](/img/docs/standard-deploy-topology.svg)

## Yerel Derleme

```shell
# bağımlılıkları yükle
yarn

# yerel geliştirme
yarn start

# derleme: 18 dilin tamamı bloklar hâlinde derlenir (tek seferde bellek yetmez), çıktı build klasöründe; tek dil için aşağıdaki --locale bölümüne bakın
yarn build
```

> **Yalnızca belirli dilleri derleme**: `yarn build --locale <locale>` kullanın (örneğin `zh-Hans`, `en`, `ja`… tam yerel listesi için `scripts/i18nLocales.mjs`).
>
> ⚠ **Varsayılan olmayan tek** bir yerel belirtirseniz o dil sitenin kökü olur (çıktı doğrudan `build/` içine düşer, URL'de `/en/` öneki olmaz). Birden çok dili tek seferde üretmek için tüm yerelleri **tek komutta** listeleyin, varsayılan dil en önde olsun: `yarn build --locale zh-Hans --locale en` (→ `build/` Çince kök + `build/en/`). 18 dilin tamamı için doğrudan `yarn build` kullanın (otomatik bloklama + birleştirilmiş sitemap).

Derleme bittikten sonra `build/` herhangi bir statik sunucuya dağıtılabilir; yerelde `yarn serve` ile önizleyebilirsiniz.

> Derleme öncesi pre kancası `scripts/generate.mjs` dosyasını otomatik çalıştırır: statik antd stilleri, 5000'den fazla promptun detay sayfası kabukları, topluluk anlık görüntüsü vb. üretilir. İlk derlemenin yavaş olması normaldir.

## Vercel Dağıtımı

Aşağıdaki düğmeye tıklayarak Vercel'e tek tıkla dağıtın:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **Not**: Vercel'in ücretsiz planı bellek yetersizliğinden hata verebilir. Tek dil dağıtımına geçin — projede **Settings → Build & Deployment → Build Command** bölümünü açın, **Override**'a tıklayın ve tek dil komutunu girin (Çince için `yarn build --locale zh-Hans`, Portekizce için `yarn build --locale pt`, diğerleri benzer şekilde).
>
> İleride üst kaynaktaki güncellemeleri tek tıkla izlemek istiyorsanız yeni depo yerine Fork kullanın; ayrıntılar için [Güncellemeleri eşitlemeyi açma](./sync-updates).

## Cloudflare Pages Dağıtımı

Önce 👉 [projeyi fork'layın](https://github.com/rockbenben/ChatGPT-Shortcut/fork), sonra şu adımları izleyin:

1. [Pages oluşturma sayfasını](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) açın ve **Connect to Git**'i seçin. Create a Worker sayfasına düşerseniz Pages girişi alttaki **Get started** bağlantısıdır
2. Az önce fork'ladığınız depoyu bağlayın
3. Derlemeyi yapılandırın:
   - **Build command**: `yarn build --locale zh-Hans` (dağıtılacak dile göre değiştirin, Portekizce için `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. **Dağıt**'a tıklayın ve Cloudflare Pages derlemesinin bitmesini bekleyin

> **`YARN_VERSION` atlanamaz**: Cloudflare'in v3 derleme sistemi varsayılan olarak Yarn 4.9.1 kullanır ve v2'deki gibi `yarn.lock` üzerinden sürüm çıkarmaz. Bu depo Yarn Classic'in v1 lockfile formatındadır; sürüm sabitlenmezse Yarn 4 devralır. Node ayarlamaya gerek yok — v3 varsayılanı 22.16.0'dır ve gereken 22.12'nin üzerindedir.

Bundan sonra her yeni kod gönderimi derleme ve dağıtımı otomatik tetikler.

## Docker Dağıtımı

Tek komutla dağıtım:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

Veya `docker-compose` ile:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

İmaj GitHub'da sürüm yayımlandığında derlenip gönderilir; amd64 ve arm64 desteklenir; `latest` kararlı sürümlerle güncellenir. Depo kökünde doğrudan da derleyebilirsiniz:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## İlgili Belgeler

- [Yapılandırma ve Özelleştirme](./configuration) — site başlığı, promptlar ve arka uç
- [Çevrimdışı dağıtım sürümü](./offline) — dış ağa erişilemeyen ortamlar için çözüm
- [Güncellemeleri eşitlemeyi açma](./sync-updates) — fork'un üst kaynağı izlemesi
