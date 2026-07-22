import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Bookmark, BookmarkCheck, ExternalLink } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { RESOURCES } from "@/data/resources";

export const Route = createFileRoute("/resources")({
  component: Resources,
  head: () => ({
    meta: [
      { title: "Learning Resources — NextStep" },
      { name: "description", content: "Curated docs, videos, courses, books, and practice sites for every tech skill." },
      { property: "og:title", content: "Learning Resources — NextStep" },
      { property: "og:description", content: "Handpicked resources for every step of your journey." },
    ],
  }),
});

const CATS = ["All", "Frontend", "Backend", "Language", "AI/ML", "Data", "Engineering", "DevOps", "Cloud", "CS", "Tools"];
const DIFFS = ["All", "Beginner", "Intermediate", "Advanced"];

function Resources() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [diff, setDiff] = useState("All");
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem("bookmarks");
    if (saved) setBookmarks(new Set(JSON.parse(saved)));
  }, []);

  function toggleBookmark(topic: string) {
    setBookmarks((s) => {
      const n = new Set(s);
      n.has(topic) ? n.delete(topic) : n.add(topic);
      localStorage.setItem("bookmarks", JSON.stringify([...n]));
      return n;
    });
  }

  const filtered = RESOURCES.filter(
    (r) =>
      (cat === "All" || r.category === cat) &&
      (diff === "All" || r.difficulty === diff) &&
      (q === "" || r.topic.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <AppLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">Learning Resources</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Curated. Reputable. Free & paid.</h1>
          <p className="mt-3 text-muted-foreground">Only resources we'd recommend to a friend — official docs, top courses, respected books.</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-60">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search topics…" className="w-full h-11 pl-10 pr-3 rounded-xl border border-input bg-background/70 text-sm outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="h-11 px-3 rounded-xl border border-input bg-background/70 text-sm">
            {CATS.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={diff} onChange={(e) => setDiff(e.target.value)} className="h-11 px-3 rounded-xl border border-input bg-background/70 text-sm">
            {DIFFS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {filtered.map((r, i) => (
            <motion.div
              key={r.topic}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-2xl p-6 card-elevated"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-semibold text-lg">{r.topic}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-accent">{r.category}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-muted">{r.difficulty}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Estimated {r.time}</div>
                </div>
                <button
                  onClick={() => toggleBookmark(r.topic)}
                  className="h-9 w-9 grid place-items-center rounded-lg hover:bg-accent"
                  aria-label="Bookmark"
                >
                  {bookmarks.has(r.topic) ? <BookmarkCheck className="h-4 w-4 text-brand" /> : <Bookmark className="h-4 w-4" />}
                </button>
              </div>
              <ul className="space-y-2">
                {r.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 hover:bg-accent transition group">
                      <span className="flex items-center gap-2 text-sm">
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted font-medium">{l.type}</span>
                        <span className="group-hover:text-brand">{l.label}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
