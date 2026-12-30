// JARVIS Gemini proxy — deploy as a Cloudflare Worker.
// Set GEMINI_API_KEY as a Worker secret. Never put the key in index.html.
// Set ALLOWED_ORIGIN to your exact GitHub Pages origin, e.g. https://ortaz2.github.io
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "";
    const cors = {
      "Access-Control-Allow-Origin": origin === allowed ? origin : "null",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (origin !== allowed) return json({ error: "Origen no autorizado." }, 403, cors);
    const url = new URL(request.url);
    if (url.pathname !== "/api/chat" || request.method !== "POST") return json({ error: "Ruta no encontrada." }, 404, cors);
    if (!env.GEMINI_API_KEY) return json({ error: "Falta configurar GEMINI_API_KEY en el Worker." }, 500, cors);
    try {
      const body = await request.json();
      if (!Array.isArray(body.messages) || body.messages.length === 0) return json({ error: "Historial vacío." }, 400, cors);
      const system = body.messages.find(m => m.role === "system")?.content || "Eres JARVIS. Responde en español, breve y claro, llama señor al usuario.";
      const contents = body.messages.filter(m => m.role !== "system").map(m => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: String(m.content || "").slice(0, 12000) }]
      }));
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: String(system).slice(0, 4000) }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 700 }
        })
      });
      const data = await response.json();
      if (!response.ok) return json({ error: data.error?.message || "Error de Gemini." }, response.status, cors);
      const reply = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("").trim();
      return json({ reply }, 200, cors);
    } catch (e) {
      return json({ error: e.message || "Solicitud no válida." }, 400, cors);
    }
  }
};
function json(data, status, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...headers } });
}
