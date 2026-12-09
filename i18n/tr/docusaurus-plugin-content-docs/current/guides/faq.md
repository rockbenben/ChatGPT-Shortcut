---
sidebar_label: SSS
title: AI Short Hakkında Sık Sorulan Sorular | Kullanım, Optimizasyon, Ticari Kullanım ve Gizlilik
description: AiShort ücretsiz mi? Farklı modellerde çalışır mı? Ticari kullanılabilir mi? Bu kılavuz kullanım, optimizasyon, seviyeler, lisans ve veri gizliliği hakkında 14 sık sorulan soruyu yanıtlar.
---

# Sık Sorulan Sorular

## AiShort bir AI prompt üreticisi mi?

Hayır. AiShort, senaryoya göre **elle seçilmiş ve düzenlenmiş** prompt şablonlarından oluşan bir kütüphanedir; bir dil modeliyle otomatik prompt üreten bir araç değildir. Her prompt seçilir ve etiketlerle sınıflandırılır; tek tıkla kopyalayıp ChatGPT / Claude / Gemini / DeepSeek veya herhangi bir AI sohbet aracına yapıştırmak yeterlidir. "İhtiyaçtan otomatik prompt üreten" araçlar arıyorsanız bunlar PromptPerfect, ChatGPT prompt generator gibi farklı bir ürün sınıfıdır.

## AiShort ücretli mi? API Key gerekiyor mu?

Tamamen ücretsiz, **API Key gerekmez, kayıt gerekmez**. Promptlara göz atmak, aramak ve kopyalamak için hesap gerekmez.

