import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Shuffle, Eye, EyeOff } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { QUESTIONS, FAQ } from "@/data/interview";

export const Route = createFileRoute("/interview")({
  component: Interview,
  head: () => ({
    meta: [
      { title: "Interview Preparation — NextStep" },
      { name: "description", content: "Practice technical, behavioral, and coding interview questions with hints and difficulty filters." },
      { property: "og:title", content: "Interview Prep — NextStep" },
      { property: "og:description", content: "Practice with real technical, behavioral, and HR questions." },
    ],
  }),
});

const CATS = ["All", "Technical", "HR", "Behavioral", "Coding", "System Design"] as const;
const DIFFS = ["All", "Easy", "Medium", "Hard"] as const;

function Interview() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [diff, setDiff] = useState<(typeof DIFFS)[number]>("All");
  const [random, setRandom] = useState<number | null>(null);
  const [showHint, setShowHint] = useState<Set<number>>(new Set());

  const filtered = QUESTIONS.filter((q) => (cat === "All" || q.category === cat) && (diff === "All" || q.difficulty === diff));

  return (
    <AppLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">Interview Preparation</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Practice like it's game day.</h1>
          <p className="mt-3 text-muted-foreground">Technical, behavioral, HR, coding, and system design — all in one place.</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 items-center">
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-3 py-1.5 rounded-full text-sm border transition ${cat === c ? "gradient-bg text-white border-transparent" : "border-border hover:bg-accent"}`}>{c}</button>
            ))}
          </div>
          <select value={diff} onChange={(e) => setDiff(e.target.value as typeof diff)} className="h-9 px-3 rounded-lg border border-input bg-background/70 text-sm">
            {DIFFS.map((d) => <option key={d}>{d}</option>)}
          </select>
          <button
            onClick={() => setRandom(Math.floor(Math.random() * filtered.length))}
            className="inline-flex items-center gap-2 h-9 px-3 rounded-lg gradient-bg text-white text-sm font-medium"
          >
            <Shuffle className="h-4 w-4" /> Random
          </button>
        </div>

        {random !== null && filtered[random] && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 glass rounded-2xl p-6 card-elevated border border-brand/40">
            <div className="text-xs uppercase tracking-wider text-brand font-semibold mb-2">Practice mode</div>
            <div className="text-lg font-display font-semibold">{filtered[random].q}</div>
            <div className="mt-2 text-xs text-muted-foreground">{filtered[random].category} • {filtered[random].difficulty}</div>
          </motion.div>
        )}

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {filtered.map((q, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }} className="glass rounded-2xl p-5 card-elevated">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded-full bg-accent">{q.category}</span>
                  <span className={`px-2 py-0.5 rounded-full ${q.difficulty === "Easy" ? "bg-emerald/10 text-emerald" : q.difficulty === "Medium" ? "bg-cyan/10 text-cyan" : "bg-brand/10 text-brand"}`}>{q.difficulty}</span>
                </div>
                {q.hint && (
                  <button onClick={() => setShowHint((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; })} className="text-xs inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">
                    {showHint.has(i) ? <><EyeOff className="h-3 w-3" /> Hide</> : <><Eye className="h-3 w-3" /> Hint</>}
                  </button>
                )}
              </div>
              <p className="font-medium">{q.q}</p>
              {q.hint && showHint.has(i) && <p className="mt-3 text-sm text-muted-foreground italic border-l-2 border-brand pl-3">{q.hint}</p>}
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold tracking-tight">Frequently asked</h2>
          <div className="mt-6 space-y-3">
            {FAQ.map((f, i) => (
              <details key={i} className="glass rounded-xl p-5 card-elevated group">
                <summary className="cursor-pointer font-semibold flex items-center justify-between">
                  {f.q}
                  <span className="text-brand group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
