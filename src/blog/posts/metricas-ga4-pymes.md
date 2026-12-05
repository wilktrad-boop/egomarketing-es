---
title: "GA4 para pymes: las métricas e informes que sí merece la pena mirar"
excerpt: "Google Analytics 4 ofrece cientos de métricas, pero una pyme necesita pocas. Te explicamos cuáles mirar, qué errores de configuración falsean los datos y cómo afecta el modo de consentimiento en la UE."
metaTitle: "GA4 para pymes: las métricas que sí merece la pena mirar"
metaDescription: "Qué métricas e informes de GA4 mirar en una pyme, los errores de configuración más comunes y cómo afecta el modo de consentimiento v2 a tus datos en la UE."
date: 2026-12-05
pageType: post
readTime: "8 min de lectura"
---

Google Analytics 4 tiene un problema para las empresas pequeñas: mide muchísimas cosas y no te dice cuáles importan. El resultado habitual es una propiedad instalada que nadie abre, o un informe mensual lleno de gráficos que no ayudan a decidir nada.

En este artículo te explicamos qué revisar antes de fiarte de los datos, qué métricas e informes merecen tu tiempo y por qué en Europa tus números nunca van a cuadrar del todo.

## Antes de mirar nada: errores de configuración que falsean los datos

Si alguno de estos puntos falla, cualquier análisis posterior parte de una base equivocada. Revísalos una vez y apúntalo.

### Conservación de datos en el mínimo

