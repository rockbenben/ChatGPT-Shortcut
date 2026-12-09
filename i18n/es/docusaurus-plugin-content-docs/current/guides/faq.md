---
sidebar_label: Preguntas frecuentes
title: Preguntas frecuentes de AI Short | Uso, optimización, uso comercial y privacidad
description: ¿AiShort es gratis? ¿Funciona en todos los modelos? ¿Se puede usar comercialmente? Esta guía responde a 14 preguntas frecuentes sobre uso, optimización, niveles, licencias comerciales y privacidad de datos.
---

# Preguntas frecuentes

## ¿AiShort es un generador de prompts de IA?

No. AiShort es una biblioteca de plantillas de prompts **seleccionadas y organizadas manualmente** por escenario, no una herramienta que genere prompts automáticamente con un LLM. Cada prompt está filtrado y clasificado por etiquetas: basta con copiarlo y pegarlo en cualquier herramienta de IA como ChatGPT / Claude / Gemini / DeepSeek. Si buscas una herramienta del tipo «generar el prompt automáticamente a partir de una necesidad», PromptPerfect o ChatGPT prompt generator son otro tipo de producto.

## ¿AiShort es gratis? ¿Necesito una API Key?

Completamente gratis, **sin API Key y sin registro**. Para navegar, buscar y copiar prompts no hace falta ninguna cuenta.

