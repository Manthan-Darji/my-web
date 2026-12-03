import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
const links = [{
  label: "Achievements",
  id: "achievements"
}, {
  label: "Projects",
  id: "works"
}, {
  label: "Stack",
  id: "skills"
}, {
  label: "Education",
  id: "education"
}, {
  label: "About",
  id: "about"
}, {
  label: "Contacts",
  id: "contacts"
}];
function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}
export function PortfolioNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="fixed inset-x-0 top-0 z-50">
    <div className="container relative">
      <motion.header initial={{
        opacity: 0,
        y: -10
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.35
      }} className={cn("mt-4 rounded-xl border px-4 py-3 backdrop-blur", scrolled ? "bg-background/65 shadow-[0_10px_40px_-24px_hsl(var(--shadow-glow)/0.65)]" : "bg-background/30")}>
        <div className="flex items-center justify-between gap-4">
          <button type="button" onClick={() => scrollToId("home")} className="font-display text-[17px] font-bold tracking-tight" aria-label="Go to Home">
            Manthan<span className="text-neon-purple">Darji</span>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {links.map(l => <button key={l.id} type="button" onClick={() => scrollToId(l.id)} className={cn("rounded-md px-3 py-1.5 text-sm text-muted-foreground transition", "hover:text-foreground hover:neon-ring")}>
              {l.label}
            </button>)}
            <a href="https://manthan-darji.github.io/" target="_blank" rel="noopener noreferrer" className={cn("rounded-md px-3 py-1.5 text-sm text-muted-foreground transition", "hover:text-foreground hover:neon-ring")}>
              Permanent Home ↗
            </a>
          </nav>

          <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label="Toggle menu" className="md:hidden rounded-md px-2 py-1 text-xs text-muted-foreground transition hover:text-foreground">
            <span className="text-neon-green">/</span> menu
          </button>
        </div>
      </motion.header>
      {open ? <div className="md:hidden absolute inset-x-8 top-full mt-2 rounded-xl border bg-background/95 p-2 shadow-xl backdrop-blur">
          {links.map(l => <button key={l.id} type="button" onClick={() => {
          setOpen(false);
          scrollToId(l.id);
        }} className="block w-full rounded-md px-3 py-2.5 text-left text-sm text-muted-foreground transition hover:text-foreground hover:neon-ring">
              {l.label}
            </button>)}
          <a href="https://manthan-darji.github.io/" target="_blank" rel="noopener noreferrer" className="block w-full rounded-md px-3 py-2.5 text-left text-sm text-muted-foreground transition hover:text-foreground hover:neon-ring">
            Permanent Home ↗
          </a>
        </div> : null}
    </div>
  </div>;
}