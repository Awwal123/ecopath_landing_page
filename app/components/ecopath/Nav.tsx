import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye, Menu, X } from "lucide-react";

const links = [
  { href: "#solution", label: "Solution" },
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", v => setScrolled(v > 20));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "py-3" : "py-5"}`}
    >
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-between rounded-full px-5 py-2.5 transition-all ${scrolled ? "glass shadow-lg" : ""}`}>
          <a href="#" className="flex items-center gap-2 font-semibold text-lg">
            <div className="size-9 rounded-xl bg-gradient-to-br from-[var(--brand-2)] to-[var(--brand-3)] grid place-items-center text-white">
              <Eye className="size-5" />
            </div>
            EcoPath
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            {links.map(l => (
              <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">{l.label}</a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <Button className="rounded-full bg-[var(--brand-2)] hover:bg-[var(--brand)] text-white">Get Started</Button>
          </div>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Toggle menu">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-2 glass rounded-2xl p-4 space-y-2">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-muted">{l.label}</a>
            ))}
            <Button className="w-full rounded-full bg-[var(--brand-2)] hover:bg-[var(--brand)] text-white">Get Started</Button>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}

export function Footer() {
  const cols = [
    { title: "Product", links: ["Features", "How it works", "Roadmap", "Download"] },
    { title: "Company", links: ["About", "Contact", "Careers", "Press"] },
    { title: "Resources", links: ["Help Center", "Accessibility", "Community", "Blog"] },
    { title: "Legal", links: ["Privacy Policy", "Terms", "Cookies", "Licenses"] },
  ];
  return (
    <footer className="border-t border-border mt-16 pt-16 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2 font-semibold text-lg">
              <div className="size-9 rounded-xl bg-gradient-to-br from-[var(--brand-2)] to-[var(--brand-3)] grid place-items-center text-white">
                <Eye className="size-5" />
              </div>
              EcoPath
            </a>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm">
              Accessibility-first navigation built for blind and visually impaired travelers. Move freely. Move safely.
            </p>
            <div className="mt-6 flex gap-3">
              {["X", "in", "ig", "yt"].map(s => (
                <a key={s} href="#" aria-label={s} className="size-9 rounded-full glass grid place-items-center text-sm hover:bg-[var(--brand-2)] hover:text-white transition-colors">{s}</a>
              ))}
            </div>
          </div>
          {cols.map(c => (
            <div key={c.title}>
              <div className="font-semibold mb-4 text-sm">{c.title}</div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {c.links.map(l => <li key={l}><a href="#" className="hover:text-foreground transition-colors">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} EcoPath. All rights reserved.</div>
          <div>Crafted with care for accessibility.</div>
        </div>
      </div>
    </footer>
  );
}
