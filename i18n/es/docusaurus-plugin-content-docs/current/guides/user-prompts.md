---
sidebar_label: Prompts personalizados
title: Prompts personalizados de AI Short | Crear, editar y compartir
description: Crea tus propios prompts de IA y guárdalos en tu cuenta para usarlos cuando quieras. Compártelos con la comunidad o mantenlos privados y expórtalos como copia de seguridad en JSON.
---

# Prompts personalizados

Con la sesión iniciada puedes crear tus propios prompts y guardarlos en tu cuenta para tenerlos siempre a mano. Los prompts personalizados aparecen en la vista «Mi colección».

## Crear un prompt

1. Con la sesión iniciada, pulsa el botón «**Crear prompt**» de la parte superior
2. Rellena el formulario de la ventana «Crear prompt»:
   - **Nombre** (obligatorio): ponle un nombre
   - **Contenido del prompt** (obligatorio): el texto del prompt; los corchetes `[...]` se reconocen como variables
   - **Uso** (opcional): describe brevemente para qué sirve el prompt, máximo 100 caracteres
   - **Notas** (opcional): origen, versiones en otros idiomas o aclaraciones, máximo 2000 caracteres
3. Pulsa el número de caracteres bajo el prompt para ver las variables y la estimación de tokens. Si el texto es muy largo, aparecerá un aviso automático.
4. La opción **Publicar en la comunidad** está activada por defecto. Desactívala para que solo tú puedas ver el prompt.
5. Confirma con **Crear y publicar** o **Crear en privado**, según la visibilidad elegida.

![Ventana Crear prompt](/img/docs/user-prompts-create.png)

Si cierras el editor o vuelves atrás sin guardar, puedes seguir editando o descartar los cambios. El navegador puede pedirte confirmación.

> 💡 **Ejemplo**: un prompt «Asistente de informes semanales»:
> - **Nombre**: Asistente de informes semanales
> - **Contenido del prompt**: Eres un asistente de redacción profesional. A partir del siguiente contenido, redacta el informe semanal de esta semana con una estructura clara y destacando lo importante: [tareas completadas esta semana]
> - **Uso**: convierte una lista de tareas en un informe semanal estructurado
> - **Notas**: lo uso los lunes por la mañana

## Editar un prompt

En la vista Mi colección, pulsa el botón de edición (lápiz) de la tarjeta del prompt que creaste para abrir la ventana «Editar prompt», donde puedes:

- Cambiar nombre, contenido, uso y notas
- Para que el prompt sea privado, desactiva **Publicar en la comunidad**.
- Pulsar «Guardar» para actualizar

Si el prompt ya está compartido públicamente, los cambios se reflejan también en la comunidad.

![Interfaz de edición de prompts](/img/docs/user-prompts-edit.png)

En el móvil puedes desplazarte por los campos con el teclado abierto. El botón de envío sigue visible abajo.

![En el móvil puedes desplazarte por los campos con el teclado abierto. El botón de envío sigue visible abajo.](/img/docs/user-prompts-mobile.png)

Al cambiar de campo u ocultar el teclado del móvil, el formulario conserva tu posición. Pulsa el número de caracteres para mostrar u ocultar los detalles.

Mientras se guarda el prompt, no puedes cambiar su contenido ni su visibilidad. Si falla el guardado, se conservan ambos para que puedas editarlos y volver a intentarlo.

![Guardando el prompt](/img/docs/user-prompts-saving.png)

## Eliminar un prompt

En la vista Mi colección, pulsa el botón de eliminar (papelera) de la tarjeta del prompt que creaste y confirma. La eliminación no se puede deshacer, así que actúa con cuidado.

## Compartir con la comunidad

La opción **Publicar en la comunidad** controla quién puede ver el prompt.

- **Activado (predeterminado)**: el prompt aparece en la página de [prompts de la comunidad](./community); otras personas pueden verlo, votarlo y guardarlo
- **Desactivado**: prompt privado, solo visible para ti; junto al título de la tarjeta aparece un icono de candado

Puedes cambiar el estado de compartición cuando quieras. Los prompts públicos acumulan votos positivos y cuentan para tu [nivel](./account#mi-nivel).

## Variables dentro del prompt

En el contenido del prompt, encierra entre corchetes las partes que el usuario debe completar, por ejemplo `[tema]` y `[público objetivo]`:

- La página de detalles las convierte en campos «Rellenar variables»; tras completarlos puedes copiar el resultado final
- Conviene que los nombres de variable sean cortos y claros para que el usuario los entienda

## Exportar copia de seguridad

1. Entra en «Mi Cuenta» → «Gestión de datos»
2. Pulsa el botón «**Exportar**»
3. El sistema genera el archivo JSON y lo descarga automáticamente

La exportación incluye:

- Nombre, contenido, uso, notas y estado de compartición de los prompts
- Tus favoritos (favoritos de prompts seleccionados + favoritos de la comunidad)
- El orden de los favoritos y las etiquetas personalizadas (se guardan como campos de copia de seguridad)

Conviene exportar una copia de seguridad periódicamente para evitar perder datos.

## Importar prompts

Importa prompts y favoritos desde un archivo JSON:

1. Entra en «Mi Cuenta» → «Gestión de datos»
2. Pulsa «Importar» para elegir el archivo, o arrastra el archivo JSON directamente a esa fila
3. El sistema combina los datos automáticamente:
   - **Mismo ID** que un prompt existente: si el contenido cambia se actualiza; si es idéntico se omite
   - **Sin ID**: se importa como prompt nuevo (con el estado de compartición del archivo; si falta, público)
   - **ID de otra persona**: se importa como prompt nuevo y se fuerza a privado
   - Favoritos: solo se añaden; no se sobrescriben los existentes
4. Al terminar la importación los datos se actualizan automáticamente

> La importación de la versión online solo restaura prompts y favoritos; los campos de orden y etiquetas personalizadas del archivo exportado sirven únicamente como copia de seguridad y no sobrescriben tu orden ni tu sistema de etiquetas actuales.

### Trabajo en equipo

Flujo recomendado para compartir prompts dentro de un equipo:

1. **Filtrar y compartir**: tras exportar, borra a mano los favoritos que no quieras compartir o conserva solo los prompts que se van a compartir, y envía el archivo a los miembros del equipo
2. **Importar**: cada miembro lo importa en «Mi Cuenta → Gestión de datos»; los prompts con ID de otra persona se convierten automáticamente en privados y los datos de cada miembro no se mezclan
3. Revisa la visibilidad antes de importar. Para mantener privados los prompts sin ID, indica `"share": false`.

## Documentación relacionada

- [Mi colección](./my-collection) - Favoritos y gestión de etiquetas
- [Prompts de la comunidad](./community) - Compartir y votar
- [Gestión de cuenta](./account) - Inicio de sesión, nivel y gestión de datos
