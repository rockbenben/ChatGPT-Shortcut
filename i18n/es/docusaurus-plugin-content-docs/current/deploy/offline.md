---
sidebar_label: Versión offline (intranet corporativa)
title: Despliegue offline de AI Short | Intranet corporativa sin servidor externo
description: La versión offline de AI Short está pensada para empresas y equipos sin acceso a internet. Sin servidor backend ni registro, con los datos guardados en el navegador y lista para usar.
---

# Versión de despliegue offline

> **A quién va dirigido**: administradores de TI o responsables técnicos encargados del despliegue. Los usuarios normales solo tienen que abrir la dirección de la intranet que les indique el administrador; no necesitan leer esto.

**Caso de uso**: entornos que no pueden o no quieren acceder a internet, como intranets corporativas, redes gubernamentales, entornos clasificados o redes de campus.

Sin backend y sin registro: todos los datos se guardan en el navegador. Una vez desplegada, el equipo de la intranet abre el navegador y la usa directamente.

## Cómo la usa el equipo

La versión offline es un sitio web puramente estático. Tras desplegarla en un servidor de la intranet, los miembros acceden a la dirección interna desde el navegador:

1. **El administrador** despliega la versión offline en un servidor de la intranet (p. ej. `http://192.168.1.100:3000`)
2. **Los miembros del equipo** abren esa dirección en el navegador y ya pueden navegar, buscar y copiar prompts
3. Los **favoritos y prompts propios de cada persona se guardan en su propio navegador**, sin afectarse entre sí
4. No hace falta cuenta ni instalar nada: se abre y se usa

![Arquitectura de datos de la versión offline: un servidor de la intranet aloja la biblioteca de prompts compartida y de solo lectura; los favoritos, prompts, orden y etiquetas de cada usuario se guardan en el localStorage de su navegador, de forma independiente y sin cuenta](/img/docs/offline-architecture.svg)

:::tip[Aviso]

La biblioteca de prompts (prompts seleccionados) es un dato estático empaquetado en el build: todos los usuarios ven el mismo contenido. Los favoritos, los prompts propios, el orden y las etiquetas de cada usuario se guardan en el localStorage de su navegador, de forma independiente.

:::

## Diferencias con la versión online

| Función | Versión online | Versión offline |
| ---- | ------ | ------ |
| Navegar, buscar y filtrar prompts | ✅ | ✅ |
| Copiar prompts / rellenar variables | ✅ | ✅ |
| Gestión de favoritos | Almacenamiento en servidor | Almacenamiento local en el navegador |
| Prompts personalizados | Almacenamiento en servidor | Almacenamiento local en el navegador |
| Mi colección (orden arrastrando, etiquetas de 11 colores) | ✅ | ✅ |
| Página Mi Cuenta (alias, nivel y gestión de datos locales) | ✅ | ✅ (sin contraseña ni inicio de sesión) |
| Sistema de niveles (L00–L09) | ✅ | ✅ |
| Soporte multilingüe (18 idiomas) | ✅ | ✅ |
| Importar / exportar datos | ✅ | ✅ (formato compatible) |
| Página de detalles del prompt | ✅ | ✅ (datos estáticos, sin comentarios) |
| Registro / inicio de sesión | ✅ | ❌ (no se necesita cuenta) |
| Lista y votación de prompts de la comunidad | ✅ | ❌ (la página de lista indica que solo está disponible online) |
| Comentarios, debate y respuestas de IA | ✅ | ❌ |

## Almacenamiento de datos

Los datos de cada usuario se guardan en el localStorage de **su propio navegador**, sin relación con el servidor:

| Dato | Clave de almacenamiento | Descripción |
| ---- | ------ | ---- |
| Lista de favoritos | `local_favorites` | Array de ID de los prompts favoritos |
| Prompts propios | `local_user_prompts` | Datos de los prompts creados por el usuario |
| Orden | `local_myspace_order` | Orden de las tarjetas en Mi colección |
| Etiquetas personalizadas | `local_custom_tags` | Definiciones de etiquetas y sus asignaciones |
| Alias local | `local_display_name` | Nombre de usuario que se muestra en Mi Cuenta |

:::caution[Atención]

- El almacenamiento local del navegador tiene un límite de unos 5 MB, suficiente para el uso diario.
- Borrar los datos del navegador hace perder los datos personales: conviene hacer copias periódicas con «Mi Cuenta → Gestión de datos → Exportar datos».
- Si cambias de ordenador o de navegador tendrás que volver a importar los datos.
- **El «Borrar caché» de la versión offline elimina permanentemente todos los datos de este navegador** (favoritos, prompts, etiquetas, orden y alias) y no se pueden recuperar. Su significado difiere del «Borrar caché» de la versión online, que solo resincroniza. Haz una exportación de seguridad antes de usarlo.

:::

## Despliegue

La versión offline se basa en la rama `offline`. Una vez que el administrador la despliega, los miembros del equipo pueden usarla sin hacer nada.

### Despliegue con Docker (recomendado)

La forma más sencilla: un solo comando para ejecutarla en un servidor de la intranet:

```bash
# usar la imagen offline precompilada
docker run -d -p 3000:3000 --name aishort-offline ghcr.io/rockbenben/chatgpt-shortcut:offline

# o usar Docker Hub
docker run -d -p 3000:3000 --name aishort-offline rockben/chatgpt-shortcut:offline
```

Tras el despliegue, el equipo accede a `http://<IP del servidor>:3000`.

Con `docker-compose`:

