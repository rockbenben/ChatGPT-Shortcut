---
sidebar_label: Çevrimdışı Sürüm (Kurumsal İntranet)
title: AI Short Çevrimdışı Dağıtım | Dış Sunucu Gerektirmeyen Kurumsal İntranet
description: AI Short çevrimdışı sürümü, dış ağa erişemeyen şirketler ve ekipler için tasarlanmıştır. Arka uç sunucusu ve hesap kaydı gerekmez; veriler tarayıcıda saklanır ve dağıtımdan sonra hemen çalışır.
---

# Çevrimdışı Dağıtım Sürümü

> **Hedef kitle**: dağıtımdan sorumlu BT yöneticileri veya teknik liderler. Sıradan kullanıcılar için yöneticinin dağıttığı intranet adresine erişmek yeterlidir; bu belgeyi okumaları gerekmez.

**Kullanım senaryoları**: kurumsal intranet, kamu ağı, gizli ortamlar, kampüs ağı gibi **dış ağa erişilemeyen veya erişimin uygun olmadığı** ortamlar.

Arka uç yok, kayıt yok — tüm veriler tarayıcıda saklanır. Dağıtımdan sonra intranet ekibi tarayıcıyı açıp kullanmaya başlayabilir.

## Ekip Kullanım Şekli

Çevrimdışı sürüm tamamen statik bir sitedir. İntranet sunucusuna dağıtıldıktan sonra üyeler tarayıcıdan intranet adresine erişir:

1. **Yönetici** çevrimdışı sürümü intranet sunucusuna dağıtır (örneğin `http://192.168.1.100:3000`)
2. **Ekip üyeleri** bu adresi tarayıcıda açar; promptlara göz atabilir, arayabilir ve kopyalayabilir
3. **Herkesin favorileri ve özel promptları kendi tarayıcısında** saklanır, birbirini etkilemez
4. Hesap kaydı gerekmez, yazılım kurmak gerekmez; açın ve kullanın

