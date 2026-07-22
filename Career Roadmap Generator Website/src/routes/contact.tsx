import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Send, Github, Twitter, Linkedin } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — NextStep" },
      { name: "description", content: "Get in touch with the NextStep team." },
      { property: "og:title", content: "Contact NextStep" },
      { property: "og:description", content: "Reach out — we'd love to hear from you." },
    ],
  }),
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <AppLayout>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-10">
        <div>
          <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">Contact</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Let's talk.</h1>
          <p className="mt-3 text-muted-foreground">Questions, feedback, partnerships — we read everything.</p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl gradient-bg text-white glow"><Mail className="h-4 w-4" /></span>
              <div>
                <div className="text-xs text-muted-foreground">Email</div>
                <a href="mailto:hello@nextstep.ai" className="font-medium hover:text-brand">hello@nextstep.ai</a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl gradient-bg text-white glow"><MapPin className="h-4 w-4" /></span>
              <div>
                <div className="text-xs text-muted-foreground">Location</div>
                <div className="font-medium">San Francisco, CA</div>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" aria-label="GitHub" className="h-10 w-10 grid place-items-center rounded-xl border border-border hover:bg-accent"><Github className="h-4 w-4" /></a>
              <a href="#" aria-label="Twitter" className="h-10 w-10 grid place-items-center rounded-xl border border-border hover:bg-accent"><Twitter className="h-4 w-4" /></a>
              <a href="#" aria-label="LinkedIn" className="h-10 w-10 grid place-items-center rounded-xl border border-border hover:bg-accent"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>

          <div className="mt-8 rounded-2xl overflow-hidden border border-border h-56">
            <iframe
              title="Map"
              className="w-full h-full grayscale"
              src="https://maps.google.com/maps?q=San%20Francisco&t=&z=11&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="glass rounded-2xl p-6 card-elevated space-y-4 h-fit"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Name</span>
              <input required maxLength={100} className="mt-1.5 w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Email</span>
              <input type="email" required maxLength={255} className="mt-1.5 w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-medium text-muted-foreground">Subject</span>
            <input required maxLength={150} className="mt-1.5 w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-muted-foreground">Message</span>
            <textarea required maxLength={2000} rows={6} className="mt-1.5 w-full px-3 py-2 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
          </label>
          <button className="w-full h-11 rounded-xl gradient-bg text-white font-medium glow inline-flex items-center justify-center gap-2">
            <Send className="h-4 w-4" /> {sent ? "Message sent!" : "Send message"}
          </button>
        </form>
      </section>
    </AppLayout>
  );
}
