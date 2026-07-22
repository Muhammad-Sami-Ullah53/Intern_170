import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const Input = z.object({
  career: z.string().min(1),
  level: z.string(),
  currentSkills: z.string().optional(),
  languages: z.string().optional(),
  hoursPerWeek: z.number().min(1).max(80),
  learningStyle: z.string().optional(),
  country: z.string().optional(),
  targetSalary: z.string().optional(),
  timelineMonths: z.number().min(1).max(36),
  preferredResources: z.string().optional(),
});

export type RoadmapInput = z.infer<typeof Input>;

export type RoadmapMonth = {
  month: number;
  title: string;
  goals: string[];
  weekly: string[];
  projects: string[];
  resources: { label: string; url: string }[];
  milestones: string[];
};

export type Roadmap = {
  summary: string;
  difficulty: string;
  estimatedCompletion: string;
  months: RoadmapMonth[];
  finalMilestones: string[];
};

const SYSTEM = `You are an expert career coach and curriculum designer. Generate a detailed, personalized learning roadmap.
Return ONLY valid JSON matching this TypeScript type — no prose, no markdown fences:

{
  "summary": string,
  "difficulty": string,
  "estimatedCompletion": string,
  "months": {
    "month": number,
    "title": string,
    "goals": string[],
    "weekly": string[],
    "projects": string[],
    "resources": { "label": string, "url": string }[],
    "milestones": string[]
  }[],
  "finalMilestones": string[]
}

Requirements:
- Base the number of months on the user's timeline (1 entry per month).
- Recommend real, reputable resources (react.dev, developer.mozilla.org, freecodecamp.org, coursera.org, fast.ai, neetcode.io, official docs, etc.).
- Keep bullets concrete and actionable.
- Adapt difficulty and pacing to the user's level and weekly hours.`;

export const generateRoadmap = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => Input.parse(data))
  .handler(async ({ data }): Promise<Roadmap> => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");

    const userMsg = `Career goal: ${data.career}
Current level: ${data.level}
Current skills: ${data.currentSkills || "(none provided)"}
Programming languages: ${data.languages || "(none provided)"}
Weekly study hours: ${data.hoursPerWeek}
Preferred learning style: ${data.learningStyle || "mixed"}
Target country: ${data.country || "(any)"}
Desired salary: ${data.targetSalary || "(any)"}
Target completion: ${data.timelineMonths} months
Preferred resources: ${data.preferredResources || "any reputable free & paid"}

Design a roadmap that fits exactly ${data.timelineMonths} months, one entry per month.`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json", "Lovable-API-Key": key },
      body: JSON.stringify({
        model: "google/gemini-3.6-flash",
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: userMsg },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      if (res.status === 429) throw new Error("AI rate limit reached. Please try again in a moment.");
      if (res.status === 402) throw new Error("AI credits exhausted. Please upgrade the workspace plan.");
      throw new Error(`AI error (${res.status}): ${text.slice(0, 300)}`);
    }
    const data2 = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const content = data2.choices?.[0]?.message?.content ?? "";
    try {
      return JSON.parse(content) as Roadmap;
    } catch {
      const match = content.match(/\{[\s\S]*\}$/);
      if (match) return JSON.parse(match[0]) as Roadmap;
      throw new Error("The AI returned an unexpected response. Please try again.");
    }
  });
