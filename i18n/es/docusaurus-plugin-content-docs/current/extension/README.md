---
sidebar_label: Instalar Extensión del Navegador
title: Extensión AI Short | Barra lateral de ChatGPT/Gemini/Claude · Instalación en Chrome/Edge/Firefox
description: Usa los prompts de AiShort desde la barra lateral, la ventana emergente o una ventana independiente del navegador, junto a ChatGPT, Gemini y Claude. Instalación con un clic en Chrome, Edge y Firefox.
---

# Instalar Extensión del Navegador

La extensión AI Short (ChatGPT Shortcut) empaqueta más de 5.000 prompts dentro de la propia extensión y los abre como **barra lateral, ventana emergente o ventana independiente** junto a ChatGPT, Gemini, Claude, DeepSeek y otros chats de IA, para que no tengas que volver a aishort.top a copiar y pegar. Compatible con Chrome, Edge y Firefox, e invocable rápidamente con `Alt + Shift + S`.

## Instalación

### 1. Tienda de aplicaciones (recomendado, instalación con un clic)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (alineada con la versión de Chrome desde la v4.4.0; consulta las [diferencias](./firefox-extension-setting))

### 2. ¿No puedes abrir la tienda? Paquete de instalación local

Descarga desde los siguientes canales y luego sigue el tutorial correspondiente para instalar:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)

> 📖 Guías de instalación: [Archivo CRX](./manual-chrome-extension) · [Archivo ZIP](./manual-chrome-extension-zip)

## Después de instalar

Presiona `Alt + Shift + S` para invocar, o haz clic en el icono de la barra de herramientas. Para más detalles, consulta la [guía de uso](./usage).

## Privacidad

- La biblioteca de prompts viene incluida en la extensión: navegar, buscar y copiar no requiere cuenta y no inyecta contenido en los sitios que visitas
- Preferencias como idioma, tema y modo de visualización se guardan en el almacenamiento local de la extensión
- Solo las funciones que requieren cuenta (inicio de sesión, comunidad, sincronización de favoritos) acceden a la API de AiShort; la extensión no lee ni modifica el contenido de las páginas que visitas (consulta los permisos indicados en cada tienda)
- Para más detalles sobre el tratamiento de datos, consulta la [Política de Privacidad](../privacy-policy)

## Script de Tampermonkey

Además del formato de extensión, también proporcionamos el [**Script de Tampermonkey ChatGPT Shortcut Anywhere**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere).
Tampermonkey es una extensión de navegador que permite a los usuarios ejecutar scripts personalizados para mejorar las funciones de las páginas web.

Con este script, puedes invocar la barra lateral de AiShort en cualquier sitio web.
Sin embargo, debido a las restricciones de la página oficial de ChatGPT sobre la inyección de scripts, en esa página el script se ejecutará como una **ventana emergente** en lugar de una barra lateral.

Una vez activada la barra lateral de AiShort, verás un icono verde de interruptor en la esquina inferior derecha de las páginas compatibles. Haz clic en este icono para abrir o cerrar la barra lateral. Actualmente, se admiten por defecto ChatGPT, Gemini, Claude, Doubao, entre otros.

![](/img/docs/extension-sidebar.webp)
