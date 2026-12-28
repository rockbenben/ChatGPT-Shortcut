---
sidebar_label: Mi colección
title: Mi colección de AI Short | Etiquetas y orden arrastrando
description: Guarda los prompts de IA que te gustan y organízalos con etiquetas personalizadas. Ordena arrastrando, filtra y busca para crear tu propia biblioteca de prompts.
---

# Mi colección

Con la sesión iniciada, la vista **Mi colección** te permite organizar los prompts que te gustan como si fueran marcadores: ordenar arrastrando y soltando, etiquetas personalizadas y filtrado por etiqueta para tenerlos siempre a mano. Los prompts que crees también aparecen aquí.

:::tip[Versión online y versión offline]

En la versión online los favoritos se guardan en el servidor (es necesario iniciar sesión); en la [versión de despliegue offline](../deploy/offline) se guardan en el navegador (localStorage, sin inicio de sesión). Las funciones son prácticamente las mismas.

:::

## Cambio de vista

El botón de cambio de vista de la parte superior ofrece dos modos:

- **Explorar**: consulta los prompts públicos seleccionados
- **Mi colección**: muestra tus favoritos y tus prompts personalizados

El navegador recuerda tu elección y la próxima vez vuelve a la última vista. También puedes forzarla con los enlaces `/?view=explore` y `/?view=collection`.

![Vista Mi colección](/img/docs/my-collection-view.webp)

## Resumen de la colección

En la versión de escritorio, las estadísticas y la insignia de nivel aparecen en la parte superior de la colección.

- Cuatro estadísticas: **Total** / **Mis prompts** / **Favoritos** / **Etiquetas personalizadas**
- Una **insignia de nivel** (L0–L9, que en la página se muestra como L00–L09): sube según el **número de prompts que has compartido públicamente**; pulsa la insignia para abrir [Mi Cuenta](./account) y ver los detalles del nivel

## Añadir favoritos

Pulsa el botón de corazón «Guardar en favoritos» en la tarjeta o en la página de detalles para añadir el prompt a Mi colección.

Al guardar un prompt de la comunidad se emite automáticamente un voto positivo, lo que ayuda a que el buen contenido tenga más visibilidad.

## Filtros y búsqueda

La barra de herramientas de la parte superior de la vista de colección permite localizar contenido rápido:

- Tres pestañas **Todo / Prompts / Favoritos** para filtrar por tipo
- Pulsa una etiqueta personalizada para filtrar por ella (solo hay una etiqueta activa a la vez; púlsala de nuevo para quitarla)
- El cuadro de búsqueda encuentra por palabra clave (en escritorio, **`Ctrl + K`** para enfocar y `Esc` para salir)

Si no hay filtros activos ni coincidencias en tu colección, se buscan sugerencias primero en los prompts seleccionados y después en los de la comunidad. Si no se cargan, pulsa **Reintentar** para repetir la búsqueda sin volver a escribirla.

![Sin coincidencias en tu colección. No se pudieron cargar las sugerencias.](/img/docs/collection-retry/collection-retry-es.png)

## Etiquetas personalizadas

Añade etiquetas a tus prompts guardados para clasificarlos.

### Añadir etiquetas

1. Pulsa «**Administrar etiquetas**» en la barra de herramientas
2. Escribe el nombre de la etiqueta y elige uno de los **11 colores predefinidos** pulsando el punto de color
3. Pulsa «Añadir»; tras guardar ya puedes filtrar por esa etiqueta en la barra de filtros

### Gestionar etiquetas

En la ventana «Administrar etiquetas» puedes:

- Cambiar el nombre de la etiqueta
- Cambiar el color de la etiqueta (11 colores predefinidos)
- Eliminar la etiqueta

El nombre no puede quedar vacío: si hay etiquetas sin nombre, el botón «Guardar» se desactiva. Al eliminar una etiqueta solo se elimina la etiqueta en sí; los prompts y los favoritos no se ven afectados.

![Ventana Administrar etiquetas](/img/docs/my-collection-tag.png)

Los nombres de las etiquetas no se pueden repetir. Si no hay resultados, quita los filtros para mantener la búsqueda con las mismas palabras.

Toca el aviso junto a Guardar para ir al nombre de etiqueta vacío o duplicado.

![Toca el aviso junto a Guardar para ir al nombre de etiqueta vacío o duplicado.](/img/docs/tag-validation.png)

### Asignar etiquetas a un prompt

Pulsa el icono de etiqueta de la tarjeta (gris si no tiene etiquetas) y marca en la lista desplegable las etiquetas que quieras vincular:

- Puedes marcar varias etiquetas a la vez
- Al cerrar la lista desplegable se guarda automáticamente
- Si aún no tienes etiquetas personalizadas, al pulsar el icono se abre directamente la ventana «Administrar etiquetas»

## Orden arrastrando

En la vista Mi colección puedes arrastrar para cambiar el orden de las tarjetas:

1. Arrastra el asa de la izquierda de la tarjeta
2. Suéltala en la posición de destino
3. El nuevo orden se guarda automáticamente (en la versión online en el servidor; en la offline en el navegador)

Con un filtro activo, el arrastre solo cambia el orden relativo de las tarjetas visibles. Si falla el guardado, la tarjeta vuelve a su posición anterior y se avisa. Con el teclado también puedes coger una tarjeta con espacio/Intro, moverla con las flechas y soltarla con espacio/Intro.

![Operación de arrastrar y soltar](/img/docs/my-collection-drag.webp)

## Quitar favoritos y entradas no disponibles

Pulsa el icono de corazón de la tarjeta para quitar el favorito. Si el autor original deja de compartir un prompt de la comunidad, la tarjeta muestra un aviso:

- **Guardar copia privada**: copia el contenido de ese prompt como un prompt privado propio y lo quita de los favoritos
- **Quitar de favoritos**: solo elimina esa entrada

Las entradas no disponibles sin caché local solo se pueden quitar; no se pueden convertir a privado.

## Documentación relacionada

- [Prompts personalizados](./user-prompts) - Crear y gestionar prompts
- [Guía de interfaz](./interface) - Búsqueda y filtros
- [Gestión de cuenta](./account) - Inicio de sesión y ajustes
