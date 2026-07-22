import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ArrowRight, TrendingUp, Clock, DollarSign } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { CAREERS } from "@/data/careers";

export const Route = createFileRoute("/careers")({
  component: Careers,
  head: () => ({
    meta: [
      { title: "Careers — Explore Tech Career Paths | NextStep" },
      { name: "description", content: "Browse 15+ real tech career paths with salaries, required skills, demand, and estimated learning time." },
      { property: "og:title", content: "Explore Tech Careers — NextStep" },
      { property: "og:description", content: "Real tech career paths with salaries, skills, demand, and learning time." },
    ],
  }),
});

const CATEGORIES = ["All", "Engineering", "AI / ML", "Data", "Infrastructure", "Security", "Design", "Mobile", "Web3"];

function Careers() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = CAREERS.filter(
    (c) =>
      (cat === "All" || c.category === cat) &&
      (c.title.toLowerCase().includes(q.toLowerCase()) || c.skills.some((s) => s.toLowerCase().includes(q.toLowerCase())))
  );

  return (
    <AppLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">Career Explorer</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Find your path</h1>
          <p className="mt-3 text-muted-foreground">Real careers with real salaries, real skills, and realistic timelines.</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search careers or skills…"
              className="w-full h-11 pl-10 pr-3 rounded-xl border border-input bg-background/70 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-full text-sm border transition ${
                  cat === c ? "gradient-bg text-white border-transparent" : "border-border hover:bg-accent"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-2xl p-6 card-elevated hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs px-2 py-0.5 rounded-full bg-accent">{c.category}</span>
                <span className={`text-xs font-medium ${
                  c.demand === "Very High" ? "text-emerald" : c.demand === "High" ? "text-cyan" : "text-muted-foreground"
                }`}>
                  <TrendingUp className="h-3 w-3 inline mr-1" />{c.demand}
                </span>
              </div>
              <h3 className="font-display font-semibold text-xl">{c.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{c.description}</p>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="text-muted-foreground flex items-center gap-1"><DollarSign className="h-3 w-3" /> Salary</div>
                  <div className="font-semibold mt-0.5">{c.salary}</div>
                </div>
                <div>
                  <div className="text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" /> Time</div>
                  <div className="font-semibold mt-0.5">{c.learningTime}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Difficulty</div>
                  <div className="font-semibold mt-0.5">{c.difficulty}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Skills</div>
                  <div className="font-semibold mt-0.5">{c.skills.length} core</div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.skills.slice(0, 5).map((s) => (
                  <span key={s} className="text-[11px] px-2 py-0.5 rounded-full bg-muted">{s}</span>
                ))}
              </div>

              <Link
                to="/roadmap"
                search={{ career: c.title }}
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand hover:gap-2 transition-all"
              >
                View Roadmap <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">No careers match your search.</div>
        )}
      </section>
    </AppLayout>
  );
}
