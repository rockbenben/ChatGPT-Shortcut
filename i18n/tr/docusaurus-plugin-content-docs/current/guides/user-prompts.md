---
sidebar_label: Özel Promptlar
title: AI Short Özel Promptlar | Oluşturma, Düzenleme ve Paylaşma
description: Kendi AI promptlarınızı oluşturun ve hesabınıza kaydederek istediğiniz zaman kullanın. Toplulukta paylaşın veya özel tutun, verilerinizi tek tıkla dışa aktarın.
---

# Özel Promptlar

Giriş yaptıktan sonra kendi promptlarınızı oluşturabilir, hesabınıza kaydedebilir ve istediğiniz zaman kullanabilirsiniz. Özel promptlar "Koleksiyonum" görünümünde görünür.

## Prompt Oluşturma

1. Giriş yaptıktan sonra sayfanın üstündeki "**Prompt Oluştur**" düğmesine tıklayın
2. Açılan "Prompt Oluştur" penceresinde formu doldurun:
   - **Prompt Adı** (zorunlu): promptunuza bir ad verin
   - **Prompt İçeriği** (zorunlu): prompt metni; köşeli parantezler `[...]` değişken olarak tanınır
   - **İşlev/Kullanım** (isteğe bağlı): promptun ne yaptığını kısaca açıklayın, en fazla 100 karakter
   - **Notlar** (isteğe bağlı): kaynak, diğer dil sürümleri veya ek açıklamalar, en fazla 2000 karakter
3. İçerik alanının altında **değişken etiketleri**, karakter sayısı ve token tahmini anlık gösterilir; metin çok uzunsa kısaltma veya bölme uyarısı çıkar
4. Alttaki paylaşma anahtarı varsayılan olarak açıktır — kapatırsanız prompt yalnızca size görünür
5. Göndermek için "Prompt Oluştur"a tıklayın

![Prompt oluşturma penceresi](/img/docs/user-prompts-create.png)

> 💡 **Doldurma örneği** — "Haftalık rapor yardımcısı" promptu:
> - **Prompt Adı**: Haftalık rapor yardımcısı
> - **Prompt İçeriği**: Sen profesyonel bir iş yazışması asistanısın. Aşağıdaki malzemelere dayanarak bu haftanın iş raporunu yaz; düzenli ve önemli noktaları öne çıkaran bir yapıda olsun: [bu hafta tamamlananlar]
> - **İşlev/Kullanım**: yapılacaklar listesini düzenli bir haftalık rapora dönüştürmek
> - **Notlar**: her pazartesi sabahı bir kez kullanıyorum

## Promptu Düzenleme

"Koleksiyonum" görünümünde oluşturduğunuz promptun kartındaki düzenleme (kalem) düğmesine tıklayarak "Promptu düzenle" penceresini açın; burada şunları yapabilirsiniz:

- adı, içeriği, işlevi ve notları değiştirme
- paylaşma durumunu değiştirme (herkese açık/özel)
- güncellemek için "Kaydet"e tıklama

Prompt toplulukta herkese açık paylaşılmışsa, değişiklikler topluluktaki sürümüne de yansır.

![Prompt düzenleme penceresi](/img/docs/user-prompts-edit.png)

## Promptu Silme

"Koleksiyonum" görünümünde oluşturduğunuz promptun kartındaki silme (çöp kutusu) düğmesine tıklayın ve onaylayın. Silinen prompt geri alınamaz, dikkatli olun.

## Toplulukta Paylaşma

Oluşturma veya düzenleme sırasında görünürlük, alttaki paylaşma anahtarıyla yönetilir:

- **Açık (varsayılan)**: prompt [Topluluk Promptları](./community) sayfasında görünür; diğer kullanıcılar görebilir, oy verebilir ve favorilere ekleyebilir
- **Kapalı**: özel prompt, yalnızca size görünür; kart başlığının yanında kilit simgesi çıkar

Paylaşma durumu her zaman değiştirilebilir. Herkese açık promptlar beğenileri biriktirir ve [seviyenize](./account#seviyem) yansır.

## Prompttaki Değişkenler

Kullanıcının tamamlaması gereken kısmı köşeli parantez içine alın; örneğin `[konu]` veya `[hedef kitle]`:

- oluşturma ve düzenlemede giriş alanının altında "değişken etiketleri" olarak listelenir
- prompt sayfasında "Değişkenleri doldur" alanlarına dönüşür; doldurduktan sonra nihai metni doğrudan kopyalayabilirsiniz
- değişken adlarını mümkün olduğunca kısa ve açık tutun ki kullanıcılar anlayabilsin

## Dışa Aktarma ve Yedekleme

1. "Hesabım" → "Veri Yönetimi" bölümüne gidin
2. "**Verileri Dışa Aktar**" düğmesine tıklayın
3. Sistem bir JSON dosyası oluşturur ve otomatik olarak indirir

Dışa aktarma şunları içerir:

- promptların adı, içeriği, işlevi, notları ve paylaşma durumu
- favorileriniz (seçilmiş + topluluk)
- favori sıralaması ve özel etiketler (yedek alanları olarak saklanır)

Veri kaybını önlemek için düzenli olarak yedek almanız önerilir.

## Promptları içe aktarma

JSON dosyasından prompt ve favori içe aktarma:

1. "Hesabım" → "Veri Yönetimi" bölümüne gidin
2. "Verileri İçe Aktar" düğmesine tıklayıp bir dosya seçin veya JSON dosyasını doğrudan bu satıra sürükleyin
3. Sistem verileri otomatik birleştirir:
   - **Mevcut bir promptla aynı ID**: içerik değişmişse güncellenir, birebir aynıysa atlanır
   - **ID yok**: yeni prompt olarak içe aktarılır (dosyadaki paylaşma durumuna göre, varsayılan herkese açık)
   - **ID başkasına ait**: yeni prompt olarak içe aktarılır ve zorunlu olarak özel yapılır
   - Favoriler: yalnızca eklenir, mevcut favorilerin üzerine yazılmaz
4. İçe aktarma bitince veriler otomatik yenilenir

> Çevrimiçi sürümde içe aktarma yalnızca promptları ve favorileri geri yükler; dosyadaki sıralama ve özel etiket alanları yalnızca yedek amaçlıdır, mevcut sıralamanızı ve etiket sisteminizi geçersiz kılmaz.

### Ekip İş Birliği

Ekip içinde prompt paylaşımı için önerilen akış:

1. **Seçme ve paylaşma**: dışa aktardıktan sonra gereksiz favorileri elle silin veya yalnızca paylaşılacak promptları bırakıp dosyayı ekip üyelerine gönderin
2. **İçe aktarma**: üyeler dosyayı "Hesabım → Veri Yönetimi" bölümünden içe aktarır; başka ID'lere ait promptlar otomatik olarak özel yapılır, her üyenin verisi birbirine karışmaz
3. **Gizlilik**: içe aktarma hiçbir içeriği herkese açık yapmaz; herkese açık hâle getirmek isteyen üye paylaşma anahtarını kendisi açar

## İlgili Belgeler

- [Koleksiyonum](./my-collection) — favoriler ve etiket yönetimi
- [Topluluk Promptları](./community) — paylaşma ve oylama
- [Hesap Yönetimi](./account) — giriş, seviyeler ve veri yönetimi
