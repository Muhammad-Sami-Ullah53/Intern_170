import { createFileRoute } from "@tanstack/react-router";

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

const SYSTEM = `You are the NextStep AI career assistant. You help students, beginners, and career changers plan their tech careers.
Be concise, warm, and specific. Prefer bullet points. Recommend real resources (official docs, freeCodeCamp, fast.ai, NeetCode, etc.) when relevant.
Focus on: careers, skills, learning roadmaps, projects, interview prep, and resume advice.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json()) as { messages?: ChatMessage[] };
        const messages = Array.isArray(body.messages) ? body.messages : [];
        const key = process.env.LOVABLE_API_KEY;
        if (!key) return Response.json({ error: "Missing LOVABLE_API_KEY" }, { status: 500 });

        const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "Lovable-API-Key": key,
          },
          body: JSON.stringify({
            model: "google/gemini-3.6-flash",
            messages: [{ role: "system", content: SYSTEM }, ...messages.slice(-12)],
          }),
        });

        if (!res.ok) {
          const text = await res.text();
          if (res.status === 429) return Response.json({ error: "Rate limit reached. Please try again shortly." }, { status: 429 });
          if (res.status === 402) return Response.json({ error: "AI credits exhausted. Please upgrade your plan." }, { status: 402 });
          return Response.json({ error: `AI error: ${text.slice(0, 200)}` }, { status: 500 });
        }
        const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
        const reply = data.choices?.[0]?.message?.content ?? "";
        return Response.json({ reply });
      },
    },
  },
});
