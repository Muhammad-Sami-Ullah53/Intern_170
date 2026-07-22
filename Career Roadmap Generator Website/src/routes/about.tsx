import { createFileRoute } from "@tanstack/react-router";
import { Target, Compass, Rocket, Users } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — NextStep" },
      { name: "description", content: "Our mission is to make career growth accessible for every learner, everywhere." },
      { property: "og:title", content: "About NextStep" },
      { property: "og:description", content: "Building the AI-powered career copilot every learner deserves." },
    ],
  }),
});

function About() {
  return (
    <AppLayout>
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
        <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">About</div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Careers, unlocked by AI.</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          NextStep exists because we've all been stuck at the "what should I even learn next?" step.
          We built the tool we wished we had when we were starting out.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            { icon: Target, title: "Mission", text: "Make world-class career guidance accessible to every learner, regardless of background." },
            { icon: Compass, title: "Vision", text: "A world where nobody wastes years learning the wrong things in the wrong order." },
            { icon: Rocket, title: "Our story", text: "Founded by engineers and educators who've mentored thousands of career switchers." },
            { icon: Users, title: "Team", text: "A small, focused team of designers, engineers, and career coaches from Google, Meta, and Stripe." },
          ].map((b) => (
            <div key={b.title} className="glass rounded-2xl p-6 card-elevated">
              <div className="grid h-10 w-10 place-items-center rounded-xl gradient-bg text-white glow mb-3">
                <b.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display font-semibold text-lg">{b.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["10K+", "Roadmaps generated"],
            ["94%", "Users hit their goal"],
            ["15+", "Career paths"],
            ["120+", "Curated resources"],
          ].map(([n, l]) => (
            <div key={l} className="glass rounded-2xl p-6 card-elevated">
              <div className="text-3xl font-bold gradient-text font-display">{n}</div>
              <div className="text-xs text-muted-foreground mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
