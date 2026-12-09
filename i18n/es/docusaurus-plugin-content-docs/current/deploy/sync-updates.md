---
sidebar_label: Activar la sincronización de actualizaciones
title: Sincronización de AI Short | Haz que tu fork siga al proyecto original
description: Haz que tu fork de AI Short siga las actualizaciones del proyecto original. Resuelve el problema de que Vercel no avise de las novedades con Sync fork de GitHub o con una fusión manual.
---

# Activar la sincronización de actualizaciones

Al desplegar con un clic en Vercel, Vercel **crea un repositorio nuevo** en lugar de hacer fork, por lo que no detecta las actualizaciones del proyecto original y el sitio se queda en una versión antigua. La solución es hacer fork primero e importar después ese fork en Vercel:

1. En la página del proyecto en GitHub, pulsa el botón **Fork** de la esquina superior derecha
2. Abre la [página de nuevo proyecto de Vercel](https://vercel.com/new), selecciona el repositorio que acabas de forkear en Import Git Repository y despliega
3. A partir de ahí, cada vez que sincronices el proyecto original, Vercel reconstruirá automáticamente

## Sincronizar el código del proyecto original

### Opción 1: sincronizar desde la página de GitHub (recomendado)

1. Abre la página del repositorio de tu fork
2. Encima de la rama, pulsa **Sync fork**
3. Pulsa **Update branch**

Tras la sincronización, Vercel lanzará automáticamente un despliegue. Es una función nativa de GitHub y no hace falta configurar Actions.

### Opción 2: fusión manual en local

```bash
# añadir el repositorio original (solo una vez)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# obtener las actualizaciones del proyecto original
git fetch upstream

# fusionar en tu rama (elige main o speedup/data-retrieval según tu rama de despliegue)
git checkout main
git merge upstream/main

# subir a tu fork
git push origin main
```

También puedes consultar la [documentación de GitHub sobre cómo sincronizar un fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork).

## Notas

- **Elección de rama**: `main` es la base del código abierto (sin anuncios ni estadísticas), `speedup/data-retrieval` es la rama de despliegue online y la versión offline usa `offline`. Sincroniza la rama que corresponda a tu forma de despliegue.
- **Concentra tus personalizaciones**: si cambias el título del sitio, los prompts o la configuración, al sincronizar el proyecto original pueden aparecer conflictos. Guarda tus cambios personalizados en commits separados y, ante un conflicto, quédate con tus propios cambios.
- **No sincronices `gh-pages`**: es la rama de artefactos de despliegue y la actualiza Actions automáticamente.
- Dale Star / Watch al proyecto para enterarte a tiempo de las nuevas funciones.
