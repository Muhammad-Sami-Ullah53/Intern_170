import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Github } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

export const Route = createFileRoute("/login")({
  component: Login,
  head: () => ({
    meta: [
      { title: "Login — NextStep" },
      { name: "description", content: "Log in to NextStep and continue your career journey." },
      { property: "og:title", content: "Login — NextStep" },
      { property: "og:description", content: "Log back in to NextStep." },
    ],
  }),
});

function Login() {
  return (
    <AppLayout>
      <section className="mx-auto max-w-md px-4 sm:px-6 py-20">
        <div className="glass rounded-2xl p-8 card-elevated">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl gradient-bg text-white glow mb-5">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-center">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground text-center">Log in to continue your roadmap.</p>

          <div className="mt-6 space-y-2">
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
            <input type="email" placeholder="you@work.com" required className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
            <input type="password" placeholder="Password" required className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
            <button className="w-full h-10 rounded-lg gradient-bg text-white font-medium glow">Log in</button>
          </form>

          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground">Forgot password?</a>
            <Link to="/signup" className="hover:text-foreground">Create account</Link>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
