import OpenAI from "openai";

export default async function handler(req, res) {
  try {
    const frontendSecret = req.headers["x-chatbot-secret"];
    if (!frontendSecret || frontendSecret !== process.env.FRONTEND_SECRET) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { message } = await req.json();
    if (!message) return res.status(400).json({ error: "No message provided" });

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const completion = await client.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: "Eres un asistente empático y profesional para una clínica de psicología." },
        { role: "user", content: message },
      ],
      max_tokens: 800,
    });

    const reply = completion.choices?.[0]?.message?.content ?? "Lo siento, no hubo respuesta.";
    res.status(200).json({ reply });
  } catch (err) {
    console.error("Error en /api/chat:", err);
    res.status(500).json({ error: err.message || "Internal error" });
  }
}