![Çevrimdışı sürüm veri mimarisi: intranetteki bir sunucu herkese açık salt okunur prompt kütüphanesini barındırır; her kullanıcının favorileri, promptları, sıralaması ve etiketleri kendi tarayıcısındaki localStorage'da bağımsız olarak saklanır, hesap gerekmez](/img/docs/offline-architecture.svg)

:::tip[İpucu]

Prompt kütüphanesi (seçilmiş promptlar) derleme sırasında paketlenen statik verilerdir; tüm kullanıcılar aynı içeriği görür. Her kullanıcının favorileri, özel promptları, sıralaması ve etiketleri kendi tarayıcısının localStorage'ında bağımsız olarak saklanır.

:::

## Çevrimiçi Sürümden Farkları

| Özellik                                                       | Çevrimiçi sürüm       | Çevrimdışı sürüm                                  |
| ------------------------------------------------------------- | --------------------- | ------------------------------------------------- |
| Promptlara göz atma/arama/filtreleme                          | ✅                    | ✅                                                |
| Prompt kopyalama / değişken doldurma                          | ✅                    | ✅                                                |
| Favori yönetimi                                               | Sunucuda saklanır     | Tarayıcıda yerel olarak saklanır                  |
| Özel promptlar                                                | Sunucuda saklanır     | Tarayıcıda yerel olarak saklanır                  |
| Koleksiyonum (sürükle-bırak sıralama, 11 renkli etiket)       | ✅                    | ✅                                                |
| "Hesabım" sayfası (yerel ad/seviye/veri yönetimi)             | ✅                    | ✅ (şifresiz, girişsiz)                           |
| Seviye sistemi (L00–L09)                                      | ✅                    | ✅                                                |
| Çok dilli destek (18 dil)                                     | ✅                    | ✅                                                |
| Veri içe/dışa aktarma                                         | ✅                    | ✅ (formatlar uyumlu)                             |
| Prompt detay sayfası                                          | ✅                    | ✅ (statik veri, yorum yok)                       |
| Kullanıcı kaydı/girişi                                        | ✅                    | ❌ (hesap gerekmez)                               |
| Topluluk prompt listesi/oylama                                | ✅                    | ❌ (liste sayfası yalnızca çevrimiçi olduğunu belirtir) |
| Yorumlar, tartışmalar, AI yanıtları                           | ✅                    | ❌                                                |

## Veri Depolama

Her kullanıcının verileri **kendi tarayıcısının** localStorage'ında saklanır ve sunucuyla ilgisi yoktur:

| Veri                | Depolama anahtarı     | Açıklama                                     |
| ------------------- | --------------------- | -------------------------------------------- |
| Favori listesi      | `local_favorites`       | favori promptların ID dizisi                 |
| Özel promptlar      | `local_user_prompts`    | kullanıcının oluşturduğu prompt verileri     |
| Sıralama            | `local_myspace_order`   | koleksiyonumdaki kart sırası                 |
| Özel etiketler      | `local_custom_tags`     | etiket tanımları ve atama ilişkileri         |
| Yerel ad            | `local_display_name`    | hesap sayfasında gösterilen kullanıcı adı    |

:::caution[Dikkat]

- Tarayıcı yerel depolamasının kapasitesi yaklaşık 5 MB'tır; günlük kullanım için yeterlidir.
- Tarayıcı verilerini temizlemek kişisel verileri kaybettirir — düzenli olarak "Hesabım → Veri Yönetimi → Verileri Dışa Aktar" ile yedek almanızı öneririz.
- Bilgisayar veya tarayıcı değiştirdiğinizde verileri yeniden içe aktarmanız gerekir.
- **Çevrimdışı sürümde "Önbelleği Temizle" bu tarayıcıdaki tüm verileri kalıcı olarak siler** (favoriler, promptlar, etiketler, sıralama, ad); geri alınamaz. Çevrimiçi sürümdeki "Önbelleği Temizle" yalnızca yeniden senkronize eder, anlamı farklıdır. İşlemden önce yedek alın.

:::

## Dağıtım

Çevrimdışı sürüm `offline` dalına dayanır. Yönetici bir kez dağıttıktan sonra ekip üyelerinin herhangi bir işlem yapması gerekmez.

### Docker ile Dağıtım (önerilen)

En basit dağıtım yöntemi; tek komutla intranet sunucusunda çalıştırın:

```bash
# hazır çevrimdışı sürüm imajı
docker run -d -p 3000:3000 --name aishort-offline ghcr.io/rockbenben/chatgpt-shortcut:offline

# veya Docker Hub
docker run -d -p 3000:3000 --name aishort-offline rockben/chatgpt-shortcut:offline
```

Dağıtımdan sonra ekip üyeleri `http://<sunucu IP>:3000` adresini açabilir.

`docker-compose` ile:

```yml
services:
  aishort-offline:
    container_name: aishort-offline
    image: ghcr.io/rockbenben/chatgpt-shortcut:offline
    ports:
      - "3000:3000"
    restart: unless-stopped
```

### Kaynak Koddan Derleme

Prompt içeriğini özelleştirmek veya yapılandırmayı değiştirmek isterseniz:

```bash
# çevrimdışı sürüm dalını klonla
git clone -b offline https://github.com/rockbenben/ChatGPT-Shortcut.git
cd ChatGPT-Shortcut

# bağımlılıkları yükle
yarn

# yerel geliştirme
yarn start

# tek dil sürümünü derle (Çince)
yarn build --locale zh-Hans

# tüm dilleri derle
yarn build
```

Derleme çıktısı `build/` klasöründedir; herhangi bir statik dosya sunucusuna (Nginx, Apache, Caddy vb.) dağıtılabilir. Çevrimdışı dalda topluluk çekme adımı yoktur, derleme için dış ağ gerekmez.

### Nginx Yapılandırma Örneği

```nginx
server {
    listen 3000;
    server_name _;
    root /path/to/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Platformlara Dağıtım

Vercel, Cloudflare Pages gibi platformlarda dağıtırken `offline` dalını seçmeniz yeterlidir; diğer adımlar çevrimiçi sürümle aynıdır — ayrıntılar için [Proje Dağıtımı](../deploy).

## "Hesabım" Sayfası

Çevrimdışı sürümde hesap sistemi yoktur, ancak yerel verileri ve yedekleri yönetmek için "Hesabım" sayfası korunmuştur:

- **Yerel bilgiler**: ad gösterilir (düzenleme simgesine tıklanarak değiştirilebilir); şifre, giriş ve çıkış yoktur, e-posta alanı boştur
- **Seviye kartı**: seviye, yerel olarak **herkese açık paylaşılan** prompt sayısına göre hesaplanır; kurallar çevrimiçi sürümle aynıdır
- **Veri yönetimi**: yerel verileri dışa aktarma, içe aktarma ve temizleme

## Veri İçe ve Dışa Aktarma

### Dışa Aktarma

"Hesabım → Veri Yönetimi → Verileri Dışa Aktar" bölümüne giderek kişisel favorileri ve özel promptları JSON dosyası olarak dışa aktarın. Dosya promptları, favorileri, sıralamayı, özel etiketleri ve etiket aidiyetini içerir.

### İçe Aktarma

Aşağıdaki biçimlerdeki JSON dosyaları içe aktarılabilir:

- **Bu cihazdan alınan yedek**: promptlar ID'ye göre yerinde geri yüklenir (değiştirilmiş içerik de geri getirilebilir); favoriler, sıralama, etiket tanımları ve etiket aidiyeti eksiksiz geri yüklenir
- **Diğer kaynaklardan dosyalar** (çevrimiçi sürüm dışa aktarımı, eski çevrimdışı sürüm dışa aktarımı, başkalarının paylaştığı dosyalar dahil):
  - kullanıcı promptları → başlığa göre yinelenenler ayıklanarak birleştirilir; aynı adlı öğeler mevcut içeriğin üzerine yazmaz
  - seçilmiş favoriler (card) → yerel favorilerle birleştirilir
  - topluluk favorileri (community) → otomatik olarak yerel özel promptlara dönüştürülür ve özel kalır
  - MySpace sıralaması → yerelde geri yüklenir
  - özel etiketler → eklenerek birleştirilir (mevcutların üzerine yazılmaz)

### Çevrimiçi Sürümden Geçiş

1. Çevrimiçi sürümde (aishort.top) "Hesabım" sayfasından verileri dışa aktarın
2. Çevrimdışı sürümde "Hesabım → Veri Yönetimi" bölümünden bu JSON dosyasını içe aktarın
3. Topluluk favorileri otomatik olarak yerel promptlara dönüşür, seçilmiş favoriler normal şekilde senkronize edilir

## Sık Sorulan Sorular

### Dağıtımdan sonra ekip nasıl kullanır?

Yönetici intranet sunucusuna dağıttıktan sonra erişim adresini (örneğin `http://192.168.1.100:3000`) ekip üyelerine bildirir. Herkes tarayıcısında açar; kurulum ve kayıt gerekmez.

### Herkesin verileri birbirini etkiler mi?

Hayır. Herkesin favorileri ve özel promptları kendi tarayıcısının localStorage'ında tamamen bağımsız saklanır. Sunucuda yalnızca ortak prompt kütüphanesi (salt okunur) bulunur.

### Veriler kaybolur mu?

Aşağıdaki işlemler kişisel veri kaybına yol açar:

- tarayıcı verilerini/önbelleğini temizlemek
- gizli/incognito modda gezinmek
- bilgisayarı veya tarayıcıyı değiştirmek
- "Hesabım → Veri Yönetimi" bölümünde "Tüm Önbelleği Temizle"ye tıklamak (çevrimdışı sürümde tüm yerel verileri doğrudan siler)

Önemli verileri düzenli olarak "Hesabım → Veri Yönetimi → Verileri Dışa Aktar" ile JSON dosyası olarak yedeklemenizi öneririz.

### Ekipte özel promptlar paylaşılabilir mi?

Evet. Bir kişi JSON dosyasını dışa aktardıktan sonra diğer üyeler "Hesabım → Veri Yönetimi → Verileri İçe Aktar" ile içe aktarır; başlığa göre yinelenenler otomatik ayıklanır; başkalarının dosyalarını içe aktarmak sizin aynı adlı öğelerinizin üzerine yazmaz.

### Prompt kütüphanesi nasıl güncellenir?

Prompt kütüphanesi derleme sırasında paketlenen statik verilerdir. Güncelleme yöntemi:

1. Yönetici en güncel `offline` dalı kodunu çeker
2. Yeniden derleyip dağıtır (veya en güncel Docker imajını çeker)
3. Ekip üyeleri tarayıcıyı yenileyerek yeni içeriği görür (kişisel veriler etkilenmez)

### Çevrimdışı sürümün veri formatı çevrimiçi sürümle uyumlu mu?

Uyumlu. Dışa aktarılan JSON iki sürüm arasında karşılıklı içe aktarılabilir. Prompt ID'leri farklıdır (çevrimiçi sürüm sunucu ID'sini, çevrimdışı sürüm zaman damgası ID'sini kullanır); bu yüzden içe aktarmada başlığa göre yinelenenler ayıklanır ve çakışma olmaz; çevrimdışı sürümün kendi yedeği ID'ye göre olduğu gibi geri yüklenir.