```yml
services:
  aishort-offline:
    container_name: aishort-offline
    image: ghcr.io/rockbenben/chatgpt-shortcut:offline
    ports:
      - "3000:3000"
    restart: unless-stopped
```

### Construcción desde el código fuente

Si necesitas personalizar el contenido de los prompts o cambiar la configuración:

```bash
# clonar la rama offline
git clone -b offline https://github.com/rockbenben/ChatGPT-Shortcut.git
cd ChatGPT-Shortcut

# instalar dependencias
yarn

# desarrollo local
yarn start

# compilar una sola versión de idioma (chino)
yarn build --locale zh-Hans

# compilar todos los idiomas
yarn build
```

El artefacto queda en el directorio `build/` y puede desplegarse en cualquier servidor de archivos estático (Nginx, Apache, Caddy, etc.). La rama offline no incluye el paso de obtención de la comunidad, así que el build no necesita internet.

### Ejemplo de configuración de Nginx

```nginx
server {
    listen 3000;
    server_name _;
    root /path/to/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Despliegue en plataformas

Para desplegar en plataformas como Vercel o Cloudflare Pages basta con elegir la rama `offline`; los demás pasos son los mismos que en la versión online (ver [Despliegue del proyecto](../deploy)).

## Página Mi Cuenta

La versión offline no tiene sistema de cuentas, pero conserva la página «Mi Cuenta» para gestionar el perfil local y las copias de seguridad:

- **Perfil local**: muestra el alias (editable con un clic); no hay contraseña, inicio de sesión ni cierre de sesión, y el correo está vacío
- **Tarjeta de nivel**: calcula el nivel según el número de prompts **compartidos públicamente** en local, con las mismas reglas que la versión online
- **Gestión de datos**: exportar, importar y borrar los datos locales

## Importar y exportar datos

### Exportar

Entra en «Mi Cuenta → Gestión de datos → Exportar datos» para exportar tus favoritos y prompts propios a un archivo JSON. El archivo incluye prompts, favoritos, orden, etiquetas personalizadas y la asignación de etiquetas.

### Importar

Admite archivos JSON con los siguientes formatos:

- **Copia de seguridad exportada en este equipo**: restaura los prompts por ID en su sitio (también los que se hayan modificado) y recupera por completo los favoritos, el orden, las definiciones de etiquetas y la asignación de etiquetas
- **Archivos de otras fuentes** (incluidas exportaciones de la versión online, de una versión offline antigua o archivos compartidos por otra persona):
  - Prompts de usuario → se combinan deduplicando por título; las entradas con el mismo nombre no sobrescriben el contenido que ya existe en el equipo
  - Favoritos de prompts seleccionados (card) → se combinan con los favoritos locales
  - Favoritos de la comunidad (community) → se convierten automáticamente en prompts propios locales y se mantienen privados
  - Orden de MySpace → se restaura en local
  - Etiquetas personalizadas → se añaden combinándolas (sin sobrescribir las existentes)

### Migrar desde la versión online

1. En la página «Mi Cuenta» de la versión online (aishort.top), exporta los datos
2. En la «Mi Cuenta → Gestión de datos» de la versión offline, importa ese archivo JSON
3. Los favoritos de la comunidad se convierten automáticamente en prompts locales; los favoritos de prompts seleccionados se sincronizan con normalidad

## Preguntas frecuentes

### ¿Cómo usa el equipo la versión offline después del despliegue?

Una vez que el administrador la despliega en un servidor de la intranet, basta con comunicar la dirección de acceso al equipo (p. ej. `http://192.168.1.100:3000`). Cada persona la abre en el navegador, sin instalar nada ni registrarse.

### ¿Los datos de cada persona se afectan entre sí?

No. Los favoritos y prompts propios de cada persona se guardan en el localStorage de su propio navegador y son totalmente independientes. En el servidor solo está la biblioteca de prompts compartida (de solo lectura).

### ¿Se pueden perder los datos?

Estas operaciones hacen perder los datos personales:

- Borrar los datos o la caché del navegador
- Navegar en modo privado o incógnito
- Cambiar de ordenador o de navegador
- Pulsar «Borrar toda la caché» en «Mi Cuenta → Gestión de datos» (en la versión offline elimina directamente todos los datos locales)

Conviene hacer copias periódicas de los datos importantes con «Mi Cuenta → Gestión de datos → Exportar datos» en un archivo JSON.

### ¿Se pueden compartir los prompts propios dentro del equipo?

Sí. Basta con que una persona exporte el archivo JSON y los demás lo importen en «Mi Cuenta → Gestión de datos → Importar datos»; se deduplica automáticamente por título y los prompts del archivo de otra persona no sobrescriben las entradas con el mismo nombre que ya tengas.

### ¿Cómo se actualiza la biblioteca de prompts?

La biblioteca de prompts es un dato estático empaquetado en el build. Para actualizarla:

1. El administrador obtiene el último código de la rama `offline`
2. Vuelve a compilar y desplegar (o descarga la imagen Docker más reciente)
3. Los miembros actualizan el navegador y ven el contenido nuevo (sus datos personales no se ven afectados)

### ¿El formato de datos de la versión offline es compatible con el de la online?

Sí. El JSON exportado se puede importar en ambas versiones. Los ID de los prompts son distintos (la versión online usa el ID del servidor y la offline un ID de marca de tiempo), pero al importar se deduplica por título y no hay conflictos; las copias de seguridad de la propia versión offline se restauran por ID tal cual.
