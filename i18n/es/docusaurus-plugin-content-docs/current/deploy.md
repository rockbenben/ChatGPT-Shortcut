---
sidebar_label: Despliegue del proyecto
title: Guía de despliegue de AI Short | Configuración de Vercel/Docker en un clic
description: Despliega rápido el proyecto de prompts AI Short. Compatible con Vercel, Cloudflare y Docker, con configuración personalizada y actualización automática.
---

# Despliegue del proyecto

> **A quién va dirigido**: desarrolladores que quieren autodesplegar o personalizar AiShort. Para el uso normal basta con [aishort.top](https://www.aishort.top); no hace falta leer este artículo.

## Elige la forma de despliegue

Primero elige una forma de despliegue según tus necesidades:

| Forma                                      | Backend                        | Descripción                                                                                                                                                      |
| ------------------------------------------ | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Despliegue estándar** (predeterminado)   | Reutiliza el backend compartido oficial | Tras hacer fork puedes personalizar el nombre, la descripción y los prompts del sitio (ver [Configuración y personalización](./deploy/configuration)); inicio de sesión, favoritos, comunidad y sincronización listos de fábrica |
| **Versión de despliegue offline**          | Sin backend; datos en el navegador | Intranets corporativas, redes gubernamentales y otros entornos sin internet; no requiere cuenta                                                                |
| **Autodespliegue completo con backend**    | Backend propio independiente   | Necesita un sistema de cuentas propio, control total de los datos y una comunidad privada                                                                       |

Para las dos primeras basta con seguir este artículo. Para la tercera, como el servicio backend no es de código abierto, [escribe al desarrollador](mailto:qingwhat@gmail.com) explicando brevemente tu caso de uso y su escala para obtener un plan de despliegue y soporte.

## Documentación de despliegue

Dividida según el flujo de despliegue; consulta la que necesites:

- **[Despliegue estándar](./deploy/standard)** — reutiliza el backend compartido oficial y admite construcción local, Vercel, Cloudflare Pages y Docker.
- **[Versión de despliegue offline](./deploy/offline)** — solución offline para intranets corporativas, redes gubernamentales y otros entornos sin acceso a internet; sin backend ni cuenta.
- **[Configuración y personalización](./deploy/configuration)** — cambia el título, la descripción y los prompts del sitio, y conecta un backend propio.
- **[Activar la sincronización de actualizaciones](./deploy/sync-updates)** — haz que tu fork siga automáticamente al proyecto original para no quedarte atrás en funciones.
