---
sidebar_label: Configuración y personalización
title: Configuración y personalización de AI Short | Título, prompts y backend propio
description: "Personaliza AI Short: cambia el título y la descripción del sitio, añade prompts a la página de inicio, conecta un backend propio y conoce los artefactos de build y la estructura de los módulos de la API."
---

# Configuración y personalización

AI Short es de código abierto, así que puedes modificar libremente el nombre, la descripción, los prompts y el backend del sitio.

## Título y descripción del sitio

Edita `docusaurus.config.js`:

- `title` / `tagline`: título y subtítulo del sitio
- `url` / `baseUrl`: dirección de despliegue
- `i18n`: idiomas e idioma predeterminado

El título SEO, la descripción y el eslogan de la página de inicio están en `src/data/constants.tsx` (`TITLE`, `DESCRIPTION`, `SLOGAN`, `SITE_NAME`, etc.).

## Documentación e introducción

Modifica los archivos correspondientes del directorio `docs/`; las traducciones a otros idiomas están en `i18n/<locale>/docusaurus-plugin-content-docs/current/`. La estructura de la barra lateral está en `sidebars.js`.

## Prompts de la página de inicio

Los datos de origen están en `src/data/prompt.json`: un array en el que cada objeto guarda las versiones de todos los idiomas bajo claves de código como `zh` / `en` / `ja`. Al añadir un prompt, el formato es:

```json
{
  "zh": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "en": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "website": null,
  "tags": ["music"],
  "id": 500,
  "weight": 1
}
```

- Los valores de `tags` están en `src/data/tags.tsx`; para añadir una etiqueta hay que añadir también sus traducciones en los 18 idiomas (`i18n/<locale>/code.json`)
- `website` es el enlace de origen; si no hay, se pone `null`
- `weight` es el peso de ordenación; el orden predeterminado de la página de inicio también depende de `ALL_IDS` en `src/data/constants.tsx`

Tras editar, ejecuta `python CodeUpdateHandler.py`; el script hará lo siguiente:

1. Dividir y generar `src/data/prompt_<locale>.json` por idioma
2. Generar `src/data/cards/<id>_<locale>.json` por cada prompt e idioma (con recomendaciones relacionadas, meta título/descripción, FAQ y fecha de publicación)
3. Generar los conjuntos de tarjetas predeterminadas de `src/data/default/`
4. Hacer la conversión de simplificado a tradicional con OpenCC
5. Generar el contenedor de la página de inicio de cada idioma `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` (el idioma predeterminado usa directamente `src/pages/index.tsx`)

![Flujo de datos: el dato maestro prompt.json pasa por python CodeUpdateHandler.py, que lo divide por idioma y genera los archivos de prompts de cada idioma y los JSON de tarjetas por id, con conversión de simplificado a tradicional mediante OpenCC](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` es la fuente editorial del título y la descripción SEO de cada prompt, y `src/data/meta_faqs.json` es la fuente editorial de las FAQ de las páginas de detalle; `CodeUpdateHandler.py` incrusta ambas en la tarjeta correspondiente según el idioma.

> **Nota**: conviene poner `id` a partir de 500 para evitar conflictos con los ID de los prompts existentes o del contenido de la comunidad. `CodeUpdateHandler.py` genera los datos de las tarjetas y `scripts/genPromptPages.mjs` genera los contenedores de las páginas de detalle; ambos se ejecutan automáticamente en los hooks previos mediante `scripts/generate.mjs`, así que no hace falta crear archivos de página a mano. Los prompts personalizados no tienen por defecto meta descripción seleccionada ni datos de comentarios.

## Artefactos generados en el build

Los siguientes archivos los generan scripts y **no deben editarse a mano** (la mayoría también están en `.gitignore`):

| Artefacto | Script de generación |
| --- | --- |
| `src/css/antd.dark.css` (estilos antd para claro y oscuro) | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` y los contenedores de cada idioma | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json` (instantánea inicial de la comunidad) | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/` (corpus completo de la comunidad, solo en la rama de despliegue) | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` (fragmentos del mismo origen) | `plugin-community-shards.js` (`postBuild`) |

`scripts/generate.mjs` es el único punto de orquestación: `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` no son más que `node scripts/generate.mjs [--prod]`. El script omite los generadores que no existen en la rama actual, así que el mismo código funciona en las ramas `speed` / `main` / `offline`. En desarrollo, la instantánea de la comunidad se escribe por defecto como stub vacío (sin red); solo `--prod` obtiene los datos reales.

## Backend personalizado

El proyecto se conecta por defecto a un backend compartido (de él dependen el inicio de sesión, los favoritos, la comunidad, los comentarios y la sincronización entre dispositivos); `src/api` ofrece el contrato completo de la interfaz como referencia. El servicio de backend no es de código abierto; si necesitas un **autodespliegue completo con backend**, consulta [Elegir la forma de despliegue](../deploy#elige-la-forma-de-despliegue).

Estructura de los módulos de la API:

```
src/api/
├── index.ts        # punto de exportación unificado
├── config.ts       # configuración de la URL de la API
├── client.ts       # cliente Axios (con interceptores de autenticación)
├── token.ts        # lectura y escritura del token (independiente de axios para que el paquete principal no lo importe)
├── auth.ts         # API de autenticación (login/registro/OAuth/sin contraseña)
├── user.ts         # información del usuario
├── prompts.ts      # CRUD de prompts + búsqueda + votación
├── favorites.ts    # actualización incremental de favoritos
├── myspace.ts      # datos de mi espacio (fuente de datos principal)
├── comments.ts     # sistema de comentarios
├── homepage.ts     # datos de las tarjetas de la página de inicio (todo desde JSON estático, sin backend)
└── sessionCache.ts # rastros locales que hay que limpiar al cerrar sesión (los comparten las tres rutas de cierre)
```

Caché: los datos de la API usan `lscache` junto con ETag para un almacenamiento inteligente; cuando el servidor responde 304 Not Modified se reutiliza la caché local y se reduce el tráfico. Los prompts de la página de inicio se empaquetan como JSON estático por idioma y no pasan por el backend.

## Tema y estilos

- Los tokens del tema de Ant Design están en `src/theme/antdTokens.mjs` y los comparten `src/theme/Root.tsx` (`ConfigProvider` en tiempo de ejecución) y `scripts/genAntdCss.mjs` (extracción estática en el build)
- Las variables CSS del sitio y los dos juegos de colores, claro y oscuro, están en `src/css/custom.css`
- Tras modificar los tokens o el uso de componentes, ejecuta `node scripts/genAntdCss.mjs --force` para regenerar los estilos y luego `yarn start` para previsualizar
