---
sidebar_label: Arayüz Rehberi
title: AI Short Arayüzü | Etiket Filtreleme ve Akıllı Arama
description: AI Short arayüzünü öğrenin! Ana sayfa düzenini, etiket filtrelemeyi, anahtar kelime aramasını, kart detaylarını ve değişken doldurmayı keşfederek aradığınız promptu hızla bulun.
---

# Arayüz Rehberi

AI Short ana sayfası yukarıdan aşağıya dört bölümden oluşur: **marka bölümü**, **kategori filtreleme çubuğu**, **arama kutusu** ve **prompt kart listesi**. Giriş yaptıktan sonra görünüm değiştirici, prompt oluşturma ve hesap menüsü de eklenir. Bu bölüm, aradığınız içeriği hızla bulmak için bunları nasıl kullanacağınızı anlatır.

![](/img/docs/interface-home.png)

## Marka Bölümü

Sayfanın üstünde marka adı, slogan ve desteklenen modeller (ChatGPT, DeepSeek, Claude, Gemini ve diğerleri) yer alır; altında giriş düğmeleri bulunur:

- **Giriş yapılmamış**: "Topluluk Promptları" + "Giriş Yap"
- **Giriş yapılmış**: görünüm değiştirici ("Keşfet" ⇄ "Koleksiyonum"), "Prompt Oluştur" ve sağdaki ayarlar menüsü ("Hesabım", "Çıkış")

> 💡 AiShort'ta giriş yapmadan tüm seçilmiş promptlara göz atabilir, arayabilir ve kopyalayabilirsiniz. Giriş yalnızca favoriler, oluşturma, senkronizasyon ve paylaşım için gereklidir.

## Kategori Filtreleme

Promptları alanına ve işlevine göre filtreler. Varsayılan olarak en sık kullanılan 8 kategori gösterilir; geri kalanlar "**Diğer (17)**" altında toplanır — tıklayınca 25 etiketin tamamı görünür.

- "**Tümü**"ne tıklamak etiket filtresini temizler
- Bir etiket seçildiğinde solda "**Filtreleri temizle (n)**" görünür — tek tıkla etiketleri ve anahtar kelimeleri temizler
- **İki veya daha fazla etiket** seçildiğinde sağ üstte **OR / AND** değiştirici belirir:
  - **OR** (varsayılan): etiketlerden herhangi biriyle eşleşen promptlar gösterilir
  - **AND**: yalnızca seçilen tüm etiketlerle eşleşen promptlar gösterilir

Mobilde etiket satırı yatay kaydırılabilir; "Diğer" açıldığında kalan etiketler alt satırlara sarılır.

![](/img/docs/interface-filter.png)

## Anahtar Kelime Araması

Promptların başlığı, açıklaması, içeriği ve notlarında arama yapar.

- Masaüstünde **`Ctrl + K`** (`⌘ + K` macOS'te) arama kutusuna hızla gider, `Esc` çıkar
- Ana sayfa araması **seçilmiş promptları** kapsar; giriş yaptıktan sonra **favorilerinizi** ve **özel promptlarınızı** da arar
- Etiket seçiliyse arama bu etiketlerle sınırlanır
- Arama ve filtreleme sonuçları **kopyalama popülerliğine** göre sıralanır
- Ana sayfada sonuç çıkmazsa AiShort otomatik olarak [topluluk promptlarında](./community) bir kez daha arar ve topluluk sonuçlarında kaynağı belirtir

![](/img/docs/interface-search.png)

> Arama hatası (ağ veya hizmet sorunu) ile "eşleşen sonuç yok" farklı durumlardır: hata durumunda "Veriler alınamadı" ve "Tekrar dene" düğmesi gösterilir; hata, boş sonuç gibi gösterilmez.

## Prompt Kartları

Seçilmiş promptlar varsayılan olarak editoryal öneri sırasına göre, arama ve filtrelemeden sonra kopyalama popülerliğine göre sıralanır.

### Kart Bilgileri

Her kart başlığı, açıklamayı, etiketleri ve kaynak bağlantısını gösterir. Sağ üstteki alev simgesi ve sayı toplam kopyalama popülerliğidir; topluluk promptlarında ayrıca yazar ile beğeni/beğenmeme sayısı görünür.

### Detayları Görüntüleme

- Kartın herhangi bir yerine tıklamak **detay penceresini** açar: tam içerik, çeviri ve notlar; doğrudan değişkenleri doldurup kopyalayabilirsiniz
- Kart başlığına tıklamak **prompt sayfasına** gider: içeriğin yanında benzer promptlar, sık sorulan sorular, paylaş düğmesi ve tartışma bölümü bulunur

![](/img/docs/prompt-card.webp)

### Promptu Kopyalama

Kartın altındaki veya prompt sayfasındaki "**Kopyala**" düğmesine tıklayın. `[yer tutucu]` içeren promptlarda önce "Değişkenleri doldur" ile eksikleri tamamlayıp "Doldurulmuşu kopyala"yı kullanabilirsiniz.

### Favorilere Ekleme

Giriş yaptıktan sonra kartta kalp düğmesi görünür; tıklayarak promptu [Koleksiyonum](./my-collection)'a eklersiniz.

## Liste Yükleme

Seçilmiş prompt listesi **aşağı kaydırdıkça otomatik olarak yüklenir**; elle sayfa geçmeye gerek yoktur. Yükleme başarısız olursa listenin altında "Veriler alınamadı" ve "Tekrar dene" düğmesi görünür.

Sayfanın sağ alt köşesindeki yüzen paylaş düğmesi AiShort'u arkadaşlarınızla paylaşmanızı sağlar — sistem paylaşımı, bağlantı kopyalama ve X, Telegram, LinkedIn, WhatsApp, Facebook, Reddit ve Weibo desteklenir.

## "Koleksiyonum" Görünümü

Girişten sonra "**Koleksiyonum**" görünümüne geçin — düzeni prompt kütüphanesinden farklıdır: üstte istatistikleriniz ve seviye rozetiniz, altında tür filtresi, özel etiketler ve arama kutusu bulunur. Ayrıntılar için [Koleksiyonum](./my-collection) sayfasına bakın.

## İlgili Belgeler

- [Başlarken](./getting-started) — temel kullanım
- [Koleksiyonum](./my-collection) — favoriler, etiketler ve sıralama
- [Topluluk Promptları](./community) — keşfetme ve paylaşma