En una propiedad estándar puedes conservar los datos a nivel de usuario y de evento durante [2 o 14 meses](https://support.google.com/analytics/answer/7667196?hl=es). Este ajuste no afecta a los informes estándar, sino a las exploraciones y a los informes de embudo. Si lo dejas en 2 meses, no podrás comparar un embudo con el del año anterior. Cuando aumentas el periodo, se aplica también a los datos ya recogidos, así que cuanto antes lo cambies, mejor. Lo encontrarás en el apartado de conservación de datos del panel de administración.

### Tu propio tráfico mezclado con el de los clientes

Tú, tus empleados y quien te hace la web visitáis la página a diario. GA4 permite [definir el tráfico interno por IP y excluirlo con un filtro de datos](https://support.google.com/analytics/answer/10104470?hl=es). Hay que tener en cuenta tres cosas: el filtro conviene dejarlo primero en estado de prueba para comprobar que funciona, una vez activo sus efectos son permanentes (los datos excluidos no se procesan) y puede tardar entre 24 y 36 horas en aplicarse. El máximo es de 10 filtros por propiedad.

### La pasarela de pago como fuente de tráfico

Si tu tienda redirige a una pasarela externa y el cliente vuelve a tu web después de pagar, GA4 puede atribuir la venta a ese dominio como "referencia". La opción [Identificar referencias no deseadas](https://support.google.com/analytics/answer/10327750?hl=es) sirve precisamente para eso: indicas el dominio de la pasarela y deja de aparecer como fuente de tráfico.

### Ningún evento marcado como clave

GA4 recoge eventos automáticamente, pero no sabe cuáles importan a tu negocio. Un [evento clave](https://support.google.com/analytics/answer/13965727?hl=es) es un evento que tú marcas porque mide una acción importante: un formulario enviado, una llamada desde el móvil, una compra. Antes se llamaban "conversiones" en Analytics; ahora "conversión" es el término que se usa en Google Ads, y para crearla a partir de un evento clave necesitas tener vinculada una cuenta de Ads.

### Campañas de email sin etiquetar

Si tus enlaces de newsletter no llevan parámetros UTM, esas visitas acaban repartidas entre "Directo", "Referencia" o "Sin asignar". GA4 solo las clasifica en el canal Correo si [el medio es "email", "e-mail", "e_mail" o "e mail"](https://support.google.com/analytics/answer/9756891?hl=es). Una mayúscula o un "newsletter" como medio y el canal desaparece. Si trabajas el email, nuestra [guía de email marketing](/guias/email-marketing/) explica cómo organizar las campañas.

## Las métricas que sí importan

### Porcentaje de interacciones

Es la métrica que sustituye en la práctica al antiguo porcentaje de rebote. Según la [ayuda de Analytics](https://support.google.com/analytics/answer/12195621?hl=es), una sesión con interacción es la que cumple al menos una de estas condiciones: dura más de 10 segundos, tiene un evento clave o incluye 2 o más vistas de página. El porcentaje de interacciones es la proporción de sesiones que cumplen alguna de ellas, y el porcentaje de rebote en GA4 es justo lo contrario.

Úsala para comparar canales o páginas entre sí, no como nota absoluta. Una página de contacto donde el usuario copia el teléfono y se va puede tener pocas interacciones y estar cumpliendo su función.

### Eventos clave por canal

La pregunta que más importa a una pyme es de dónde vienen los contactos y las ventas, no de dónde viene el tráfico. Cruzar eventos clave con el canal de adquisición te dice si el SEO, el email o los anuncios generan negocio o solo visitas.

### Usuarios y sesiones, con contexto

Sirven para ver tendencias. Por sí solos dicen poco, y en la UE, como veremos, están condicionados por el consentimiento.

| Métrica | Qué te dice | Cuándo actuar |
|---|---|---|
| Porcentaje de interacciones | Si la visita hace algo más que entrar y salir | Cuando un canal o página está muy por debajo de la media de tu web |
| Eventos clave | Cuántas acciones de negocio se producen | Cuando caen sin que haya caído el tráfico |
| Eventos clave por canal | Qué canal genera negocio | Antes de repartir el presupuesto del trimestre |
| Sesiones por canal | De dónde llega el tráfico | Cuando un canal sube o baja de forma brusca |

## Los informes que conviene abrir cada mes

**Adquisición de tráfico.** Muestra las sesiones por grupo de canales predeterminado. Fíjate en el canal "Asistente de IA", que agrupa visitas desde herramientas como ChatGPT o Gemini. Ojo: las visitas desde AI Overviews y el Modo IA de Google no entran ahí, sino en búsqueda orgánica. Lo explicamos en nuestro análisis sobre [AI Overviews y el SEO de las pymes](/blog/ai-overviews-seo-pymes/).

**Páginas de destino.** Te dice por qué páginas entra la gente y qué hace después. Es el informe más útil para decidir qué contenidos mejorar.

**Eventos clave.** Cuántos se producen, en qué páginas y desde qué canales.

**Exploraciones.** El informe de embudo es la herramienta adecuada para ver dónde se pierde la gente entre la ficha de producto y la compra, o entre la página de servicio y el formulario. Recuerda que depende del ajuste de conservación de datos.

Si inviertes en publicidad, cruza los eventos clave con el gasto. Nuestra [calculadora de ROI de marketing](/herramientas/calculadora-roi-marketing/) te ayuda a hacer la cuenta.

## Modo de consentimiento v2: por qué en la UE los datos no cuadran

### Por qué GA4 necesita casi siempre el banner de cookies

En España, el artículo 22.2 de la LSSI exige consentimiento para instalar cookies salvo excepciones. La AEPD admite en su [guía de cookies para herramientas de medición de audiencia](https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf) (enero de 2024) que algunas cookies analíticas queden exentas, pero con condiciones estrictas: finalidad limitada a medir la audiencia en nombre exclusivo del editor, sin cruzar los datos con otros tratamientos ni transmitirlos a terceros. La guía señala expresamente que quedan fuera los servicios que declaran reutilizar los datos para otras finalidades. Si dudas sobre tu caso, consúltalo con quien te asesore en protección de datos, pero lo habitual es que GA4 se cargue condicionado al consentimiento.

### Qué es el modo de consentimiento

Es el mecanismo que comunica a las etiquetas de Google lo que el usuario ha elegido en tu banner. Tiene [varios tipos de consentimiento](https://developers.google.com/tag-platform/security/concepts/consent-mode); los que más afectan a una pyme son:

- `analytics_storage`: cookies de analítica.
- `ad_storage`: cookies de publicidad.
- `ad_user_data`: envío de datos de usuario a Google con fines publicitarios.
- `ad_personalization`: publicidad personalizada.

Los dos últimos son los que se añadieron con la llamada versión 2. Google exige [obtener el consentimiento de los usuarios del Espacio Económico Europeo](https://support.google.com/google-ads/answer/13695607?hl=es) para la medición y la personalización publicitaria, y avisa de que sin modo de consentimiento puede no verificar esas elecciones y perderse datos.

### Básico o avanzado

Según la [ayuda de Analytics](https://support.google.com/analytics/answer/9976101?hl=es):

- **Implementación básica:** las etiquetas no se cargan hasta que el usuario acepta. Si rechaza, no se recoge nada.
- **Implementación avanzada:** las etiquetas se cargan antes del banner y, si el usuario rechaza, envían "pings" sin cookies que Google usa para modelar los datos que faltan.

La modelización de comportamiento en GA4 solo está disponible con la implementación avanzada, y además tiene [umbrales mínimos](https://support.google.com/analytics/answer/11161109?hl=es): al menos 1.000 eventos diarios con `analytics_storage` denegado durante 7 días, y al menos 1.000 usuarios diarios con consentimiento concedido en 7 de los últimos 28 días. Muchas webs de pymes no llegan a esas cifras, así que en la práctica las visitas que rechazan cookies simplemente no aparecen en tus informes.

### Cómo comprobar que funciona

En GA4, ve a *Administrar > Recogida y modificación de datos > Configuración del consentimiento*. Allí verás el [porcentaje de tráfico procedente del EEE y si Analytics recibe las señales de consentimiento](https://support.google.com/analytics/answer/14275483?hl=es) para medición publicitaria (`ad_user_data`) y personalización (`ad_personalization`). Los avisos pueden tardar entre 48 y 72 horas en actualizarse.

Un cambio reciente: según la ayuda de Analytics, desde el 15 de junio de 2026 el modo de consentimiento es el único control sobre la recogida de cookies e identificadores de Google Ads a través de la etiqueta de Analytics. Antes también intervenía el ajuste de Google Signals.

### Qué significa para tus decisiones

GA4 en Europa infravalora el tráfico real. No compares sus cifras de ventas con las de tu tienda o tu CRM esperando que coincidan: usa GA4 para ver tendencias y proporciones (qué canal crece, qué página convierte mejor) y tus sistemas internos para las cifras absolutas.

## Una rutina mensual de 30 minutos

1. Adquisición de tráfico: compara sesiones y eventos clave por canal con el mes anterior.
2. Páginas de destino: anota las tres con más entradas y las tres con peor porcentaje de interacciones.
3. Eventos clave: comprueba que siguen registrándose (un cambio en la web puede romper un formulario sin que nadie lo note).
4. Configuración del consentimiento: revisa que no haya avisos nuevos.
5. Cruza los eventos clave con tus ventas o contactos reales del mes.

## Próximos pasos

- Hoy: sube la conservación de datos a 14 meses y crea el filtro de tráfico interno en modo de prueba.
- Esta semana: marca como eventos clave las dos o tres acciones que de verdad te traen clientes y etiqueta con UTM los enlaces de tu próxima newsletter.
- Este mes: revisa con quien gestiona tu web si el modo de consentimiento está en implementación básica o avanzada y comprueba las señales en GA4.
- Si haces campañas de pago, revisa también qué conversiones importas a Google Ads; te lo contamos en [cuánto cuesta Google Ads en España](/blog/cuanto-cuesta-google-ads-espana/).
