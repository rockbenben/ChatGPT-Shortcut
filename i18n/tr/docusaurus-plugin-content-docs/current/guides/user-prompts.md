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
   - **Ad** (zorunlu): promptunuza bir ad verin
   - **Prompt İçeriği** (zorunlu): prompt metni; köşeli parantezler `[...]` değişken olarak tanınır
   - **Kullanım** (isteğe bağlı): promptun ne yaptığını kısaca açıklayın, en fazla 100 karakter
   - **Notlar** (isteğe bağlı): kaynak, diğer dil sürümleri veya ek açıklamalar, en fazla 2000 karakter
3. Değişkenleri ve tahmini token sayısını görmek için istemin altındaki karakter sayısına dokunun. Metin çok uzunsa otomatik olarak bir uyarı görünür.
4. **Toplulukta yayımla** varsayılan olarak açıktır. Herkes bu promptu görebilir ve favorilerine ekleyebilir.
5. Toplulukla paylaşmak için **Oluştur ve yayımla**, özel tutmak için **Özel olarak oluştur** seçeneğini kullanın.

![Prompt oluşturma penceresi](/img/docs/user-prompts-create.png)

Kaydetmeden kapatır veya geri dönerseniz düzenlemeye devam edebilir ya da değişiklikleri silebilirsiniz. Tarayıcı onay isteyebilir.

> 💡 **Doldurma örneği** — "Haftalık rapor yardımcısı" promptu:
> - **Ad**: Haftalık rapor yardımcısı
> - **Prompt İçeriği**: Sen profesyonel bir iş yazışması asistanısın. Aşağıdaki malzemelere dayanarak bu haftanın iş raporunu yaz; düzenli ve önemli noktaları öne çıkaran bir yapıda olsun: [bu hafta tamamlananlar]
> - **Kullanım**: yapılacaklar listesini düzenli bir haftalık rapora dönüştürmek
> - **Notlar**: her pazartesi sabahı bir kez kullanıyorum

## Promptu Düzenleme

"Koleksiyonum" görünümünde oluşturduğunuz promptun kartındaki düzenleme (kalem) düğmesine tıklayarak "Promptu düzenle" penceresini açın; burada şunları yapabilirsiniz:

- adı, içeriği, işlevi ve notları değiştirme
- Promptu gizlemek için “Toplulukta yayımla” seçeneğini kapatın.
- güncellemek için "Kaydet"e tıklama

Prompt toplulukta herkese açık paylaşılmışsa, değişiklikler topluluktaki sürümüne de yansır.

![Prompt düzenleme penceresi](/img/docs/user-prompts-edit.png)

Telefonda klavye açıkken formu kaydırabilirsiniz. Gönder düğmesi altta görünür kalır.

![Telefonda klavye açıkken formu kaydırabilirsiniz. Gönder düğmesi altta görünür kalır.](/img/docs/user-prompts-mobile.png)

Telefonda alan değiştirirken veya klavyeyi kapatırken formdaki konumunuz korunur. Ayrıntıları göstermek veya gizlemek için karakter sayısına dokunun.

Kaydetme sırasında içerik ve görünürlük değiştirilemez. Kayıt başarısız olursa metin ve ayarlar korunur. Düzenleyip tekrar deneyebilirsiniz.

![Prompt kaydediliyor](/img/docs/user-prompts-saving.png)

## Promptu Silme

"Koleksiyonum" görünümünde oluşturduğunuz promptun kartındaki silme (çöp kutusu) düğmesine tıklayın ve onaylayın. Silinen prompt geri alınamaz, dikkatli olun.

## Toplulukta Paylaşma

Oluşturma veya düzenleme sırasında görünürlük, alttaki paylaşma anahtarıyla yönetilir:

- **Açık (varsayılan)**: prompt [Topluluk Promptları](./community) sayfasında görünür; diğer kullanıcılar görebilir, oy verebilir ve favorilere ekleyebilir
- **Kapalı**: özel prompt, yalnızca size görünür; kart başlığının yanında kilit simgesi çıkar

Paylaşma durumu her zaman değiştirilebilir. Herkese açık promptlar beğenileri biriktirir ve [seviyenize](./account#seviyem) yansır.

## Prompttaki Değişkenler

Kullanıcının tamamlaması gereken kısmı köşeli parantez içine alın; örneğin `[konu]` veya `[hedef kitle]`:

- prompt sayfasında "Değişkenleri doldur" alanlarına dönüşür; doldurduktan sonra nihai metni doğrudan kopyalayabilirsiniz
- değişken adlarını mümkün olduğunca kısa ve açık tutun ki kullanıcılar anlayabilsin

## Dışa Aktarma ve Yedekleme

1. "Hesabım" → "Veri Yönetimi" bölümüne gidin
2. "**Dışa aktar**" düğmesine tıklayın
3. Sistem bir JSON dosyası oluşturur ve otomatik olarak indirir

Dışa aktarma şunları içerir:

- promptların adı, içeriği, işlevi, notları ve paylaşma durumu
- favorileriniz (seçilmiş + topluluk)
- favori sıralaması ve özel etiketler (yedek alanları olarak saklanır)

Veri kaybını önlemek için düzenli olarak yedek almanız önerilir.

## Promptları içe aktarma

JSON dosyasından prompt ve favori içe aktarma:

1. "Hesabım" → "Veri Yönetimi" bölümüne gidin
2. "İçe aktar" düğmesine tıklayıp bir dosya seçin veya JSON dosyasını doğrudan bu satıra sürükleyin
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
3. İçe aktarmadan önce paylaşım ayarlarını kontrol edin. Kimliği olmayan özel promptlar için `"share": false` değerini açıkça belirtin.

## İlgili Belgeler

- [Koleksiyonum](./my-collection) — favoriler ve etiket yönetimi
- [Topluluk Promptları](./community) — paylaşma ve oylama
- [Hesap Yönetimi](./account) — giriş, seviyeler ve veri yönetimi
