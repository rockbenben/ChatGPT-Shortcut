---
sidebar_label: Yapılandırma ve Özelleştirme
title: AI Short Yapılandırma ve Özelleştirme | Başlık, Promptlar, Özel Arka Uç
description: AI Short'u özelleştirin — site başlığını ve açıklamasını değiştirin, ana sayfaya prompt ekleyin, kendi arka ucunuzu bağlayın; derleme çıktıları ve API modül yapısı da açıklanır.
---

# Yapılandırma ve Özelleştirme

AI Short açık kaynaktır; site adını, açıklamasını, promptları ve arka ucu serbestçe değiştirebilirsiniz.

## Site Başlığı ve Açıklaması

`docusaurus.config.js` dosyasını düzenleyin:

- `title` / `tagline`: tüm sitenin başlığı ve alt başlığı
- `url` / `baseUrl`: dağıtım adresi
- `i18n`: diller ve varsayılan dil

Ana sayfanın SEO başlığı, açıklaması ve sloganı `src/data/constants.tsx` dosyasındadır (`TITLE`, `DESCRIPTION`, `SLOGAN`, `SITE_NAME` vb.).

## Belgeler ve Giriş

`docs/` klasöründeki ilgili dosyaları düzenleyin; diğer dillerin çevirileri `i18n/<locale>/docusaurus-plugin-content-docs/current/` altındadır. Kenar çubuğu yapısı `sidebars.js` dosyasındadır.

## Ana Sayfa Promptları

Kaynak veri `src/data/prompt.json` dosyasındadır — her nesnesi tüm dillerin sürümlerini `zh` / `en` / `ja` gibi dil kodları altında tutan bir dizidir. Yeni prompt ekleme biçimi:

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

- `tags` değerleri `src/data/tags.tsx` dosyasında listelenir; yeni etiket eklemek için 18 dildeki çevirilerini de eklemeniz gerekir (`i18n/<locale>/code.json`)
- `website` kaynak bağlantısıdır; yoksa `null` yazın
- `weight` sıralama ağırlığıdır; ana sayfanın varsayılan sırası `src/data/constants.tsx` içindeki `ALL_IDS` tarafından da etkilenir

Düzenledikten sonra `python CodeUpdateHandler.py` çalıştırın; betik şunları yapar:

1. verileri dillere göre bölüp `src/data/prompt_<locale>.json` üretir
2. her prompt ve her dil için `src/data/cards/<id>_<locale>.json` üretir (benzer promptlar, meta başlık/açıklama, SSS ve yayın tarihi dahil)
3. `src/data/default/` altında varsayılan favori ve diğer kart kümelerini üretir
4. OpenCC ile basitleştirilmiş/geleneksel Çince dönüşümü yapar
5. her dil için ana sayfa sarmalayıcı dosyalarını `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` üretir (varsayılan dil için doğrudan `src/pages/index.tsx` kullanılır)

![Veri hattı: ana veri prompt.json, python CodeUpdateHandler.py ile dillere bölünür; her dil için prompt dosyaları ve her id için kart JSON'ları üretilir, OpenCC basitleştirilmiş/geleneksel Çince dönüşümünü yapar](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` promptların SEO başlık/açıklama düzenleme kaynağıdır, `src/data/meta_faqs.json` detay sayfası SSS düzenleme kaynağıdır; `CodeUpdateHandler.py` ikisini de dile göre ilgili kartlara gömer.

> **Not**: mevcut promptlarla veya topluluk içeriğinin ID'leriyle çakışmamak için `id` değerini 500 ve üzeri yapmanız önerilir. `CodeUpdateHandler.py` kart verilerini üretir, prompt detay sayfası kabuklarını ise `scripts/genPromptPages.mjs` üretir — ikisi de pre kancalarında `scripts/generate.mjs` aracılığıyla otomatik çalışır, sayfa dosyalarını elle oluşturmanız gerekmez. Özel promptların varsayılan olarak seçilmiş meta açıklaması ve yorum verisi yoktur.

## Derleme Sırasında Üretilen Dosyalar

Aşağıdaki dosyalar betikler tarafından üretilir, **elle düzenlemeyin** (çoğu `.gitignore` içindedir):

| Üretilen dosya | Üreten betik |
| --- | --- |
| `src/css/antd.dark.css` (antd açık ve koyu temaları) | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` ve dil kabukları | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json` (topluluk ilk ekran anlık görüntüsü) | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/` (topluluk tam verisi, yalnızca dağıtım dalında) | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` aynı kaynaklı parçalar | `plugin-community-shards.js` (`postBuild`) |

`scripts/generate.mjs` tek düzenleme girişidir: `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` yalnızca `node scripts/generate.mjs [--prod]` çalıştırır. Betik mevcut dalda olmayan üreticileri atlar; böylece aynı kod `speed` / `main` / `offline` dallarında çalışır. Geliştirme sırasında topluluk anlık görüntüsü varsayılan olarak boş bir taslak yazılır (ağa çıkılmaz); gerçek veriler yalnızca `--prod` ile çekilir.

## Özel Arka Uç

Proje varsayılan olarak ortak bir arka uca bağlanır (giriş, favoriler, topluluk, yorumlar, cihazlar arası senkronizasyon bu arka uca bağlıdır) ve `src/api` tam arayüz sözleşmesini referans olarak sunar. Arka uç hizmetinin kendisi açık kaynak değildir; **arka uçlu tam kendi sunucunda dağıtım** için [Dağıtım biçimi seçimi](../deploy#dağıtım-biçimi-seçimi) bölümüne bakın.

API modül yapısı:

```
src/api/
├── index.ts        # birleşik dışa aktarma girişi
├── config.ts       # API URL yapılandırması
├── client.ts       # Axios istemcisi (kimlik doğrulama engelleyicileriyle)
├── token.ts        # token okuma/yazma (axios'u ana pakete sokmamak için axios'tan bağımsız)
├── auth.ts         # kimlik doğrulama API'si (giriş/kayıt/OAuth/şifresiz)
├── user.ts         # kullanıcı bilgileri
├── prompts.ts      # prompt CRUD + arama + oylama
├── favorites.ts    # favorilerin artımlı güncellenmesi
├── myspace.ts      # kişisel alan verileri (ana veri kaynağı)
├── comments.ts     # yorum sistemi
├── homepage.ts     # ana sayfa kart verileri (tamamı statik JSON'dan okunur, arka uç kullanılmaz)
└── sessionCache.ts # çıkışta temizlenecek yerel izler (üç çıkış yolunda ortak)
```

Önbellekleme mekanizması: API verileri `lscache` ve ETag birlikte kullanılarak önbelleğe alınır — sunucu 304 Not Modified döndürdüğünde yerel önbellek doğrudan kullanılır ve veri aktarımı azalır. Ana sayfa prompt verileri dile göre statik JSON olarak paketlenir, arka uçtan geçmez.

## Tema ve Stiller

- Ant Design tema tokenları `src/theme/antdTokens.mjs` dosyasındadır ve `src/theme/Root.tsx` (çalışma zamanı `ConfigProvider`) ile `scripts/genAntdCss.mjs` (derleme sırasında statik çıkarım) tarafından ortak kullanılır
- Site düzeyindeki CSS değişkenleri ve açık/koyu iki palet `src/css/custom.css` dosyasındadır
- Tokenları veya bileşen kullanımını değiştirdikten sonra `node scripts/genAntdCss.mjs --force` ile stilleri zorla yeniden üretin, ardından `yarn start` ile önizleyin
