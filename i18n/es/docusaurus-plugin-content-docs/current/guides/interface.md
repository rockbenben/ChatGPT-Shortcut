---
sidebar_label: Guía de interfaz
title: Guía de interfaz de AI Short | Filtrado por etiquetas y búsqueda inteligente
description: "Domina la interfaz de AI Short: conoce el diseño de la página de inicio, el filtrado por etiquetas, la búsqueda por palabras clave, el detalle de las tarjetas y el relleno de variables para encontrar el prompt que buscas."
---

# Guía de interfaz

La página de inicio de AI Short se divide de arriba abajo en cuatro bloques: **zona de marca**, **barra de filtros por categoría**, **cuadro de búsqueda** y **lista de tarjetas de prompts**. Con la sesión iniciada aparecen además el cambio de vista, la creación de prompts y el menú de cuenta. Esta sección explica cómo usarlos para encontrar rápido lo que buscas.

![](/img/docs/interface-home.png)

## Zona de marca

En la parte superior están el nombre de la marca, un eslogan y los modelos compatibles (ChatGPT, DeepSeek, Claude, Gemini, etc.); debajo, los botones de acceso:

- **Sin sesión**: «Prompts de la comunidad» + «Iniciar sesión»
- **Con sesión**: cambio de vista («Explorar» ⇄ «Mi colección»), «Crear prompt» y, a la derecha, el menú de ajustes («Mi Cuenta» y «Cerrar sesión»)

> 💡 En AiShort puedes explorar, buscar y copiar todos los prompts seleccionados sin iniciar sesión. La cuenta solo sirve para guardar favoritos, crear, sincronizar y compartir.

## Filtros por categoría

Filtra por área y función del prompt. Por defecto se muestran las 8 categorías más usadas y el resto se agrupa en «**Más (17)**»; al desplegarlo verás las 25 etiquetas completas.

- Pulsa «**Todo**» para quitar el filtro de etiquetas
- Con una etiqueta seleccionada aparece a la izquierda «**Limpiar filtros (n)**», que borra de una vez etiquetas y palabras clave
- Al seleccionar **2 etiquetas o más** aparece arriba a la derecha el conmutador **OR / AND**:
  - **OR** (predeterminado): muestra los prompts que coinciden con cualquiera de las etiquetas
  - **AND**: solo muestra los que coinciden con todas ellas

En móvil, la fila de etiquetas se desplaza en horizontal y, al desplegar «Más», las etiquetas pasan a varias líneas.

![](/img/docs/interface-filter.png)

## Búsqueda por palabras clave

Busca en el título, la descripción, el contenido y las notas de los prompts.

- En escritorio, pulsa **`Ctrl + K`** (**`⌘ + K`** en macOS) para enfocar el cuadro de búsqueda y `Esc` para salir
- En la página de inicio, la búsqueda cubre los **prompts seleccionados**; con sesión iniciada también busca en tus **favoritos** y **prompts personalizados**
- Si hay etiquetas seleccionadas, la búsqueda se limita a esas etiquetas
- Los resultados de búsqueda y filtrado se ordenan por **popularidad de copia**
- Si no hay resultados en la página de inicio, la búsqueda se repite automáticamente en los [prompts de la comunidad](./community); los resultados de la comunidad indican su origen

![](/img/docs/interface-search.png)

> Un fallo de búsqueda (red o servicio) y «sin resultados» son estados distintos: en caso de fallo se muestra «Error al cargar los datos» y un botón «Reintentar», sin disfrazarlo de búsqueda vacía.

## Tarjetas de prompts

Los prompts seleccionados se ordenan por recomendación editorial; tras buscar o filtrar, se ordenan por popularidad de copia.

### Información de la tarjeta

Cada tarjeta muestra el título, la descripción, las etiquetas y el enlace de origen. El icono de llama y el número de la esquina superior derecha son la popularidad acumulada por copias; los prompts de la comunidad muestran además el autor y los votos positivos y negativos.

### Ver detalles

- Pulsa en cualquier parte de la tarjeta para abrir la **ventana de detalles**: contenido completo, traducción y notas, con relleno de variables y copia directa
- Pulsa el título para entrar en la **página de detalles**: además del contenido, incluye recomendaciones relacionadas, preguntas frecuentes, botón de compartir y zona de debate

![](/img/docs/prompt-card.webp)

### Copiar prompt

Pulsa «**Copiar**» en la parte inferior de la tarjeta o en la página de detalles. En los prompts con `[marcadores de posición]` puedes completarlos antes con «Rellenar variables» y luego copiar el resultado con «Copiar relleno».

### Guardar en favoritos

Con la sesión iniciada aparece un botón de corazón en la tarjeta; pulsa para añadir el prompt a [Mi colección](./my-collection).

## Carga de la lista

La lista de prompts seleccionados **carga más automáticamente al llegar al final**, sin paginación manual. Si falla la carga, en la parte inferior aparecen «Error al cargar los datos» y un botón «Reintentar».

El botón flotante de compartir de la esquina inferior derecha permite recomendar AiShort a tus amigos: compartir con el sistema, copiar el enlace y X, Telegram, LinkedIn, WhatsApp, Facebook y Reddit, además de Weibo.

## Vista Mi colección

Con la sesión iniciada, cambia a «**Mi colección**»: el diseño difiere del de la biblioteca de prompts y muestra arriba tus estadísticas y la insignia de nivel, y debajo los filtros por tipo, las etiquetas personalizadas y el cuadro de búsqueda. Encontrarás los detalles en [Mi colección](./my-collection).

## Documentación relacionada

- [Primeros pasos](./getting-started) - Uso básico
- [Mi colección](./my-collection) - Favoritos, etiquetas y orden
- [Prompts de la comunidad](./community) - Descubrir y compartir
