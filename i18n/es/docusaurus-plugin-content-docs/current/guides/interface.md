---
sidebar_label: Guía de interfaz
title: Guía de interfaz de AI Short | Filtrado por etiquetas y búsqueda inteligente
description: "Domina la interfaz de AI Short: conoce el diseño de la página de inicio, el filtrado por etiquetas, la búsqueda por palabras clave, el detalle de las tarjetas y el relleno de variables para encontrar el prompt que buscas."
---

# Guía de interfaz

La página de inicio muestra la cabecera, el **buscador**, los **filtros de categoría** y las **tarjetas de prompts**, en ese orden.

![](/img/docs/interface-home.png)

## Cabecera

Las acciones de la cabecera dependen de si has iniciado sesión.

- **Sin sesión**: «Prompts de la comunidad» + «Iniciar sesión»
- **Con sesión**: cambio de vista («Explorar» ⇄ «Mi colección»), «Crear prompt» y el menú de ajustes («Mi Cuenta» y «Cerrar sesión»)

> 💡 Puedes explorar, buscar y copiar prompts seleccionados y compartir enlaces sin iniciar sesión. Inicia sesión para guardar favoritos, crear prompts o sincronizar tu colección.

En el móvil, al iniciar sesión verás en una sola fila el selector de vista, el botón de crear (+) y los ajustes. Al buscar, el teclado se oculta y se conserva el texto.

Para compartir un prompt, pulsa el título de la tarjeta y elige **Compartir enlace** en la página de detalles.

## Búsqueda por palabras clave

Busca en el título, la descripción, el contenido y las notas de los prompts.

- En escritorio, pulsa **`Ctrl + K`** (**`⌘ + K`** en macOS) para enfocar el cuadro de búsqueda y `Esc` para salir
- En la página de inicio, la búsqueda cubre los **prompts seleccionados**; con sesión iniciada también busca en tus **favoritos** y **prompts personalizados**
- Si hay etiquetas seleccionadas, la búsqueda se limita a esas etiquetas
- Los resultados de búsqueda y filtrado se ordenan por **popularidad de copia**
- Si no hay resultados en la página de inicio, la búsqueda se repite automáticamente en los [prompts de la comunidad](./community); los resultados de la comunidad indican su origen

La barra de búsqueda se mantiene en su sitio al cambiar de vista. Al buscar, la lista de categorías se contrae y conserva tu selección. Pulsa × en el campo para borrar solo el texto.

La búsqueda ignora los espacios al principio y al final, pero conserva los que hay entre palabras. Si solo introduces espacios, se borra la consulta al enviarla.

![](/img/docs/interface-search.png)

> Si aparece **No se pudo cargar**, pulsa **Reintentar** para repetir la búsqueda.

En el móvil, los resultados aparecen debajo de los filtros. La página no se desplaza automáticamente. Si no ves los resultados, desplázate hacia abajo.

![Botón para reintentar una búsqueda fallida en la comunidad](/img/docs/search-retry/search-retry-es.png)

## Filtros por categoría

Filtra por área y función del prompt. Por defecto se muestran las 8 categorías más usadas y el resto se agrupa en «**Más (17)**»; al desplegarlo verás las 25 etiquetas completas.

- Pulsa «**Todo**» para quitar el filtro de etiquetas
- Con una etiqueta seleccionada aparece a la izquierda «**Limpiar filtros (n)**», que borra de una vez etiquetas y palabras clave
- Al seleccionar **2 etiquetas o más** aparece arriba a la derecha el conmutador **Cualquiera / Todas**:
  - **Cualquiera** (predeterminado): muestra los prompts que coinciden con cualquiera de las etiquetas
  - **Todas**: solo muestra los que coinciden con todas ellas

En el móvil, desliza el dedo para ver las categorías o toca la flecha para desplegar o contraer la lista.

![](/img/docs/interface-filter.png)

![En el móvil, desliza el dedo para ver las categorías o toca la flecha para desplegar o contraer la lista.](/img/docs/interface-mobile.png)

## Tarjetas de prompts

Los prompts seleccionados se ordenan por recomendación editorial; tras buscar o filtrar, se ordenan por popularidad de copia.

### Información de la tarjeta

Cada tarjeta muestra el título, la descripción, las etiquetas y el enlace de origen. El icono de llama y el número de la esquina superior derecha son la popularidad acumulada por copias; los prompts de la comunidad muestran además el autor y los votos positivos y negativos.

### Ver detalles

- Pulsa en el cuerpo de la tarjeta para abrir la **vista previa**, rellenar variables o copiar el texto. Con el foco en el título, pulsa `Tab` y luego `Enter`.
- Pulsa el título para entrar en la **página de detalles**: además del contenido, incluye recomendaciones relacionadas, preguntas frecuentes, botón de compartir y zona de debate

![](/img/docs/prompt-card.webp)

### Copiar prompt

Pulsa «**Copiar**» en la parte inferior de la tarjeta o en la página de detalles. En los prompts con `[marcadores de posición]` puedes completarlos antes con «Rellenar variables» y luego copiar el resultado con «Copiar resultado».

### Guardar en favoritos

Con la sesión iniciada aparece un botón de corazón en la tarjeta; pulsa para añadir el prompt a [Mi colección](./my-collection).

## Carga de la lista

La lista de prompts seleccionados **carga más automáticamente al llegar al final**, sin paginación manual. Si falla la carga, en la parte inferior aparecen «No se pudo cargar» y un botón «Reintentar».

## Vista Mi colección

En [Mi colección](./my-collection), usa la barra de búsqueda superior y filtra por tipo o etiqueta personalizada.

## Documentación relacionada

- [Primeros pasos](./getting-started) - Uso básico
- [Mi colección](./my-collection) - Favoritos, etiquetas y orden
- [Prompts de la comunidad](./community) - Descubrir y compartir
