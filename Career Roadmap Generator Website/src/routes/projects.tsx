import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { PROJECTS } from "@/data/projects";
import { Clock, Trophy } from "lucide-react";

export const Route = createFileRoute("/projects")({
  component: Projects,
  head: () => ({
    meta: [
      { title: "Project Recommendations — NextStep" },
      { name: "description", content: "Portfolio-worthy project ideas for every skill level, from beginner to expert." },
      { property: "og:title", content: "Project Recommendations — NextStep" },
      { property: "og:description", content: "Real portfolio projects that land offers." },
    ],
  }),
});

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced", "Expert"] as const;

function Projects() {
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("All");
  const filtered = level === "All" ? PROJECTS : PROJECTS.filter((p) => p.level === level);

  return (
    <AppLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">Project Recommendations</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Ship things recruiters remember.</h1>
          <p className="mt-3 text-muted-foreground">A portfolio of one great project beats a portfolio of ten forgettable ones.</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {LEVELS.map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={`px-3 py-1.5 rounded-full text-sm border transition ${
                level === l ? "gradient-bg text-white border-transparent" : "border-border hover:bg-accent"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-2xl p-6 card-elevated hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs px-2 py-0.5 rounded-full bg-accent">{p.level}</span>
                <span className="text-xs font-medium text-emerald flex items-center gap-1"><Trophy className="h-3 w-3" /> {p.portfolioValue}</span>
              </div>
              <h3 className="font-display font-semibold text-lg">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{p.description}</p>
              <div className="mt-4 flex items-center text-xs text-muted-foreground gap-3">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {p.time}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.skills.map((s) => (
                  <span key={s} className="text-[11px] px-2 py-0.5 rounded-full bg-muted">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
