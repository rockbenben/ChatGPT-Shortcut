---
sidebar_label: Proje Dağıtımı
title: AI Short Dağıtım Kılavuzu | Vercel/Docker ile Tek Tıkla Kurulum
description: AiShort projesini hızla dağıtın! Vercel, Cloudflare ve Docker desteklenir; özel yapılandırma ve otomatik güncelleme kılavuzu da yer alır.
---

# Proje Dağıtımı

> **Hedef kitle**: AiShort'u kendi sunucusunda dağıtmak veya özelleştirmek isteyen geliştiriciler. Sıradan kullanıcılar için [aishort.top](https://www.aishort.top) adresini kullanmak yeterlidir; bu sayfayı okumaları gerekmez.

## Dağıtım Biçimi Seçimi

Önce ihtiyacınıza uygun dağıtım biçimini seçin:

| Biçim                                        | Arka uç                        | Açıklama                                                                                                                                   |
| -------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **Standart dağıtım** (varsayılan)            | Ortak resmî arka uç            | Fork'tan sonra site adını, açıklamasını ve promptları özelleştirebilirsiniz (bkz. [Yapılandırma ve Özelleştirme](./deploy/configuration)); giriş, favoriler, topluluk ve senkronizasyon kutudan çıktığı gibi çalışır |
| **Çevrimdışı dağıtım sürümü**                | Arka uç yok, veriler tarayıcıda | Kurumsal intranet, kamu ağı gibi dış ağa erişilemeyen ortamlar; hesap gerekmez                                                             |
| **Arka uçlu tam kendi sunucunda dağıtım**    | Kendi arka ucunuz              | Bağımsız hesap sistemi, veriler üzerinde tam kontrol ve özel topluluk gerektirir                                                           |

İlk iki biçim bu belgeye göre uygulanır. Üçüncüsünde arka uç hizmeti açık kaynak değildir; [geliştiriciye e-posta gönderin](mailto:qingwhat@gmail.com), kullanım senaryonuzu ve ölçeğinizi kısaca açıklayın; dağıtım planı ve destek alın.

## Dağıtım Belgeleri

Süreç birkaç sayfaya ayrıldı; ihtiyacınıza göre bakın:

- **[Standart dağıtım](./deploy/standard)** — ortak resmî arka uç; yerel derleme, Vercel, Cloudflare Pages ve Docker olmak üzere dört yöntem.
- **[Çevrimdışı dağıtım sürümü](./deploy/offline)** — kurumsal intranet, kamu ağı gibi dış ağa erişilemeyen ortamlar için arka uç ve hesap gerektirmeyen çözüm.
- **[Yapılandırma ve özelleştirme](./deploy/configuration)** — site başlığını, açıklamasını, promptları değiştirme ve özel arka uç bağlama.
- **[Güncellemeleri eşitlemeyi açma](./deploy/sync-updates)** — fork'un üst kaynağı otomatik izlemesini sağlayarak özelliklerde geri kalmayı önleme.
