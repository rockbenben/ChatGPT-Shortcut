---
sidebar_label: Hesap Yönetimi
title: AI Short Hesap Yönetimi | Google ve Şifresiz Giriş
description: Google ile tek tıkla giriş yapın veya e-posta bağlantısıyla şifresiz girişi kullanın. Hesap sayfasındaki seviye ilerlemesini, veri yönetimini ve güvenlik ayarlarını öğrenin.
---

# Hesap Yönetimi

AiShort giriş yapmadan da çalışır — ancak **giriş yaptıktan sonra** beğendiğiniz promptları kaydedebilir, kendi promptlarınızı oluşturabilir, toplulukta paylaşabilir ve verilerinizi cihazlar arasında senkronize edebilirsiniz. Aşağıda giriş, kayıt, hesap sayfası ve veri yönetimi anlatılır.

## Giriş Yöntemleri

Ana sayfanın üst kısmındaki "**Giriş Yap**"a tıklayarak giriş penceresini açın: iki yöntem ve ek olarak tek tıkla Google girişi sunulur.

### Şifre ile Giriş

**Kullanıcı adı veya kayıtlı e-posta** ve şifreyle giriş yapın. Şifrenizi unuttuysanız giriş alanının altındaki "Şifremi unuttum?"a tıklayın.

Giriş yöntemini değiştirdiğinizde girdiğiniz kullanıcı adı veya e-posta adresi korunur. Şifreyi sıfırlamak için kayıtlı ve geçerli bir e-posta adresi gerekir.

### Şifresiz Giriş

1. **E-posta linki** seçeneğine geçin ve kayıtlı e-posta adresinizi veya kullanıcı adınızı girin.
2. "**Giriş Bağlantısı Al**"a tıklayın — giriş bağlantısı e-postanıza gönderilir
3. E-postadaki bağlantıyı açarak giriş yapın

Şifre ezberlemeye gerek yok; sık giriş yapmayanlar için uygundur. Bağlantının geçerlilik süresi vardır, aldıktan sonra mümkün olan en kısa sürede tıklayın.

### Google ile Giriş

Giriş penceresinin altındaki Google düğmesine tıklayın ve açılan pencerede yetkilendirmeyi tamamlayın. İlk girişte hesap otomatik olarak oluşturulur.

![](/img/docs/account-login.png)

## Hesap Oluşturma

1. Giriş penceresinde "**Hemen Kaydol**"a tıklayarak kayıt sekmesine geçin
2. Kullanıcı adınızı, e-posta adresinizi ve şifrenizi girin. Hizmet Şartları’nı ve Gizlilik Politikası’nı kabul etmek için kutuyu işaretleyin.
3. "Kayıt Ol"a tıklayın — başarılı kayıttan sonra otomatik olarak giriş yapılır

![](/img/docs/account-register.png)

## "Hesabım" Sayfası

Girişten sonra üstteki ayarlar menüsünden "**Hesabım**"a gidin (doğrudan `/user` adresini de açabilirsiniz). Sayfa üç bölümden oluşur:

- **Hesap kartı**: avatar (kullanıcı adının ilk harfi), kullanıcı adı, e-posta ve hesap türü (Google hesabı / e-posta hesabı)
- **Seviye kartı**: mevcut seviye, yükselme ilerlemesi ve sonraki seviye ipucu
- **Veri istatistikleri**: promptlarım, herkese açık, favoriler, özel etiketler ve "Koleksiyonum"a hızlı geçiş

Altında "Veri Yönetimi" ve "Güvenlik Ayarları" kartları yer alır.

!["Hesabım" sayfası](/img/docs/account-profile.png)

### Kullanıcı Adını Değiştirme

Kullanıcı adının yanındaki düzenleme simgesine tıklayın, yeni adı girip Enter'a veya kaydet düğmesine basın; Esc iptal eder.

### Seviyem

Seviye, **herkese açık paylaştığınız prompt sayısına** göre otomatik hesaplanır; toplam 10 seviye vardır (L0–L9, sayfada L00–L09 olarak gösterilir):

| Seviye | Ad               | Gereken herkese açık paylaşım |
| ------ | ---------------- | ----------------------------- |
| L0     | Acemi Kâşif      | 0                             |
| L1     | Bronz            | 1                             |
| L2     | Gümüş            | 3                             |
| L3     | Altın            | 8                             |
| L4     | Platin           | 18                            |
| L5     | Elmas            | 35                            |
| L6     | Safir            | 60                            |
| L7     | Yakut            | 100                           |
| L8     | Zümrüt           | 160                           |
| L9     | Yıldız Tozu      | 260                           |

Seviye kartı mevcut seviyeyi ve "sonraki seviye için N tane daha paylaşın" biçimindeki ilerlemeyi gösterir. Seviye kartına tıklayarak "Tüm seviyeleri gör" penceresini açabilir, 10 seviyenin adını, açılma koşullarını ve güncel ilerlemenizi önizleyebilirsiniz.

### Veri Yönetimi

- **Promptları Dışa Aktar** — promptları, favorileri, sıralamayı ve özel etiketleri JSON dosyası olarak dışa aktarır (düğmenin üstünde dosyaya kaç prompt ve favori gireceği görünür)
- **Promptları İçe Aktar** — düğmeye tıklayıp JSON dosyası seçin veya dosyayı doğrudan bu satıra sürükleyin; sistem verileri otomatik birleştirir (kurallar için bkz. [Özel Promptlar → Promptları içe aktarma](./user-prompts#promptları-içe-aktarma))
- **Önbelleği Temizle** — tarayıcıdaki yerel önbelleği temizler ve verileri sunucudan yeniden senkronize eder. Favoriler ve özel promptlar kaybolmaz; veriler senkronize olmadığında veya görüntülemede sorun çıktığında kullanın

### Güvenlik Ayarları

- **Şifre → Düzenle** — şifre değiştirme penceresi açılır; e-posta hesapları önce mevcut şifreyi girmelidir, Google hesapları doğrudan yeni şifre belirler
- **Şifremi unuttum?** — kayıtlı e-postayı girin, "Sıfırlama E-postası Gönder"e tıklayın ve e-postadaki bağlantıyı izleyin
- **Çıkış** — bu cihazdaki oturumu kapatır ve yerel oturum önbelleğini temizler

## Giriş Yapmadan Hesap Sayfasını Açma

`/user` adresine doğrudan giriş yapmadan gidildiğinde sayfa "Hesabınızı görmek için giriş yapın" mesajını, giriş düğmesini ve ana sayfaya dönüş bağlantısını gösterir. Yükleme başarısız olursa "Tekrar dene" görünür; hata boş sayfa gibi gösterilmez.

## İlgili Belgeler

- [Başlarken](./getting-started) — temel kullanım
- [Koleksiyonum](./my-collection) — favori yönetimi
- [Özel Promptlar](./user-prompts) — oluşturma ve yönetim
