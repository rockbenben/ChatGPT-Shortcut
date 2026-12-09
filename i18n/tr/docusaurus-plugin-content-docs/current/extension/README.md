---
sidebar_label: Tarayıcı Uzantısını Yükleme
title: AI Short Uzantısı | ChatGPT/Gemini/Claude Kenar Çubuğu · Chrome/Edge/Firefox Kurulumu
description: AiShort promptlarını doğrudan tarayıcı kenar çubuğundan ChatGPT, Gemini ve Claude sohbetlerinin yanında çağırın; sekme değiştirip kopyalayıp yapıştırmanız gerekmez. Chrome, Edge ve Firefox için tek tıkla kurulum.
---

# Tarayıcı Uzantısını Yükleme

AI Short (ChatGPT Shortcut) uzantısı 5000'den fazla promptu yerel olarak paketler ve **kenar çubuğu, açılır pencere ve bağımsız pencere** olmak üzere üç biçimde ChatGPT, Gemini, Claude, DeepSeek gibi sohbet sayfalarının yanında çalışır; aishort.top'a dönüp kopyalayıp yapıştırmanız gerekmez. Chrome, Edge ve Firefox desteklenir; `Alt + Shift + S` ile hızla açılır.

## Kurulum Yöntemleri

### 1. Uygulama mağazaları (önerilen, tek tıkla kurulum)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (v4.4.0'dan itibaren Chrome sürümüyle uyumlu; farklar için [Firefox uzantı ayarları](./firefox-extension-setting))

### 2. Mağaza açılmıyor mu? Yerel kurulum paketi

Aşağıdaki kaynaklardan indirip ilgili kılavuza göre kurun:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **Çin içi aynalar**: [Alist bulut diski](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension)；[Lanzou Cloud (şifre: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 Kurulum kılavuzları: [CRX dosyası](./manual-chrome-extension) · [ZIP dosyası](./manual-chrome-extension-zip)

## Kurulumdan Sonra

`Alt + Shift + S` tuşlarına basın veya araç çubuğu simgesine tıklayın. Ayrıntılı kullanım için [kullanım kılavuzuna](./usage) bakın.

## Gizlilik

- Uzantıda gömülü prompt kütüphanesi vardır; göz atma, arama ve kopyalama hesap gerektirmez ve ziyaret ettiğiniz sitelere içerik enjekte etmez
- Dil, tema, görüntüleme modu gibi tercihler tarayıcı uzantısının yerel depolamasında saklanır
- AiShort API'sine yalnızca hesap gerektiren özellikler erişir: giriş, topluluk, favori senkronizasyonu vb.; ziyaret ettiğiniz sayfaların içeriğini okumaz veya değiştirmez (her uygulama mağazasındaki izin açıklamaları geçerlidir)
- Veri işleme ayrıntıları için [Gizlilik Politikası](../privacy-policy)

## Tampermonkey Betiği

Uzantı biçiminin yanı sıra [**ChatGPT Shortcut Anywhere Tampermonkey betiğini**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere) de sunuyoruz.
Tampermonkey, kullanıcıların web sayfalarının işlevlerini geliştirmek için özel betikler çalıştırmasını sağlayan bir tarayıcı uzantısıdır.

Bu betikle AiShort kenar çubuğunu herhangi bir sitede açabilirsiniz. Ancak dikkat: ChatGPT'nin resmî sayfası betik enjeksiyonunu kısıtladığı için betik o sayfada kenar çubuğu yerine **açılır pencere** biçiminde çalışır.

AiShort kenar çubuğunu etkinleştirdikten sonra desteklenen sitelerin sağ alt köşesinde yeşil bir simge anahtarı görürsünüz. Bu simgeye tıklayarak kenar çubuğunu açıp kapatabilirsiniz. Şu anda varsayılan olarak ChatGPT, Gemini, Claude, Doubao ve daha fazlası desteklenir.

![](/img/docs/extension-sidebar.webp)
