import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, Sparkles } from "lucide-react";
import { initTheme, toggleTheme } from "@/lib/theme";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/careers", label: "Careers" },
  { to: "/roadmap", label: "AI Roadmap" },
  { to: "/skill-gap", label: "Skill Gap" },
  { to: "/resources", label: "Resources" },
  { to: "/projects", label: "Projects" },
  { to: "/interview", label: "Interview" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    initTheme();
    setDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <span className="grid h-9 w-9 place-items-center rounded-xl gradient-bg text-white glow">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="font-display font-bold text-lg tracking-tight">NextStep</span>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              activeProps={{ className: "text-foreground bg-accent" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            onClick={() => { toggleTheme(); setDark((d) => !d); }}
            className="grid place-items-center h-9 w-9 rounded-lg hover:bg-accent transition-colors"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            to="/login"
            className="hidden sm:inline-flex px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="hidden sm:inline-flex px-3.5 py-1.5 rounded-lg text-sm font-medium gradient-bg text-white glow hover:opacity-95 transition-opacity"
          >
            Get Started
          </Link>
          <button
            className="xl:hidden grid place-items-center h-9 w-9 rounded-lg hover:bg-accent"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 py-3 grid grid-cols-2 gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent"
                activeProps={{ className: "bg-accent" }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent">Login</Link>
            <Link to="/signup" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm font-medium gradient-bg text-white text-center">Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
