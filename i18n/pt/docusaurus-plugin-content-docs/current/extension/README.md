---
sidebar_label: Instalar Extensão do Navegador
title: Extensão AI Short | Barra lateral para ChatGPT/Gemini/Claude · Instalação no Chrome/Edge/Firefox
description: Use os prompts do AiShort na barra lateral, no pop-up ou em uma janela independente do navegador, ao lado do ChatGPT, Gemini e Claude. Instalação com um clique no Chrome, Edge e Firefox.
---

# Instalar Extensão do Navegador

A extensão AI Short (ChatGPT Shortcut) traz mais de 5.000 prompts empacotados dentro da própria extensão e os abre como **barra lateral, pop-up ou janela independente** ao lado do ChatGPT, Gemini, Claude, DeepSeek e outros chats de IA, eliminando a necessidade de voltar ao aishort.top para copiar e colar. Compatível com Chrome, Edge e Firefox, basta pressionar `Alt + Shift + S` para ativá-la rapidamente.

## Instalação

### 1. Lojas de Aplicativos (Recomendado, instalação com um clique)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (alinhada com a versão Chrome desde a v4.4.0; veja as [diferenças](./firefox-extension-setting))

### 2. A loja não abre? Pacote de instalação local

Baixe por um dos canais abaixo e siga o tutorial correspondente para instalar:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)

> 📖 Tutoriais de instalação: [Arquivo CRX](./manual-chrome-extension) · [Arquivo ZIP](./manual-chrome-extension-zip)

## Após Instalar

Pressione `Alt + Shift + S` para ativar, ou clique no ícone da barra de ferramentas. Veja o [tutorial de uso](./usage) para mais detalhes.

## Privacidade

- A biblioteca de prompts vem incluída na extensão: navegar, pesquisar e copiar não exige conta e não injeta conteúdo nos sites que você visita
- Preferências como idioma, tema e modo de exibição ficam armazenadas no armazenamento local da extensão
- Somente recursos que exigem conta (login, comunidade, sincronização de favoritos) acessam a API do AiShort; a extensão não lê nem modifica o conteúdo das páginas que você visita (consulte as permissões indicadas em cada loja)
- Para detalhes sobre o tratamento de dados, veja a [Política de Privacidade](../privacy-policy)

## Script Tampermonkey

Além da extensão, também fornecemos o [**Script ChatGPT Shortcut Anywhere**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere).
O Tampermonkey é uma extensão de navegador que permite aos usuários executar scripts personalizados para aprimorar a funcionalidade da página da web.

Com este script, você pode ativar a barra lateral do AiShort em qualquer site. No entanto, observe que, devido às restrições de injeção de script na página oficial do ChatGPT, o script será executado como um **popup** em vez de uma barra lateral nessa página.

Após ativar a barra lateral do AiShort, você verá um ícone verde no canto inferior direito das páginas suportadas. Clique nesse ícone para abrir ou fechar a barra lateral. Atualmente, há suporte padrão para ChatGPT, Gemini, Claude, Doubao e outros.

![](/img/docs/extension-sidebar.webp)
