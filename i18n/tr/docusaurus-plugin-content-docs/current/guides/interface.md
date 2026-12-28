---
sidebar_label: Arayüz Rehberi
title: AI Short Arayüzü | Etiket Filtreleme ve Akıllı Arama
description: AI Short arayüzünü öğrenin! Ana sayfa düzenini, etiket filtrelemeyi, anahtar kelime aramasını, kart detaylarını ve değişken doldurmayı keşfederek aradığınız promptu hızla bulun.
---

# Arayüz Rehberi

Ana sayfada üst bölümün altında sırasıyla **arama kutusu**, **kategori filtreleri** ve **istem kartları** yer alır.

![](/img/docs/interface-home.png)

## Üst bölüm

Üst bölümdeki işlemler oturum durumunuza göre değişir.

- **Giriş yapılmamış**: "Topluluk Promptları" + "Giriş Yap"
- **Giriş yapılmış**: görünüm değiştirici ("Keşfet" ⇄ "Koleksiyonum"), "Prompt Oluştur" ve ayarlar menüsü ("Hesabım", "Çıkış")

> 💡 Oturum açmadan seçili promptlara göz atabilir, arama yapabilir, promptları kopyalayabilir ve bağlantı paylaşabilirsiniz. Favorilere eklemek, istem oluşturmak ve eşitlemek için oturum açın.

Telefonda oturum açtığınızda görünüm seçici, yeni prompt düğmesi (+) ve ayarlar aynı satırda yer alır. Arama yaptığınızda klavye kapanır ve arama metni korunur.

Bir promptu paylaşmak için kartın başlığına tıklayın ve ayrıntılar sayfasında **Bağlantıyı paylaş** seçeneğini seçin.

## Anahtar Kelime Araması

Promptların başlığı, açıklaması, içeriği ve notlarında arama yapar.

- Masaüstünde **`Ctrl + K`** (`⌘ + K` macOS'te) arama kutusuna hızla gider, `Esc` çıkar
- Ana sayfa araması **seçilmiş promptları** kapsar; giriş yaptıktan sonra **favorilerinizi** ve **özel promptlarınızı** da arar
- Etiket seçiliyse arama bu etiketlerle sınırlanır
- Arama ve filtreleme sonuçları **kopyalama popülerliğine** göre sıralanır
- Ana sayfada sonuç çıkmazsa AiShort otomatik olarak [topluluk promptlarında](./community) bir kez daha arar ve topluluk sonuçlarında kaynağı belirtir

Görünümü değiştirdiğinizde arama çubuğu yerinde kalır. Arama yaptığınızda kategori listesi kapanır ve seçimleriniz korunur. Yalnızca arama metnini silmek için kutudaki × işaretine dokunun.

Arama metninin başındaki ve sonundaki boşluklar yok sayılır, sözcükler arasındaki boşluklar korunur. Yalnızca boşluk girip arama yaparsanız arama kutusu temizlenir.

![](/img/docs/interface-search.png)

> “Yüklenemedi” mesajı görünürse yeniden aramak için “Tekrar dene” düğmesine basın.

Telefonda sonuçlar filtrelerin altında görünür. Sayfa otomatik olarak kaymaz. Sonuçları göremiyorsanız aşağı kaydırın.

![Topluluk araması başarısız olduğunda yeniden deneme düğmesi](/img/docs/search-retry/search-retry-tr.png)

## Kategori Filtreleme

Promptları alanına ve işlevine göre filtreler. Varsayılan olarak en sık kullanılan 8 kategori gösterilir; geri kalanlar "**Diğer (17)**" altında toplanır — tıklayınca 25 etiketin tamamı görünür.

- "**Tümü**"ne tıklamak etiket filtresini temizler
- Bir etiket seçildiğinde solda "**Filtreleri temizle (n)**" görünür — tek tıkla etiketleri ve anahtar kelimeleri temizler
- **İki veya daha fazla etiket** seçildiğinde sağ üstte **Herhangi biri / Tümü** değiştirici belirir:
  - **Herhangi biri** (varsayılan): etiketlerden herhangi biriyle eşleşen promptlar gösterilir
  - **Tümü**: yalnızca seçilen tüm etiketlerle eşleşen promptlar gösterilir

Telefonda kategorileri yana kaydırın. Listeyi açıp kapatmak için oka dokunun.

![](/img/docs/interface-filter.png)

![Telefonda kategorileri yana kaydırın. Listeyi açıp kapatmak için oka dokunun.](/img/docs/interface-mobile.png)

## Prompt Kartları

Seçilmiş promptlar varsayılan olarak editoryal öneri sırasına göre, arama ve filtrelemeden sonra kopyalama popülerliğine göre sıralanır.

### Kart Bilgileri

Her kart başlığı, açıklamayı, etiketleri ve kaynak bağlantısını gösterir. Sağ üstteki alev simgesi ve sayı toplam kopyalama popülerliğidir; topluluk promptlarında ayrıca yazar ile beğeni/beğenmeme sayısı görünür.

### Detayları Görüntüleme

- **Önizlemeyi** açmak, değişkenleri doldurmak veya metni kopyalamak için kartın gövdesine tıklayın. Başlık odaktayken önce `Tab`, sonra `Enter` tuşuna basın.
- Kart başlığına tıklamak **prompt sayfasına** gider: içeriğin yanında benzer promptlar, sık sorulan sorular, paylaş düğmesi ve tartışma bölümü bulunur

![](/img/docs/prompt-card.webp)

### Promptu Kopyalama

Kartın altındaki veya prompt sayfasındaki **Kopyala** düğmesine tıklayın. Promptta `[yer tutucular]` varsa **Değişkenleri doldur** bölümüne değerleri girin ve **Hazır metni kopyala** düğmesine tıklayın.

### Favorilere Ekleme

Giriş yaptıktan sonra kartta kalp düğmesi görünür; tıklayarak promptu [Koleksiyonum](./my-collection)'a eklersiniz.

## Liste Yükleme

Seçilmiş prompt listesi **aşağı kaydırdıkça otomatik olarak yüklenir**; elle sayfa geçmeye gerek yoktur. Yükleme başarısız olursa listenin altında "Yüklenemedi" ve "Tekrar dene" düğmesi görünür.

## "Koleksiyonum" Görünümü

[Koleksiyonum](./my-collection) bölümünde üstteki arama çubuğunu kullanın, ardından türe veya özel etikete göre filtreleyin.

## İlgili Belgeler

- [Başlarken](./getting-started) — temel kullanım
- [Koleksiyonum](./my-collection) — favoriler, etiketler ve sıralama
- [Topluluk Promptları](./community) — keşfetme ve paylaşma
