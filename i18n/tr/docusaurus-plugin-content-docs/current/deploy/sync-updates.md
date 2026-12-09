---
sidebar_label: Güncellemeleri Eşitlemeyi Açma
title: AI Short Güncelleme Eşitleme | Fork'un Üst Kaynağı Otomatik İzlemesi
description: AiShort fork'unuzun üst kaynaktaki güncellemeleri izlemesini sağlayın — Vercel dağıtımının güncelleme göstermemesi sorununu çözün, GitHub Sync fork veya elle birleştirme ile eşitleyin.
---

# Güncellemeleri Eşitlemeyi Açma

Vercel'e tek tıkla dağıtırken Vercel varsayılan olarak **yeni bir depo** oluşturur, fork oluşturmaz; bu yüzden üst kaynaktaki güncellemeleri görmez ve proje eski sürümde kalır. Çözüm önce Fork oluşturup ardından fork'u Vercel'e aktarmaktır:

1. GitHub proje sayfasında sağ üstteki **Fork** düğmesine tıklayın
2. [Vercel yeni proje sayfasını](https://vercel.com/new) açın, Import Git Repository bölümünde az önce fork'ladığınız depoyu seçip dağıtın
3. Bundan sonra üst kaynakla her eşitlediğinizde Vercel otomatik olarak yeniden derler

## Üst Kaynak Kodunu Eşitleme

### Yöntem 1: GitHub Sayfasından Eşitleme (önerilen)

1. Fork'ladığınız deponun sayfasını açın
2. Dalın üzerinde **Sync fork**'a tıklayın
3. **Update branch**'e tıklayın

Eşitlemeden sonra Vercel otomatik olarak bir dağıtım tetikler. Bu, GitHub'ın yerleşik özelliğidir; ek Actions yapılandırması gerekmez.

### Yöntem 2: Yerel Elle Birleştirme

```bash
# üst kaynak deposunu ekle (yalnızca bir kez)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# üst kaynak güncellemelerini çek
git fetch upstream

# kendi dalınıza birleştir (dağıtım dalınıza göre main veya speedup/data-retrieval seçin)
git checkout main
git merge upstream/main

# fork'unuza geri gönderin
git push origin main
```

[GitHub'ın fork eşitleme belgelerine](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) de bakabilirsiniz.

## Dikkat Edilecekler

- **Dal seçimi**: `main` açık kaynak temelidir (reklam/istatistik yok), `speedup/data-retrieval` çevrimiçi dağıtım dalıdır, çevrimdışı sürüm `offline` dalını kullanır. Dağıttığınız dala göre eşitleyin.
- **Özelleştirmelerinizi tek yerde toplayın**: site başlığını, promptları veya yapılandırmayı değiştirdikten sonra eşitlemede çakışmalar çıkabilir. Kendi değişikliklerinizi ayrı commit'lerde tutun, çakışmada kendi değişikliklerinizi koruyun.
- **`gh-pages` dalını eşitlemeyin**: bu, dağıtım çıktısı dalıdır ve Actions tarafından otomatik güncellenir.
- Projeye Star / Watch vererek yeni özellik bildirimlerini zamanında alabilirsiniz.
