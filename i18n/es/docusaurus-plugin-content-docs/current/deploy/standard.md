---
sidebar_label: Despliegue estándar
title: Despliegue estándar de AI Short | Construcción local, Vercel, Cloudflare y Docker
description: Tutorial de despliegue estándar de AI Short que reutiliza el backend compartido oficial, con construcción local, despliegue en Vercel con un clic, Cloudflare Pages y Docker, listo para usar.
---

# Despliegue estándar

Reutiliza el backend compartido oficial y funciona de inmediato. Primero haz fork del proyecto y luego elige una forma de despliegue.

**Requisitos del entorno**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) o superior; compatible con macOS, Windows (incluido WSL) y Linux. Durante la compilación también se necesita acceso a la red (para obtener la instantánea de los prompts de la comunidad; si no se puede, se usa la instantánea local y la compilación se completa igualmente).

![Topología del despliegue estándar: tras hacer fork del proyecto, despliega mediante construcción local, Vercel, Cloudflare Pages o Docker y reutiliza el backend compartido oficial de fábrica (inicio de sesión, favoritos, comunidad, comentarios y sincronización entre dispositivos)](/img/docs/standard-deploy-topology.svg)

## Construcción local

```shell
# instalar dependencias
yarn

# desarrollo local
yarn start

# build: compila los 18 idiomas por bloques (una sola pasada se queda sin memoria); la salida queda en build/; para un solo idioma, ver --locale abajo
yarn build
```

> **Compilar solo algunos idiomas**: usa `yarn build --locale <locale>` (p. ej. `zh-Hans`, `en`, `ja`…; la lista completa de locales está en `scripts/i18nLocales.mjs`).
>
> ⚠ Si indicas **un único locale no predeterminado**, ese idioma pasa a ser la raíz del sitio (la salida va directamente a `build/` y las URL no llevan el prefijo `/en/`). Para generar varios idiomas de una vez, enumera todos los locales en **un mismo** comando, empezando por el predeterminado: `yarn build --locale zh-Hans --locale en` (→ `build/` como raíz en chino y `build/en/`). Para los 18 idiomas, usa simplemente `yarn build` (troceado automático y sitemap fusionado).

Cuando termina la compilación, `build/` es el artefacto que puedes desplegar en cualquier servidor estático; en local puedes previsualizarlo con `yarn serve`.

> Los hooks previos a la compilación ejecutan automáticamente `scripts/generate.mjs`: generan los estilos estáticos de antd, más de 5000 páginas de detalle de prompts, la instantánea de la comunidad, etc. Es normal que la primera compilación sea más lenta.

## Despliegue en Vercel

Pulsa el botón de abajo para desplegar en Vercel con un clic:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **Nota**: el plan gratuito de Vercel puede fallar por falta de memoria. En ese caso despliega un solo idioma: entra en el proyecto en **Settings → Build & Deployment → Build Command**, pulsa **Override** y pon un comando de un solo idioma (`yarn build --locale zh-Hans` para chino, `yarn build --locale pt` para portugués, etc.).
>
> Si quieres poder seguir las actualizaciones del proyecto original con un clic, usa Fork en lugar de crear un repositorio nuevo; consulta [Activar la sincronización de actualizaciones](./sync-updates).

## Despliegue en Cloudflare Pages

Primero 👉 [haz fork de este proyecto](https://github.com/rockbenben/ChatGPT-Shortcut/fork) y luego despliega siguiendo estos pasos:

1. Abre la [página de creación de Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) y elige **Connect to Git**. Si acabas en la página Create a Worker, la entrada a Pages es el enlace **Get started** de la parte inferior
2. Conecta el repositorio que acabas de forkear
3. Configura la compilación:
   - **Build command**: `yarn build --locale zh-Hans` (cambia el locale según el idioma que quieras desplegar; para portugués usa `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. Pulsa **Deploy** y espera a que Cloudflare Pages termine la compilación

> **`YARN_VERSION` no es opcional**: el sistema de compilación v3 de Cloudflare usa Yarn 4.9.1 por defecto y ya no infiere la versión desde `yarn.lock` como hacía la v2. Este repositorio tiene un lockfile de Yarn Classic v1 y, si no fijas la versión, lo gestiona Yarn 4. No hace falta configurar Node: la v3 usa 22.16.0 por defecto, que ya cumple el mínimo de 22.12 que pide el proyecto.

A partir de entonces, cada nuevo push de código activa automáticamente la compilación y el despliegue.

## Despliegue con Docker

Despliegue con un solo comando:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

O con `docker-compose`:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

La imagen se compila y publica cuando hay una release en GitHub, con soporte para amd64 y arm64; la etiqueta `latest` se actualiza con cada versión estable. También puedes compilarla en la raíz de este repositorio:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## Documentación relacionada

- [Configuración y personalización](./configuration) - Cambiar el título, los prompts y el backend del sitio
- [Versión de despliegue offline](./offline) - Solución offline para entornos sin internet
- [Activar la sincronización de actualizaciones](./sync-updates) - Hacer que tu fork siga al proyecto original
