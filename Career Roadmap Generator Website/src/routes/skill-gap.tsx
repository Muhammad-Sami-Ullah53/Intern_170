import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { CAREERS } from "@/data/careers";
import { CheckCircle2, AlertTriangle, Target } from "lucide-react";

export const Route = createFileRoute("/skill-gap")({
  component: SkillGap,
  head: () => ({
    meta: [
      { title: "Skill Gap Analysis — NextStep" },
      { name: "description", content: "Compare your current skills with your dream role. See what to learn next, in the right order." },
      { property: "og:title", content: "Skill Gap Analysis — NextStep" },
      { property: "og:description", content: "See exactly what to learn next for your dream role." },
    ],
  }),
});

function SkillGap() {
  const [career, setCareer] = useState(CAREERS[0].slug);
  const [current, setCurrent] = useState("HTML, CSS, JavaScript, Git");
  const selected = CAREERS.find((c) => c.slug === career)!;

  const analysis = useMemo(() => {
    const have = current.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    const required = selected.skills;
    const known = required.filter((r) => have.some((h) => r.toLowerCase().includes(h) || h.includes(r.toLowerCase())));
    const missing = required.filter((r) => !known.includes(r));
    const pct = Math.round((known.length / required.length) * 100);
    return { known, missing, pct };
  }, [current, selected]);

  return (
    <AppLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">Skill Gap Analysis</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Know exactly what to learn next.</h1>
          <p className="mt-3 text-muted-foreground">We compare your current skills with what your target role demands.</p>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-6 card-elevated space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Target career</span>
              <select value={career} onChange={(e) => setCareer(e.target.value)} className="mt-1.5 w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring">
                {CAREERS.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Your current skills (comma separated)</span>
              <textarea
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                rows={4}
                className="mt-1.5 w-full px-3 py-2 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </label>
            <div className="pt-2">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Match</span>
                <span className="font-semibold">{analysis.pct}%</span>
              </div>
              <div className="h-3 rounded-full bg-muted overflow-hidden">
                <motion.div className="h-full gradient-bg" initial={{ width: 0 }} animate={{ width: `${analysis.pct}%` }} />
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <Card icon={<CheckCircle2 className="h-4 w-4" />} title="Skills you already have" tone="emerald">
              {analysis.known.length ? analysis.known.map((s) => <Chip key={s} label={s} tone="emerald" />) : <p className="text-sm text-muted-foreground">Add some skills to see matches.</p>}
            </Card>
            <Card icon={<AlertTriangle className="h-4 w-4" />} title="Missing / priority skills" tone="brand">
              {analysis.missing.length ? analysis.missing.map((s) => <Chip key={s} label={s} tone="brand" />) : <p className="text-sm text-muted-foreground">You've got the essentials — great job!</p>}
            </Card>
            <Card icon={<Target className="h-4 w-4" />} title="Recommended learning order" tone="cyan">
              <ol className="space-y-2 text-sm">
                {analysis.missing.map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="h-6 w-6 grid place-items-center rounded-full gradient-bg text-white text-xs font-bold shrink-0">{i + 1}</span>
                    <span>Learn <b>{s}</b> — foundational for {selected.title}s.</span>
                  </li>
                ))}
                {analysis.missing.length === 0 && <p className="text-sm text-muted-foreground">Focus next on system design and interview practice.</p>}
              </ol>
            </Card>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

function Card({ icon, title, children, tone }: { icon: React.ReactNode; title: string; children: React.ReactNode; tone: "brand" | "cyan" | "emerald" }) {
  const toneMap = { brand: "text-brand", cyan: "text-cyan", emerald: "text-emerald" };
  return (
    <div className="glass rounded-2xl p-6 card-elevated">
      <div className={`flex items-center gap-2 mb-3 ${toneMap[tone]}`}>
        {icon}
        <h3 className="font-display font-semibold">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({ label, tone }: { label: string; tone: "brand" | "cyan" | "emerald" }) {
  const bg = { brand: "bg-brand/10 text-brand", cyan: "bg-cyan/10 text-cyan", emerald: "bg-emerald/10 text-emerald" }[tone];
  return <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${bg}`}>{label}</span>;
}
