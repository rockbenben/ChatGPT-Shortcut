---
sidebar_label: Koleksiyonum
title: AI Short Koleksiyonum | Etiketlerle Sınıflandırma ve Sürükle-Bırak Sıralama
description: Beğendiğiniz AI promptlarını kaydedin ve özel etiketlerle düzenleyin. Sürükle-bırak sıralama ve arama ile kişisel bir prompt kütüphanesi oluşturun.
---

# Koleksiyonum

Giriş yaptıktan sonra **"Koleksiyonum"** görünümü beğendiğiniz promptları yer imleri gibi düzenlemenizi sağlar: sürükle-bırak sıralama, özel etiketler, etikete göre filtreleme — hepsi hızlı erişim için. Oluşturduğunuz promptlar da burada görünür.

:::tip[Çevrimiçi ve çevrimdışı sürümler]

Çevrimiçi sürümde favori verileri sunucuda saklanır (giriş gerekir); [çevrimdışı dağıtım sürümünde](../deploy/offline) ise tarayıcıda (localStorage, giriş gerekmez) saklanır ve özellikler büyük ölçüde aynıdır.

:::

## Görünüm Değiştirme

Sayfanın üstündeki görünüm değiştirme düğmeleri iki mod sunar:

- **Prompt kütüphanesi**: herkese açık seçilmiş promptlara göz atma
- **Koleksiyonum**: favorileriniz + özel promptlarınız

Tarayıcı seçiminizi hatırlar ve bir sonraki ziyarette otomatik olarak son görünüme döner. Görünümü `/?view=explore` veya `/?view=collection` bağlantısıyla da belirleyebilirsiniz.

!["Koleksiyonum" görünümü](/img/docs/my-collection-view.webp)

## Koleksiyon Özeti

Masaüstünde istatistikler ve seviye rozeti koleksiyonun üstünde görünür.

- Dört istatistik: **Toplam** / **Promptlarım** / **Favoriler** / **Özel Etiketler**
- Bir **seviye rozeti** (L0–L9, sayfada L00–L09 olarak gösterilir) — **herkese açık paylaştığınız prompt sayısına** göre yükselir; rozete tıklayarak [Hesabım](./account) sayfasında seviye ayrıntılarını görebilirsiniz

## Favorilere Ekleme

Prompt kartındaki veya prompt sayfasındaki kalp "Favoriler" düğmesine tıklayarak promptu koleksiyonunuza ekleyin.

Topluluk promptunu favorilere eklemek otomatik olarak bir beğeni oyu verir ve kaliteli içeriğin daha fazla görünürlük kazanmasına yardımcı olur.

## Filtreleme ve Arama

Koleksiyon görünümünün üstündeki araç çubuğu içeriği hızla bulmanızı sağlar:

- **Tümü / Promptlar / Favoriler** üçlü değiştirici türe göre filtreler
- Özel etiket çipine tıklamak o etikete göre filtreler (aynı anda yalnızca bir etiket etkindir; tekrar tıklamak seçimi kaldırır)
- Arama kutusu anahtar kelimeyle arar (masaüstünde `Ctrl + K` odaklanır, `Esc` çıkar)

Filtreler kapalıyken koleksiyonunuzda eşleşme bulunamazsa önce seçilmiş istemler, ardından topluluk istemleri aranır. Öneriler yüklenemezse **Tekrar dene** düğmesine dokunun. Arama metnini yeniden yazmanız gerekmez.

![Koleksiyonunuzda eşleşme yok. Öneriler yüklenemedi.](/img/docs/collection-retry/collection-retry-tr.png)

## Özel Etiketler

Favori promptlara etiket ekleyerek kolayca sınıflandırın.

### Etiket Ekleme

1. Araç çubuğundaki "**Etiketleri Yönet**"e tıklayın
2. Etiket adını girin, renk dairesine tıklayarak **11 hazır renkten** birini seçin
3. "Ekle"ye tıklayın — kaydedildikten sonra filtre çubuğunda bu etikete göre filtreleyebilirsiniz

### Etiketleri Yönetme

"Etiketleri Yönet" penceresinde şunları yapabilirsiniz:

- etiket adını değiştirme
- etiket rengini değiştirme (11 hazır renk)
- etiketi silme

Etiket adı boş olamaz; boş etiket olduğunda "Kaydet" düğmesi devre dışı kalır. Etiketi silmek yalnızca etiketin kendisini kaldırır; promptlar ve favoriler etkilenmez.

![Etiket yönetimi penceresi](/img/docs/my-collection-tag.png)

Etiket adları benzersiz olmalıdır. Sonuç yoksa arama sözcüklerini koruyarak filtreleri temizleyebilirsiniz.

Boş veya yinelenen etiket adına gitmek için Kaydet düğmesinin yanındaki uyarıya dokunun.

![Boş veya yinelenen etiket adına gitmek için Kaydet düğmesinin yanındaki uyarıya dokunun.](/img/docs/tag-validation.png)

### Promptlara Etiket Atama

Karttaki etiket simgesine (etiket yoksa gri görünür) tıklayın ve açılır listede bağlamak istediğiniz etiketleri işaretleyin:

- aynı anda birden çok etiket işaretlenebilir
- açılır liste kapatıldığında otomatik kaydedilir
- henüz özel etiket yoksa etiket simgesine tıklamak doğrudan "Etiketleri Yönet" penceresini açar

## Sürükle-Bırak Sıralama

"Koleksiyonum" görünümünde kartların sırasını sürükleyerek değiştirebilirsiniz:

1. Kartın solundaki sürükleme tutamacından tutun
2. İstediğiniz konuma taşıyıp bırakın
3. Yeni sıra otomatik kaydedilir (çevrimiçi sürümde sunucuda, çevrimdışı sürümde tarayıcıda)

Filtre etkinken sürükleme yalnızca görünen kartların göreli sırasını değiştirir. Kaydetme başarısız olursa konum sürüklemeden önceki hâline döner ve uyarı gösterilir. Klavye kullanıcıları kartı boşluk/Enter ile tutup yön tuşlarıyla taşıyabilir, tekrar boşluk/Enter ile bırakabilir.

![Sürükle-bırak sıralama](/img/docs/my-collection-drag.webp)

## Favorilerden Çıkarma ve Kullanılamayan Öğeler

Karttaki kalp simgesine tıklayarak promptu favorilerden çıkarın. Bir topluluk promptunun yazarı paylaşımı iptal ederse kartta bir bilgi çubuğu görünür:

- **Özel kopya kaydet**: prompt içeriğini kendi özel promptunuz olarak kopyalayıp bu öğeyi favorilerden çıkarır
- **Favorilerden Çıkar**: yalnızca bu favoriyi kaldırır

Yerel önbelleği olmayan kullanılamayan öğeler yalnızca kaldırılabilir, özele dönüştürülemez.

## İlgili Belgeler

- [Özel Promptlar](./user-prompts) — prompt oluşturma ve yönetimi
- [Arayüz Rehberi](./interface) — arama ve filtreleme
- [Hesap Yönetimi](./account) — giriş ve ayarlar
