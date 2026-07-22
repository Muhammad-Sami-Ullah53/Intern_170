import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Github, Check } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

export const Route = createFileRoute("/signup")({
  component: Signup,
  head: () => ({
    meta: [
      { title: "Sign up — NextStep" },
      { name: "description", content: "Create your NextStep account and generate your first AI roadmap." },
      { property: "og:title", content: "Sign up — NextStep" },
      { property: "og:description", content: "Create a free account and get your AI roadmap." },
    ],
  }),
});

function Signup() {
  return (
    <AppLayout>
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-bg text-white glow mb-4">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Start your career journey</h1>
          <p className="mt-2 text-muted-foreground">Join thousands of learners planning their careers with AI.</p>
          <ul className="mt-6 space-y-2 text-sm">
            {["Free forever tier — no credit card","Your first AI roadmap in 60 seconds","Cancel or upgrade any time"].map((f) => (
              <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-emerald mt-0.5" /> {f}</li>
            ))}
          </ul>
        </div>
        <div className="glass rounded-2xl p-8 card-elevated">
          <div className="space-y-2">
            <button className="w-full h-10 rounded-lg border border-border flex items-center justify-center gap-2 text-sm font-medium hover:bg-accent">
              <span className="h-4 w-4 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500" /> Continue with Google
            </button>
            <button className="w-full h-10 rounded-lg border border-border flex items-center justify-center gap-2 text-sm font-medium hover:bg-accent">
              <Github className="h-4 w-4" /> Continue with GitHub
            </button>
          </div>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex-1 h-px bg-border" /> OR <div className="flex-1 h-px bg-border" />
          </div>
          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <input placeholder="Full name" required maxLength={100} className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
            <input type="email" placeholder="you@work.com" required className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
            <input type="password" placeholder="Create a password" required minLength={8} className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
            <button className="w-full h-10 rounded-lg gradient-bg text-white font-medium glow">Create account</button>
          </form>
          <p className="mt-4 text-xs text-muted-foreground text-center">
            Already have an account? <Link to="/login" className="text-brand hover:underline">Log in</Link>
          </p>
        </div>
      </section>
    </AppLayout>
  );
}
