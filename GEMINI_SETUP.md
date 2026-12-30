# JARVIS — Gemini Worker

Esta rama cambia la conversación general de Puter a Gemini. Los comandos locales y la interfaz se mantienen. La voz continúa usando la voz disponible en el navegador; esta modificación no recupera la voz neural Sergio de Puter.

## Despliegue seguro

1. Crea un proyecto de Cloudflare Worker y pega el contenido de `gemini-worker.js`.
2. En la configuración del Worker, añade estos valores:
   - **Secret** `GEMINI_API_KEY`: tu clave de Gemini. No la pongas en GitHub ni en `index.html`.
   - **Variable** `ALLOWED_ORIGIN`: el origen exacto de GitHub Pages, normalmente `https://ortaz2.github.io` (sin la ruta `/jarvis-hud`).
3. Despliega el Worker y copia su URL HTTPS.
4. En `index.html`, busca `PEGA_AQUI_LA_URL_DE_TU_WORKER` y sustitúyelo por la URL HTTPS del Worker, sin añadir `/api/chat`.
5. Publica los cambios de esta rama en GitHub Pages.

## Importante

- La clave de Gemini solo debe estar guardada como Secret del Worker.
- Gemini tiene cuotas y límites de uso; no es ilimitado.
- El Worker restringe las peticiones al origen configurado. Esto evita llamadas desde otros sitios web, pero no equivale a una autenticación personal fuerte.
- La voz de síntesis sigue siendo la del navegador. La antigua voz neural Sergio estaba desactivada en el proyecto y dependía de Puter.
