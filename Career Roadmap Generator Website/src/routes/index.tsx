import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Sparkles, Compass, GitBranch, Rocket, MessageSquare, BookOpen,
  FileText, LineChart, Download, Bot, DollarSign, Award, Check, Star,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { CAREERS } from "@/data/careers";
import { FEATURES, TRUSTED_BY } from "@/data/features";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "NextStep AI — Build Your Dream Career with AI" },
      { name: "description", content: "Generate a personalized AI career roadmap, analyze your skills, discover projects, and prepare for interviews." },
      { property: "og:title", content: "NextStep AI — Build Your Dream Career with AI" },
      { property: "og:description", content: "Generate a personalized AI career roadmap, analyze your skills, discover projects, and prepare for interviews." },
    ],
  }),
});

const floatingIcons = [
  "Python", "AI", "Cloud", "Data", "React", "GitHub", "Cyber", "ML",
];

function Home() {
  return (
    <AppLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium mb-6">
              <Sparkles className="h-3.5 w-3.5 text-brand" />
              Powered by frontier AI models
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              Build Your Dream <span className="gradient-text">Career with AI</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Generate a personalized roadmap, discover learning resources, analyze your skills, and prepare for your dream job — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/roadmap" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-bg text-white font-medium glow hover:opacity-95 transition">
                Generate Roadmap <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/careers" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-background/50 backdrop-blur hover:bg-accent transition font-medium">
                Explore Careers
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-8 rounded-full ring-2 ring-background gradient-bg" style={{ opacity: 0.5 + i * 0.12 }} />
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
                <span className="ml-1 font-medium text-foreground">4.9</span>
                <span>from 10,000+ learners</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <DashboardPreview />
            {floatingIcons.map((label, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="absolute hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full glass text-xs font-medium shadow"
                style={{
                  top: `${[8, 20, 66, 4, 82, 40, 74, 30][i]}%`,
                  left: `${[-6, 92, -8, 60, 88, -12, 40, 96][i]}%`,
                  animation: `pulse ${3 + i * 0.3}s ease-in-out infinite`,
                }}
              >
                <span className="h-2 w-2 rounded-full gradient-bg" />
                {label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="border-y border-border/60 bg-background/30 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-6">
            Trusted by learners who now work at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4">
            {TRUSTED_BY.map((name) => (
              <span
                key={name}
                className="text-lg sm:text-xl font-display font-bold text-muted-foreground/50 grayscale hover:grayscale-0 hover:text-foreground transition-all"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">Everything you need</div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">One platform. Every step of your career.</h2>
          <p className="mt-3 text-muted-foreground">From your first line of code to landing offers — NextStep is with you.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="group glass rounded-2xl p-6 card-elevated hover:-translate-y-1 transition-transform"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl gradient-bg text-white glow mb-4 group-hover:scale-110 transition-transform">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display font-semibold text-lg">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CAREER PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-2">Career Explorer</div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Find the path that fits you</h2>
          </div>
          <Link to="/careers" className="text-sm font-medium text-brand hover:underline">
            View all careers →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CAREERS.slice(0, 6).map((c) => (
            <Link
              key={c.slug}
              to="/careers"
              className="group glass rounded-2xl p-6 card-elevated hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs px-2 py-0.5 rounded-full bg-accent">{c.category}</span>
                <span className="text-xs font-medium text-brand">{c.demand} demand</span>
              </div>
              <h3 className="font-display font-semibold text-lg">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div><span className="text-muted-foreground">Salary</span><div className="font-semibold">{c.salary}</div></div>
                <div><span className="text-muted-foreground">Time</span><div className="font-semibold">{c.learningTime}</div></div>
              </div>
              <div className="mt-4 flex items-center text-sm font-medium text-brand group-hover:gap-2 gap-1 transition-all">
                View roadmap <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center">Loved by learners worldwide</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { name: "Priya S.", role: "Student → SWE Intern at Amazon", text: "The month-by-month roadmap was the missing piece. I finally knew exactly what to learn — and in what order." },
            { name: "Marcus L.", role: "Career Changer → ML Engineer", text: "I moved from marketing to ML in 14 months. NextStep's skill-gap analysis pointed me to gaps I didn't know I had." },
            { name: "Aisha K.", role: "Bootcamp Grad → Full Stack Dev", text: "The project recommendations gave me a portfolio recruiters actually cared about. Landed 4 offers." },
          ].map((t) => (
            <div key={t.name} className="glass rounded-2xl p-6 card-elevated">
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-sm">{t.text}</p>
              <div className="mt-4 pt-4 border-t border-border">
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="relative overflow-hidden rounded-3xl gradient-bg p-10 sm:p-14 text-white glow">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Your next step is one prompt away.</h2>
            <p className="mt-3 text-white/85">Generate a personalized roadmap in under a minute. Free to start — no credit card required.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/roadmap" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-foreground font-medium hover:bg-white/90">
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/pricing" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/30 hover:bg-white/10 font-medium">
                See Pricing
              </Link>
            </div>
          </div>
          <div className="absolute -right-16 -bottom-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute right-20 top-4 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        </div>
      </section>
    </AppLayout>
  );
}

function DashboardPreview() {
  return (
    <div className="glass rounded-3xl p-5 card-elevated relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg gradient-bg text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <div className="text-sm font-semibold">Your AI Roadmap</div>
            <div className="text-xs text-muted-foreground">AI Engineer • 12 months</div>
          </div>
        </div>
        <span className="text-xs px-2 py-1 rounded-full bg-emerald/15 text-emerald font-medium">On track</span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: "Progress", value: "34%", accent: "gradient-bg" },
          { label: "Streak", value: "18d", accent: "bg-cyan" },
          { label: "Hours", value: "126h", accent: "bg-emerald" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-background/60 border border-border p-3">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</div>
            <div className="text-lg font-bold">{s.value}</div>
            <div className={`mt-1 h-1 rounded-full ${s.accent}`} style={{ width: s.label === "Progress" ? "34%" : "60%" }} />
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {[
          { m: "Month 3", t: "PyTorch fundamentals", done: true },
          { m: "Month 4", t: "Build an image classifier", done: true },
          { m: "Month 5", t: "Fine-tune with LoRA", done: false, active: true },
          { m: "Month 6", t: "Deploy a RAG chatbot", done: false },
        ].map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.08 }}
            className={`flex items-center gap-3 rounded-xl border p-3 ${
              r.active ? "border-brand bg-brand/5" : "border-border bg-background/40"
            }`}
          >
            <div className={`h-6 w-6 rounded-full grid place-items-center text-white text-[10px] ${r.done ? "bg-emerald" : r.active ? "gradient-bg" : "bg-muted text-muted-foreground"}`}>
              {r.done ? <Check className="h-3 w-3" /> : i + 3}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{r.m}</div>
              <div className="text-sm font-medium truncate">{r.t}</div>
            </div>
            {r.active && <div className="text-[10px] font-medium text-brand">In progress</div>}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