Tras registrarte se desbloquean los favoritos con orden arrastrando, las etiquetas personalizadas, la creación y gestión de prompts privados, el compartir y votar en la comunidad, los comentarios, la exportación de datos a JSON, el sistema de niveles y otras funciones adicionales, también gratis. Todo el código es de código abierto en [GitHub](https://github.com/rockbenben/ChatGPT-Shortcut).

Ojo: AiShort solo ofrece los prompts; **si el uso del modelo de IA que eliges cuesta dinero depende de tu proveedor de IA** (por ejemplo, la versión gratuita o de pago de ChatGPT, la facturación por API, etc.).

## ¿Cuántos prompts reúne? ¿Qué escenarios cubre?

AiShort reúne **más de 5000 prompts**, repartidos en dos bibliotecas:

- **Biblioteca seleccionada**: filtrada manualmente, clasificada en **25 etiquetas de escenario** y traducida por completo a 18 idiomas. Etiquetas cubiertas: asistente de escritura, TI/programación, artículo/informe, SEO/marketing, funciones corporativas, académico/profesorado, educación/estudiantes, idiomas/traducción, psicología/social, entrenamiento mental, herramientas de productividad, terminal/intérprete, debate/discurso, reseña/evaluación, curiosidades, enciclopedia de la vida, salud médica, asesor financiero, música y arte, filosofía/religión, texto/palabras, juegos divertidos, consultor profesional, etc.
- **[Biblioteca de la comunidad](./community)**: la gran mayoría del contenido, con aportaciones continuas de los usuarios, ordenable por popularidad o novedades y con búsqueda y filtros; sus escenarios son más específicos y amplios que los de la biblioteca seleccionada.

Si no encuentras lo que buscas en la biblioteca seleccionada, prueba otra vez en la de la comunidad.

## ¿Qué modelos de IA admite? ¿El mismo prompt sirve en varios modelos?

Los prompts de AiShort son genéricos y **funcionan en cualquier contexto en el que se pueda escribir un prompt**: no solo en páginas de chat, también en herramientas de programación como Cursor, llamadas a la API, agentes de IA, etc. Estos son los modelos conversacionales habituales:

- Internacionales: ChatGPT, Gemini, Claude, Grok
- China continental: DeepSeek, Tongyi Qianwen, Ernie Bot, Doubao, Kimi, ChatGLM, iFLYTEK Spark, Tencent Yuanbao
- Plataformas de API: OpenRouter, SiliconFlow, Groq

Encontrarás la lista completa en [Primeros pasos → Modelos de IA habituales](./getting-started#modelos-de-ia-habituales).

**Compatibilidad entre modelos**: los prompts de texto apenas dependen del modelo. En tareas genéricas como escribir, traducir, programar o responder preguntas, el mismo prompt da resultados válidos en los principales modelos de lenguaje, y cada prompt de AiShort no está vinculado a un modelo concreto por defecto. La única excepción son los prompts de generación de imágenes (Midjourney / Stable Diffusion / DALL·E), que hay que ajustar según la sintaxis de cada servicio.

## ¿Por qué los prompts están en inglés?

Los modelos de IA entienden mejor el inglés y sus respuestas son más estables. Los prompts en español también funcionan, pero al repetir varias veces el mismo prompt en español los resultados varían más. Para escenarios importantes se recomienda usar inglés.

> 💡 ¿Quieres la respuesta en español? Añade `respond in Spanish` al final del prompt.

## ¿Tengo que escribir el prompt cada vez?

**Llamadas a la API**: configura el prompt como `system prompt` y surtirá efecto automáticamente en las conversaciones siguientes.

**Versión web**: si no cambias de conversación, ChatGPT recuerda el prompt actual. Si las respuestas empiezan a desviarse, es que lo ha «olvidado»: solo tienes que volver a pegarlo.

**Truco**: guarda las conversaciones habituales como marcadores del navegador o guarda los prompts que más usas en [Mi colección](./my-collection) para abrirlos directamente la próxima vez.

## ¿Cómo elijo el prompt adecuado?

Busca en sentido inverso a lo que quieres obtener: para escribir un artículo, usa la etiqueta [`write`](/?tags=write) o [`article`](/?tags=article); para escribir código, [`code`](/?tags=code) o [`interpreter`](/?tags=interpreter); para traducir, [`language`](/?tags=language); para juegos de rol, [`games`](/?tags=games); si no conoces las etiquetas, busca directamente por palabra clave o pulsa «Más» para verlas todas. Cada tarjeta muestra la popularidad (número de copias): cuanto más copiado, más fiable suele ser el prompt.

## ¿Por qué no encuentro prompts relacionados en la búsqueda?

La búsqueda de la página de inicio cubre la **biblioteca de prompts seleccionados**; con la sesión iniciada también busca en tus favoritos y prompts personalizados. Cuando no hay resultados en la página de inicio, AiShort busca automáticamente otra vez en los [prompts de la comunidad](./community) e indica el origen de esos resultados; también puedes buscar directamente en la página de la comunidad, donde **no hace falta iniciar sesión**.

Si tampoco hay resultados en ninguno de los dos sitios, prueba con una palabra clave más corta o quita el filtro de etiquetas: con etiquetas seleccionadas, la búsqueda se limita a ellas.

## ¿Qué hago si la IA da información falsa?

A veces la IA «alucina» y produce información que parece razonable pero es incorrecta. Cómo actuar:

1. **Verifica los datos clave**: sobre todo cifras, citas y código
2. **Refina en varias rondas**: pide a la IA que revise y mejore su propia respuesta
3. **Contrasta con otras fuentes**: valida las conclusiones importantes con otros prompts u otros modelos

Un prompt adecuado reduce las alucinaciones de la IA.

## ¿Qué hago si el resultado del prompt no es el esperado?

No cambies de prompt sin más: ajusta primero por estas vías:

1. **Concreta las variables**: completa los `[marcadores de posición]` con «Rellenar variables» en la página de detalles, añade detalles como estilo, longitud, dominio o perfil del público, y copia el «contenido relleno»
2. **Pide a la IA que lo optimice**: ante una respuesta que no te convence, repregunta «hazlo más X» o «reescríbelo en estilo Y»; la IA suele acercarse al objetivo en una o dos iteraciones, y también puedes pedirle que puntúe su propia respuesta y la mejore
3. **Cambia de modelo para comparar**: prueba el mismo prompt en otro modelo (Claude / ChatGPT / Gemini / DeepSeek, etc.); cada modelo tiene sus puntos fuertes y la diferencia puede ser notable
4. **Prueba la comunidad**: en los [prompts de la comunidad](./community) puede haber una versión más adecuada, y también puedes compartir allí tus buenos prompts
5. **Danos tu opinión**: ¿has encontrado un problema o tienes una sugerencia? Escríbenos en [Comentarios](https://www.aishort.top/es/feedback)

## ¿Cómo hago una copia de seguridad de mis prompts?

1. Entra en «Mi Cuenta» → «Gestión de datos»
2. Pulsa «Exportar datos» y el sistema genera y descarga automáticamente un archivo JSON

La exportación incluye prompts, favoritos, orden y etiquetas personalizadas. Para restaurar, en «Gestión de datos» pulsa «Importar datos» o arrastra el archivo JSON (las reglas de combinación están en [Prompts personalizados → Importar prompts](./user-prompts#importar-prompts)).

> La importación de la versión online solo restaura prompts y favoritos; los campos de orden y etiquetas se conservan como copia de seguridad y no sobrescriben tu orden ni tus etiquetas actuales.

## ¿Puedo usar los prompts de AiShort en proyectos comerciales?

Sí, pero la licencia depende del caso:

1. El contenido de [Awesome ChatGPT Prompts](https://github.com/f/awesome-chatgpt-prompts) sigue la licencia **CC0 de dominio público**, sin ninguna restricción
2. El contenido propio de AiShort y las aportaciones de la comunidad usan por defecto la licencia abierta **CC BY-SA 4.0**: se permite el uso comercial, la redistribución y la adaptación, siempre que se mantenga la atribución a AiShort / al autor original y se permita lo mismo a los usos derivados
3. Los **contenidos que genera la IA a partir de un prompt** se rigen por las condiciones de servicio de tu proveedor de IA (OpenAI / Anthropic / Google, etc.); en la mayoría de los casos son tuyos
4. La excepción son los poquísimos elementos cuya descripción indica expresamente «solo uso personal»

## ¿Cómo subo de nivel? ¿Para qué sirve?

El nivel se calcula automáticamente según el **número de prompts que has compartido públicamente en la comunidad**. Hay 10 niveles (L0–L9, que en la página se muestran como L00–L09), desde Explorador Novato hasta Polvo Estelar, con umbrales de 0 / 1 / 3 / 8 / 18 / 35 / 60 / 100 / 160 / 260 prompts.

- La insignia de nivel del encabezado de «Mi colección» en la página de inicio y la página [Mi Cuenta](./account#mi-nivel) muestran tu nivel actual y el progreso de subida
- El nivel es solo un logro de comunidad: no afecta al uso, los favoritos ni la exportación de prompts

## ¿Usar AiShort para copiar prompts filtra mis datos?

No. Los prompts de AiShort se empaquetan como JSON estático en los recursos del sitio y **la copia se hace en el portapapeles local de tu navegador**.

**Lo que rellenas en los marcadores entre corchetes y las respuestas que te da la IA** viajan directamente entre tú y la plataforma de IA que elijas (ChatGPT / Claude / Gemini / DeepSeek, etc.); AiShort no los ve.

Cabe aclarar: al copiar un **prompt seleccionado** se envía al backend un **evento de conteo anónimo** (POST `/cards/<id>/copy`), solo para las estadísticas de popularidad (el «número de copias» que muestra la tarjeta). **Solo se envía el ID de la tarjeta**: no incluye el contenido que rellenas, ni datos personales, ni se vincula a tu identidad. Las copias de prompts de la comunidad no se cuentan.

**Con la cuenta iniciada**, la lista de favoritos, los prompts personalizados y las aportaciones a la comunidad se sincronizan con el backend para la sincronización entre dispositivos y pueden exportarse a JSON cuando quieras.

El sitio online también registra de forma anónima el origen de las visitas (por ejemplo, desde qué servicios de IA llegan) y el número de visitas de página para mejorar el producto, no para identificar a personas. La extensión de navegador guarda las preferencias y el estado de sesión en el almacenamiento local de la extensión y no lee el contenido de las páginas que visitas. Más detalles en la [Política de privacidad](../privacy-policy).

## Documentación relacionada

- [Primeros pasos](./getting-started) - Uso básico
- [Mi colección](./my-collection) - Favoritos y gestión de etiquetas
- [Prompts de la comunidad](./community) - Descubrir y compartir
- [Gestión de cuenta](./account) - Inicio de sesión, nivel y gestión de datos
