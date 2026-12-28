---
sidebar_label: Gestión de cuenta
title: Gestión de cuenta de AI Short | Inicio de sesión con Google y sin contraseña
description: Inicia sesión con Google en un clic o con enlace de correo sin contraseña para acceder a tus favoritos. Conoce el progreso de nivel, la gestión de datos y la seguridad de tu cuenta.
---

# Gestión de cuenta

AiShort se puede usar sin iniciar sesión, pero **con la sesión iniciada** puedes guardar los prompts que te gustan, crear los tuyos, compartirlos con la comunidad y sincronizarlos entre dispositivos. A continuación se explican el inicio de sesión, el registro, la página de la cuenta y la gestión de datos.

## Métodos de inicio de sesión

Pulsa «**Iniciar sesión**» en la parte superior de la página de inicio para abrir la ventana de inicio de sesión. Ofrece dos modos y, además, el inicio de sesión con Google en un clic.

### Inicio de sesión con contraseña

Inicia sesión con tu **nombre de usuario o correo registrado** junto con tu contraseña. Si olvidaste la contraseña, pulsa «Olvidé mi contraseña» debajo del campo.

Al cambiar de método de inicio de sesión se conserva el nombre de usuario o correo introducido. Para restablecer la contraseña necesitas una dirección de correo válida registrada.

### Inicio de sesión sin contraseña

1. Cambia a «**Por correo**» e introduce tu correo registrado (también admite nombre de usuario)
2. Pulsa «**Obtener enlace de inicio de sesión**»: el enlace se envía a tu correo
3. Abre el enlace del correo para iniciar sesión

No hay contraseña que recordar, ideal si no inicias sesión a menudo. El enlace caduca, así que ábrelo cuanto antes.

### Inicio de sesión con Google

Pulsa el botón de Google al pie de la ventana de inicio de sesión y completa la autorización en la ventana que se abre. La primera vez se crea la cuenta automáticamente.

![](/img/docs/account-login.png)

## Registrar una cuenta

1. En la ventana de inicio de sesión, pulsa «**Regístrate ahora**» para cambiar al registro
2. Completa nombre de usuario, correo y contraseña, y marca que aceptas los «Términos de servicio» y la «Política de privacidad»
3. Pulsa «Registrarse»; si todo va bien, la sesión se inicia automáticamente

![](/img/docs/account-register.png)

## Página Mi Cuenta

Con la sesión iniciada, pulsa el menú de ajustes de la página de inicio → «**Mi Cuenta**» para entrar en la página de la cuenta (también puedes abrir `/user` directamente). La página se divide en tres partes:

- **Tarjeta de cuenta**: avatar (inicial del nombre de usuario), nombre de usuario, correo y tipo de cuenta (cuenta de Google / cuenta de correo)
- **Tarjeta de nivel**: nivel actual, progreso de subida y pista sobre el siguiente nivel
- **Estadísticas**: mis prompts, compartidos, favoritos, etiquetas personalizadas y un acceso rápido a «Mi colección»

Debajo están las tarjetas «Gestión de datos» y «Configuración de seguridad».

![Página Mi Cuenta](/img/docs/account-profile.png)

### Cambiar el nombre de usuario

Pulsa el icono de edición junto al nombre, escribe el nuevo nombre y pulsa Intro o el botón de guardar; con Esc cancelas.

### Mi nivel

El nivel se calcula automáticamente según el **número de prompts que has compartido públicamente**. Hay 10 niveles (L0–L9, que en la página se muestran como L00–L09):

| Nivel | Nombre           | Prompts compartidos públicamente necesarios |
| ----- | ---------------- | ------------------------------------------- |
| L0    | Explorador Novato | 0                                          |
| L1    | Bronce           | 1                                           |
| L2    | Plata            | 3                                           |
| L3    | Oro              | 8                                           |
| L4    | Platino          | 18                                          |
| L5    | Diamante         | 35                                          |
| L6    | Zafiro           | 60                                          |
| L7    | Rubí             | 100                                         |
| L8    | Esmeralda        | 160                                         |
| L9    | Polvo Estelar    | 260                                         |

La tarjeta de nivel muestra tu nivel actual y el progreso «comparte N más para subir a "siguiente nivel"». Pulsa la tarjeta para abrir la ventana «Ver todos los niveles», donde puedes consultar el nombre, el requisito de desbloqueo y el progreso actual de los 10 niveles.

### Gestión de datos

- **Exportar prompts** — exporta prompts, favoritos, orden y etiquetas personalizadas a un archivo JSON (encima del botón se indica cuántos prompts y favoritos se incluyen)
- **Importar prompts** — pulsa el botón para elegir un archivo JSON o arrastra el archivo directamente a esa fila; el sistema combina los datos automáticamente (las reglas están en [Prompts personalizados → Importar prompts](./user-prompts#importar-prompts))
- **Borrar caché** — vacía la caché local del navegador y vuelve a sincronizar desde el servidor. Los favoritos y los prompts personalizados no se pierden; úsalo cuando los datos no se sincronicen o se muestren de forma anómala

### Configuración de seguridad

- **Contraseña → Editar** — abre la ventana de cambio; las cuentas de correo deben introducir primero la contraseña actual, mientras que las cuentas de Google solo definen la nueva contraseña
- **Olvidé mi contraseña** — introduce tu correo registrado, pulsa «Enviar correo de restablecimiento» y sigue el enlace del correo
- **Cerrar sesión** — cierra la sesión en este dispositivo y limpia la caché de sesión local

## Abrir la página de la cuenta sin sesión

Si accedes a `/user` sin haber iniciado sesión, la página muestra «Inicia sesión para ver tu cuenta», con un botón de inicio de sesión y un acceso para volver al inicio. Si la carga falla, se muestra «Reintentar» en lugar de disfrazar el error de página vacía.

## Documentación relacionada

- [Primeros pasos](./getting-started) - Uso básico
- [Mi colección](./my-collection) - Gestión de favoritos
- [Prompts personalizados](./user-prompts) - Crear y gestionar
