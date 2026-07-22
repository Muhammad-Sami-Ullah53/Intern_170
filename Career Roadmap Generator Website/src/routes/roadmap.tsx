import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { motion } from "framer-motion";
import { z } from "zod";
import { Sparkles, Loader2, Download, CheckCircle2, Circle, ExternalLink } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { CAREERS } from "@/data/careers";
import { generateRoadmap, type Roadmap } from "@/lib/roadmap.functions";

const Search = z.object({ career: z.string().optional() });

export const Route = createFileRoute("/roadmap")({
  component: RoadmapPage,
  validateSearch: (s) => Search.parse(s),
  head: () => ({
    meta: [
      { title: "AI Roadmap Generator — NextStep" },
      { name: "description", content: "Generate a personalized month-by-month career roadmap with AI, tailored to your goals and schedule." },
      { property: "og:title", content: "AI Roadmap Generator — NextStep" },
      { property: "og:description", content: "Personalized career roadmaps in minutes." },
    ],
  }),
});

function RoadmapPage() {
  const search = useSearch({ from: "/roadmap" });
  const runGenerate = useServerFn(generateRoadmap);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [done, setDone] = useState<Set<string>>(new Set());

  const [form, setForm] = useState({
    career: search.career ?? "Full Stack Developer",
    level: "Beginner",
    currentSkills: "",
    languages: "",
    hoursPerWeek: 10,
    learningStyle: "Video + Projects",
    country: "United States",
    targetSalary: "$100k+",
    timelineMonths: 6,
    preferredResources: "Free + Paid",
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRoadmap(null);
    try {
      const result = await runGenerate({ data: form });
      setRoadmap(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate roadmap.");
    } finally {
      setLoading(false);
    }
  }

  function toggle(key: string) {
    setDone((s) => {
      const n = new Set(s);
      n.has(key) ? n.delete(key) : n.add(key);
      return n;
    });
  }

  const totalItems = roadmap
    ? roadmap.months.reduce((a, m) => a + m.goals.length + m.projects.length + m.milestones.length, 0)
    : 0;
  const progressPct = roadmap && totalItems > 0 ? Math.round((done.size / totalItems) * 100) : 0;

  return (
    <AppLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">AI Roadmap Generator</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Your career, planned.</h1>
          <p className="mt-3 text-muted-foreground">Tell us where you want to go. We'll design the path — month by month.</p>
        </div>

        <div className="mt-10 grid lg:grid-cols-[380px_1fr] gap-8">
          {/* FORM */}
          <form onSubmit={submit} className="glass rounded-2xl p-6 card-elevated space-y-4 h-fit lg:sticky lg:top-24">
            <Field label="Career goal">
              <select
                value={form.career}
                onChange={(e) => setForm({ ...form, career: e.target.value })}
                className={inputCls}
              >
                {CAREERS.map((c) => <option key={c.slug}>{c.title}</option>)}
              </select>
            </Field>
            <Field label="Current level">
              <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className={inputCls}>
                {["Complete beginner", "Beginner", "Intermediate", "Advanced"].map((l) => <option key={l}>{l}</option>)}
              </select>
            </Field>
            <Field label="Current skills (comma separated)">
              <input value={form.currentSkills} onChange={(e) => setForm({ ...form, currentSkills: e.target.value })} placeholder="HTML, CSS, some JS" className={inputCls} />
            </Field>
            <Field label="Programming languages">
              <input value={form.languages} onChange={(e) => setForm({ ...form, languages: e.target.value })} placeholder="Python, JavaScript" className={inputCls} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Hours / week">
                <input type="number" min={1} max={80} value={form.hoursPerWeek} onChange={(e) => setForm({ ...form, hoursPerWeek: +e.target.value })} className={inputCls} />
              </Field>
              <Field label="Timeline (months)">
                <input type="number" min={1} max={24} value={form.timelineMonths} onChange={(e) => setForm({ ...form, timelineMonths: +e.target.value })} className={inputCls} />
              </Field>
            </div>
            <Field label="Learning style">
              <select value={form.learningStyle} onChange={(e) => setForm({ ...form, learningStyle: e.target.value })} className={inputCls}>
                {["Video + Projects", "Reading + Docs", "Courses", "Bootcamp-style", "Mixed"].map((l) => <option key={l}>{l}</option>)}
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Target country">
                <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className={inputCls} />
              </Field>
              <Field label="Desired salary">
                <input value={form.targetSalary} onChange={(e) => setForm({ ...form, targetSalary: e.target.value })} className={inputCls} />
              </Field>
            </div>
            <Field label="Preferred resources">
              <select value={form.preferredResources} onChange={(e) => setForm({ ...form, preferredResources: e.target.value })} className={inputCls}>
                {["Free only", "Free + Paid", "Books preferred", "Video preferred"].map((l) => <option key={l}>{l}</option>)}
              </select>
            </Field>

            <button
              disabled={loading}
              className="w-full h-11 rounded-xl gradient-bg text-white font-medium glow hover:opacity-95 disabled:opacity-60 inline-flex items-center justify-center gap-2"
            >
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Generating…</> : <><Sparkles className="h-4 w-4" /> Generate AI Roadmap</>}
            </button>

            {error && <div className="text-sm text-destructive">{error}</div>}
          </form>

          {/* RESULT */}
          <div>
            {!roadmap && !loading && !error && (
              <div className="glass rounded-2xl p-10 text-center card-elevated">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl gradient-bg text-white glow mb-4">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="font-display font-semibold text-xl">Your roadmap will appear here</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
                  Fill in your goals on the left and hit generate. You'll get a month-by-month plan with projects, resources, and milestones.
                </p>
              </div>
            )}

            {loading && <RoadmapSkeleton />}

            {roadmap && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="glass rounded-2xl p-6 card-elevated">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display font-bold text-2xl">{form.career} Roadmap</h2>
                      <p className="text-sm text-muted-foreground mt-1">{roadmap.summary}</p>
                    </div>
                    <button
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-4 h-10 rounded-lg border border-border hover:bg-accent text-sm font-medium"
                    >
                      <Download className="h-4 w-4" /> Export
                    </button>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <Stat label="Difficulty" value={roadmap.difficulty} />
                    <Stat label="Estimated" value={roadmap.estimatedCompletion} />
                    <Stat label="Progress" value={`${progressPct}%`} />
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full gradient-bg"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
                  {roadmap.months.map((m, i) => (
                    <motion.div
                      key={m.month}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="relative pl-12 pb-8"
                    >
                      <div className="absolute left-0 top-1 h-8 w-8 grid place-items-center rounded-full gradient-bg text-white text-xs font-bold glow">
                        {m.month}
                      </div>
                      <div className="glass rounded-2xl p-6 card-elevated">
                        <h3 className="font-display font-semibold text-lg">Month {m.month} — {m.title}</h3>

                        <Section title="Goals">
                          {m.goals.map((g, j) => (
                            <CheckRow key={j} label={g} done={done.has(`${m.month}-g-${j}`)} onToggle={() => toggle(`${m.month}-g-${j}`)} />
                          ))}
                        </Section>

                        {m.weekly && m.weekly.length > 0 && (
                          <Section title="Weekly focus">
                            <ul className="text-sm space-y-1 text-muted-foreground list-disc list-inside">
                              {m.weekly.map((w, j) => <li key={j}>{w}</li>)}
                            </ul>
                          </Section>
                        )}

                        {m.projects.length > 0 && (
                          <Section title="Projects">
                            {m.projects.map((p, j) => (
                              <CheckRow key={j} label={p} done={done.has(`${m.month}-p-${j}`)} onToggle={() => toggle(`${m.month}-p-${j}`)} />
                            ))}
                          </Section>
                        )}

                        {m.resources.length > 0 && (
                          <Section title="Resources">
                            <div className="grid gap-2">
                              {m.resources.map((r, j) => (
                                <a key={j} href={r.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-brand hover:underline">
                                  <ExternalLink className="h-3.5 w-3.5" /> {r.label}
                                </a>
                              ))}
                            </div>
                          </Section>
                        )}

                        {m.milestones.length > 0 && (
                          <Section title="Milestones">
                            {m.milestones.map((ms, j) => (
                              <CheckRow key={j} label={ms} done={done.has(`${m.month}-m-${j}`)} onToggle={() => toggle(`${m.month}-m-${j}`)} />
                            ))}
                          </Section>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {roadmap.finalMilestones?.length > 0 && (
                  <div className="glass rounded-2xl p-6 card-elevated">
                    <h3 className="font-display font-semibold text-lg mb-3">🎯 Final milestones</h3>
                    <ul className="text-sm space-y-2">
                      {roadmap.finalMilestones.map((m, i) => (
                        <li key={i} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald mt-0.5 shrink-0" /> {m}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

const inputCls = "w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-background/60 border border-border p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-sm font-semibold mt-0.5 truncate">{value}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{title}</div>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function CheckRow({ label, done, onToggle }: { label: string; done: boolean; onToggle: () => void }) {
  return (
    <button type="button" onClick={onToggle} className="flex gap-2 text-left text-sm w-full hover:bg-accent/50 rounded-md px-1 py-0.5 transition">
      {done
        ? <CheckCircle2 className="h-4 w-4 text-emerald mt-0.5 shrink-0" />
        : <Circle className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />}
      <span className={done ? "line-through text-muted-foreground" : ""}>{label}</span>
    </button>
  );
}

function RoadmapSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="glass rounded-2xl p-6 card-elevated animate-pulse">
          <div className="h-5 w-1/3 bg-muted rounded mb-3" />
          <div className="h-3 w-full bg-muted rounded mb-2" />
          <div className="h-3 w-5/6 bg-muted rounded mb-2" />
          <div className="h-3 w-4/6 bg-muted rounded" />
        </div>
      ))}
    </div>
  );
}