Kayıttan sonra ek özellikler açılır: sürükle-bırak sıralamalı favoriler, özel etiketler, kişisel prompt oluşturma ve yönetme, toplulukta paylaşma ve oylama, yorumlar, JSON veri dışa aktarma, seviye sistemi — hepsi yine ücretsizdir. Kaynak kodu tamamen açıktır: [GitHub](https://github.com/rockbenben/ChatGPT-Shortcut).

Not: AiShort yalnızca promptları sunar; **AI modelinin kendisini kullanmanın ücretli olup olmadığı kullandığınız AI hizmetine bağlıdır** (örneğin ChatGPT'nin ücretsiz/ücretli sürümü, API faturalandırması vb.).

## Kaç prompt var? Hangi senaryoları kapsıyor?

AiShort toplamda **5000'den fazla prompt** içerir ve iki kütüphaneye ayrılır:

- **Seçilmiş kütüphane** — elle seçilmiş, **25 senaryo etiketine** göre sınıflandırılmış, 18 dile tam çevrilmiştir. Etiketler: yazma desteği, IT/programlama, makale/rapor, SEO/pazarlama, kurumsal işlevler, akademi/öğretmenlik, eğitim/öğrenci, dil/çeviri, psikoloji/sosyal, düşünme antrenmanı, verimlilik araçları, terminal/yorumlayıcı, tartışma/sunum, eleştiri/değerlendirme, eğlenceli bilim, yaşam bilgisi, sağlık, finans danışmanlığı, müzik ve sanat, felsefe/din, metin/kelime, eğlenceli oyunlar, profesyonel danışmanlık ve daha fazlası.
- **[Topluluk kütüphanesi](./community)** — büyük çoğunluğu oluşturur, kullanıcılar sürekli katkıda bulunur, popülerlik veya en yeniye göre sıralanır, arama ve filtreleme desteklenir; senaryoları seçilmiş kütüphaneden daha ayrıntılı ve geniştir.

Seçilmiş kütüphanede uygun bir şey bulamazsanız topluluk kütüphanesinde bir kez daha arayın.

## Hangi AI modelleri destekleniyor? Aynı prompt farklı modellerde geçerli mi?

AiShort promptları evrenseldir, **prompt girilebilen her AI ortamında kullanılabilir** — yalnızca sohbet sayfaları değil, Cursor gibi kodlama araçları, API çağrıları, AI ajanları vb. İşte yaygın sohbet modelleri:

- Uluslararası: ChatGPT, Gemini, Claude, Grok
- Çin: DeepSeek, Tongyi Qianwen, Ernie Bot, Doubao, Kimi, ChatGLM, iFLYTEK Spark, Tencent Yuanbao
- API platformları: OpenRouter, SiliconFlow, Groq

Daha geniş model listesi için [Başlarken → Popüler AI Modelleri](./getting-started#popüler-ai-modelleri) bölümüne bakın.

**Modeller arası uyumluluk**: metin promptları çoğunlukla modele bağlı değildir — yazma, çeviri, programlama ve soru yanıtlama gibi genel görevlerde aynı prompt büyük dil modellerinin çoğunda geçerli sonuç verir; AiShort'taki her prompt varsayılan olarak belirli bir modele bağlı değildir. Tek istisna görsel üretim promptlarıdır (Midjourney / Stable Diffusion / DALL·E); bunlar ilgili hizmetin sözdizimine göre uyarlanmalıdır.

## Promptlar neden İngilizce?

Dil modelleri İngilizceyi daha doğru anlar ve daha tutarlı çıktı verir. Çince promptlar da çalışır, ancak aynı Çince promptu birkaç kez çalıştırdığınızda sonuçlardaki fark daha büyük olur. Önemli işlerde İngilizce kullanmanız önerilir.

> 💡 Çince yanıt mı istiyorsunuz? Promptun sonuna `respond in Chinese` ifadesini ekleyin.

## Promptu her seferinde girmem gerekiyor mu?

**API çağrıları**: promptu `system prompt` olarak ayarlayın; sonraki konuşmalarda otomatik geçerli olur.

**Web sürümü**: konuşmayı değiştirmezseniz ChatGPT mevcut promptu hatırlar. Yanıtlar sapmaya başladıysa model onu "unutmuştur"; promptu yeniden yapıştırmanız yeterlidir.

**Küçük ipucu**: sık kullandığınız konuşmaları tarayıcı yer imlerine kaydedin veya sık kullandığınız promptları [Koleksiyonum](./my-collection)'a ekleyin, bir dahaki sefere doğrudan açın.

## Doğru promptu nasıl seçerim?

İstediğiniz çıktıdan geriye doğru arayın: makale için [`write`](/?tags=write) veya [`article`](/?tags=article) etiketini; kod için [`code`](/?tags=code) veya [`interpreter`](/?tags=interpreter); çeviri için [`language`](/?tags=language); rol yapma için [`games`](/?tags=games) etiketini kullanın. Etiketlere alışkın değilseniz anahtar kelimeyle arayın veya "Diğer"e tıklayarak tüm etiketleri görün. Her kartta popülerlik (kopyalama sayısı) gösterilir — çok kopyalanan promptların kalitesi genellikle daha tutarlıdır.

## Arama neden ilgili promptları bulamıyor?

Ana sayfadaki arama **seçilmiş kütüphaneyi** kapsar; giriş yaptıktan sonra favorileriniz ve özel promptlarınız da aranır. Ana sayfada sonuç çıkmazsa AiShort otomatik olarak [topluluk promptlarında](./community) bir kez daha arar ve sonuçlarda kaynağı belirtir; doğrudan topluluk sayfasında da arayabilirsiniz — orada **giriş gerekmez**.

İki yerde de bulunamazsa daha kısa bir anahtar kelime deneyin veya etiket filtrelerini kaldırın — seçili etiketler arama alanını daraltır.

## AI yanlış bilgi üretirse ne yapmalıyım?

AI bazen "halüsinasyon" üretir: makul görünen ama gerçekte yanlış bilgiler. Baş etme yöntemleri:

1. **Önemli bilgileri doğrulayın**: özellikle veriler, kaynaklar ve kod
2. **Birkaç turda iyileştirin**: AI'dan yanıtı yeniden kontrol edip geliştirmesini isteyin
3. **Çapraz doğrulama**: önemli sonuçları farklı promptlar veya modellerle doğrulayın

Doğru prompt halüsinasyonu azaltır.

## Prompt istenen sonucu vermezse ne yapmalıyım?

Promptu hemen değiştirmeyin; önce şu yönleri deneyin:

1. **Önce değişkenleri somutlaştırın** — prompttaki `[yer tutucular]`ı prompt sayfasındaki "Değişkenleri doldur" ile tamamlayın; üslup, uzunluk, alan ve hedef kitle ayrıntılarını ekleyip nihai metni kopyalayın
2. **AI'dan iyileştirmesini isteyin**: memnun kalmadığınız yanıta "daha X yap" veya "Y üslubuyla yeniden yaz" deyin; genellikle bir-iki tur yeterlidir, ayrıca AI'dan kendi yanıtını puanlayıp geliştirmesini isteyebilirsiniz
3. **Modeli değiştirip karşılaştırın**: aynı promptu başka bir modelde (Claude / ChatGPT / Gemini / DeepSeek vb.) deneyin; modellerin güçlü yönleri farklıdır, sonuç belirgin biçimde değişebilir
4. **Topluluğa bakın**: [Topluluk Promptları](./community) içinde daha uygun bir sürüm olabilir — iyi promptlarınızı orada paylaşmanız da memnuniyetle karşılanır
5. **Geri bildirim**: bir sorunla karşılaştınız veya öneriniz mi var? [Geri bildirim](https://www.aishort.top/tr/feedback) üzerinden ulaşın

## Promptlarımı nasıl yedeklerim?

1. "Hesabım" → "Veri Yönetimi" bölümüne gidin
2. "Verileri Dışa Aktar"a tıklayın — sistem bir JSON dosyası oluşturup indirir

Dışa aktarma promptları, favorileri, sıralamayı ve özel etiketleri içerir. Geri yüklemek için "Veri Yönetimi"nde "Verileri İçe Aktar"a tıklayın veya JSON dosyasını oraya sürükleyin (birleştirme kuralları için bkz. [Özel Promptlar → Promptları içe aktarma](./user-prompts#promptları-içe-aktarma)).

> Çevrimiçi sürümde içe aktarma yalnızca promptları ve favorileri geri yükler; sıralama ve etiket alanları yedek olarak saklanır, mevcut sıralamanızı ve etiketlerinizi değiştirmez.

## AiShort promptları ticari projelerde kullanılabilir mi?

Evet, ancak lisans kaynağa göre değişir:

1. [Awesome ChatGPT Prompts](https://github.com/f/awesome-chatgpt-prompts) kaynaklı içerik **CC0 (kamu malı)** kapsamındadır, hiçbir kısıtlama yoktur
2. AiShort'un kendi içeriği ve topluluk katkıları varsayılan olarak açık **CC BY-SA 4.0** lisansıyla sunulur — ticari kullanım, yeniden dağıtım ve uyarlama serbesttir; AiShort / orijinal yazar atfının korunması ve türev çalışmaların aynı açıklıkla lisanslanması gerekir
3. **AI ile ürettiğiniz içeriğin** telif hakkı, kullandığınız AI sağlayıcısının (OpenAI / Anthropic / Google vb.) kullanım koşullarına göre belirlenir; çoğu durumda size aittir
4. İstisna, kart açıklamasında açıkça "yalnızca kişisel kullanım" olarak belirtilmiş çok az sayıdaki öğedir

## Seviye nasıl yükselir? Ne işe yarar?

Seviye, **toplulukta herkese açık paylaştığınız prompt sayısına** göre otomatik hesaplanır; toplam 10 seviye vardır (L0–L9, sayfada L00–L09 olarak gösterilir) ve "Acemi Kâşif"ten "Yıldız Tozu"na uzanır; eşikler: 0 / 1 / 3 / 8 / 18 / 35 / 60 / 100 / 160 / 260 prompt.

- Ana sayfadaki "Koleksiyonum"un üstündeki seviye rozeti ve [Hesabım](./account#seviyem) sayfası mevcut seviyeyi ve yükselme ilerlemesini gösterir
- Seviye yalnızca topluluk başarısının vitrinidir; promptların kullanımını, favorilenmesini veya dışa aktarılmasını etkilemez

## AiShort üzerinden prompt kopyalamak verilerimi sızdırır mı?

Hayır. AiShort promptları sitenin statik JSON kaynakları içine paketlenmiştir ve **kopyalama işleminin kendisi tarayıcınızın yerel panosunda gerçekleşir**.

**Yer tutucuların yerine yazdıklarınız ve AI'ın size verdiği yanıtlar** doğrudan sizinle seçtiğiniz AI platformu (ChatGPT / Claude / Gemini / DeepSeek vb.) arasında aktarılır; AiShort bunları görmez.

Açıklık için: **seçilmiş bir promptu** kopyalarken sunucuya **anonim bir sayım olayı** gönderilir (POST `/cards/<id>/copy`) — yalnızca her promptun popülerliğini istatistik için (kartta görünen "kopyalama sayısı"). **Yalnızca kart ID'si iletilir**; doldurduğunuz içerik, kişisel bilgi iletilmez ve kimliğinizle ilişkilendirilmez. Topluluk promptlarının kopyalanması sayılmaz.

**Hesaba giriş yaptıktan sonraki** favori listesi, özel promptlar ve topluluk paylaşımları cihazlar arası kullanım için sunucuyla senkronize edilir ve istediğiniz zaman JSON olarak dışa aktarılabilir.

Çevrimiçi site ayrıca anonim ziyaret kaynağı (örneğin hangi AI hizmetlerinden gelindiği) ve sayfa görüntüleme istatistikleri toplar; bu ürünü geliştirmek içindir, kişileri tanımlamak için kullanılmaz. Tarayıcı uzantısı tercihleri ve giriş durumunu uzantının yerel depolamasında tutar, ziyaret ettiğiniz sayfaların içeriğini okumaz. Ayrıntılar için [Gizlilik Politikası](../privacy-policy).

## İlgili Belgeler

- [Başlarken](./getting-started) — temel kullanım
- [Koleksiyonum](./my-collection) — favoriler ve etiket yönetimi
- [Topluluk Promptları](./community) — keşfetme ve paylaşma
- [Hesap Yönetimi](./account) — giriş, seviyeler ve veri yönetimi
