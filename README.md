# J.A.R.V.I.S · MK VII HUD

Asistente personal por voz en español inspirado en Iron Man, contenido en un único archivo HTML (`index.html`).

## Características

- **Diseño HUD Reactor Arc**: anillos concéntricos vectoriales contrarrotativos, 10 segmentos tipo reactor, cambio dinámico de color por estado (`standby`, `listening`, `thinking`, `speaking`, `error`), reloj y clima en tiempo real.
- **Visualizador de audio radial (`<canvas>`)**: reacciona al micrófono real (`AnalyserNode`) y genera ondas armónicas al procesar o hablar.
- **Escucha activa *"Oye Jarvis"***: detección en segundo plano que pausa mientras Jarvis responde para no activarse solo.
- **Modo manos libres**: vuelve a escuchar automáticamente tras responder hasta que digas *"para"*, *"silencio"* o *"desactiva manos libres"*.
- **Activación rápida**: botón del núcleo, barra espaciadora o **doble palmada** (con umbral configurable).
- **Órdenes locales sin login de Puter**: hora, fecha, clima (**Open-Meteo**, sin API key), recordatorios y temporizadores persistentes (`localStorage` con cuenta atrás y sonido), apertura/cierre de pestañas y lectura local de correos/mensajes.
- **Gmail OAuth**: lee tus últimos correos y crea borradores de respuesta usando **voz local** del navegador (sin enviar correos privados a Puter).
- **WhatsApp**: abre chats con mensaje y número opcional, rastrea la pestaña para poder cerrarla por voz e incluye un **lector local de mensajes** (portapapeles o texto pegado, sin enviarlo a terceros).
- **Conversación libre con IA**: usa Puter (`puter.ai.chat` y voz neural `es-ES` con respaldo de voz masculina local del navegador).
- **Historial y comandos escritos**: panel de registro con marcas de tiempo y barra de texto para escribir órdenes silenciosamente.

## Ejemplos de comandos de voz

| Categoría | Ejemplos |
| --- | --- |
| **Control** | `"Oye Jarvis"`, `"Activa manos libres"`, `"Para"` / `"Silencio"`, `"Limpia el historial"`, `"Oculta el registro"`, `"Oculta los sistemas"`, `"Solo reactor"`, `"Muestra todo"` |
| **Hora / Fecha / Clima** | `"¿Qué hora es?"`, `"¿Qué fecha es hoy?"`, `"¿Qué tiempo hace en Madrid?"` |
| **Recordatorios** | `"Pon un temporizador de 5 minutos"`, `"Recuérdame a las 18:30 llamar a mamá"`, `"Recuerda comprar leche"`, `"Lee mis recordatorios"`, `"Borra el recordatorio 1"` |
| **Gmail** | `"Lee mis correos"`, `"Responde al correo 1 diciendo gracias"` |
| **WhatsApp** | `"Abre WhatsApp"`, `"Cierra WhatsApp"`, `"Manda un WhatsApp al 600123456 diciendo llego en 10 minutos"`, `"Lee el último mensaje de WhatsApp"` |
| **Web y búsqueda** | `"Abre YouTube"`, `"Busca en el correo facturas"`, `"Busca recetas rápidas"`, `"Cierra"` |

## Uso local

Sirve el proyecto con un servidor HTTP local para que funcionen correctamente los permisos de micrófono, portapapeles y Gmail OAuth (recomendado Chrome o Edge):

```bash
python3 -m http.server 8000
```

Después abre `http://localhost:8000`.

## Publicación en GitHub Pages

1. En el repositorio, ve a **Settings → Pages**.
2. Selecciona la rama **`main`** y la carpeta **`/ (root)`**, y pulsa **Save**.
3. En unos minutos estará disponible por HTTPS en `https://TU_USUARIO.github.io/jarvis-hud/`.
4. Si usas Gmail, añade `https://TU_USUARIO.github.io` en **Orígenes de JavaScript autorizados** dentro de Google Cloud Console.

> **Nota sobre privacidad y WhatsApp**: por seguridad del navegador, una web no puede leer mensajes privados directamente desde `web.whatsapp.com`. El botón **Leer WhatsApp** lee únicamente lo que copies o pegues usando la voz local del navegador.
