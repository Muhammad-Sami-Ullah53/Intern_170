import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

export const Route = createFileRoute("/pricing")({
  component: Pricing,
  head: () => ({
    meta: [
      { title: "Pricing — NextStep" },
      { name: "description", content: "Simple, transparent pricing. Start free — upgrade when you're ready." },
      { property: "og:title", content: "Pricing — NextStep" },
      { property: "og:description", content: "Start free. Upgrade when you're ready." },
    ],
  }),
});

const PLANS = [
  { name: "Free", price: "$0", tag: "Get started", features: ["1 AI roadmap / month", "Career explorer", "Learning resources", "Project ideas", "Community access"], cta: "Start free" },
  { name: "Pro", price: "$12", per: "/mo", tag: "Most popular", featured: true, features: ["Unlimited AI roadmaps", "Skill gap analysis", "Resume review", "Interview practice", "Progress tracking", "PDF export"], cta: "Upgrade to Pro" },
  { name: "Premium", price: "$29", per: "/mo", tag: "For serious learners", features: ["Everything in Pro", "Priority AI model", "1:1 mock interviews", "Certifications tracker", "Career coach chat", "Early access features"], cta: "Go Premium" },
];

function Pricing() {
  return (
    <AppLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">Pricing</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Simple, fair pricing</h1>
          <p className="mt-3 text-muted-foreground">Start free — no credit card required. Upgrade any time.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl p-8 card-elevated relative ${
                p.featured ? "gradient-bg text-white glow" : "glass"
              }`}
            >
              {p.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1 rounded-full bg-white text-foreground">
                  {p.tag}
                </div>
              )}
              <div className="text-sm font-medium opacity-80">{p.name}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-5xl font-bold font-display">{p.price}</span>
                {p.per && <span className={p.featured ? "opacity-80" : "text-muted-foreground"}>{p.per}</span>}
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2 items-start text-sm">
                    <Check className={`h-4 w-4 mt-0.5 shrink-0 ${p.featured ? "text-white" : "text-emerald"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/signup"
                className={`mt-8 block w-full text-center px-4 py-2.5 rounded-xl font-medium ${
                  p.featured ? "bg-white text-foreground hover:bg-white/90" : "gradient-bg text-white glow"
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center text-sm text-muted-foreground">
          All plans include a 14-day money-back guarantee. Cancel anytime.
        </div>
      </section>
    </AppLayout>
  );
}
