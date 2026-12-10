"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { motion } from "framer-motion";
import { CONTACT } from "@/data/portfolio";

/* When pinned sequences are replaced by plain stacked content. Keep in step with the same query in globals.css. */
export const STACK = "(prefers-reduced-motion: reduce), (max-height: 519px)";
/* Touch screens and narrow windows: the phone arrangement. */
export const COMPACT = "(max-width: 860px), (pointer: coarse)";

/* True once we are in the browser on a screen that gets the pinned, scroll-driven version of a section.
   The server and phones render only the stacked version, so they never pay for the other one. */
export function usePinned(offQuery: string) {
  return useSyncExternalStore(
    (notify) => {
      const m = window.matchMedia(offQuery);
      m.addEventListener("change", notify);
      return () => m.removeEventListener("change", notify);
    },
    () => !window.matchMedia(offQuery).matches,
    () => false,
  );
}

/* Has the visitor turned animations off? False on the server and on the first browser render, so the two always match. */
export function useStill() {
  return useSyncExternalStore(
    (notify) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", notify);
      return () => m.removeEventListener("change", notify);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/* ── drawn icons: one stroke family, no glyphs ── */
export function ArrowIcon({ dir = "ne", className = "icon" }: { dir?: "ne" | "e" | "s" | "n"; className?: string }) {
  const d = { ne: "M7 17 17 7M9 7h8v8", e: "M5 12h14M13 6l6 6-6 6", s: "M12 5v14M6 13l6 6 6-6", n: "M12 19V5M6 11l6-6 6 6" }[dir];
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Icon({ name, className = "icon" }: { name: "mail" | "phone" | "linkedin" | "github" | "doc" | "pin"; className?: string }) {
  const paths: Record<string, ReactNode> = {
    mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
    phone: <path d="M6.6 3.5h2.7l1.4 4.1-2 1.6a12 12 0 0 0 6.1 6.1l1.6-2 4.1 1.4v2.7a2 2 0 0 1-2.1 2 16.5 16.5 0 0 1-13.8-13.8 2 2 0 0 1 2-2.1z" />,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5c0-2 1.2-3 2.6-3s2.4 1 2.4 3V17" /></>,
    github: <path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.4a3 3 0 0 0-.9-2.3c2.9-.3 6-1.4 6-6.4a5 5 0 0 0-1.3-3.4 4.6 4.6 0 0 0-.1-3.4s-1.1-.3-3.6 1.3a12.3 12.3 0 0 0-6.4 0C6.2 1.8 5.1 2.1 5.1 2.1a4.6 4.6 0 0 0-.1 3.4A5 5 0 0 0 3.7 9c0 5 3.1 6.1 6 6.4a3 3 0 0 0-.9 2.3V21" />,
    doc: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>,
    pin: <><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  };
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

/* ── the arch: a tall rounded doorway the character stands in ── */
export function Arch({ className, tone = "forest" }: { className?: string; tone?: "forest" | "sage" | "deep" }) {
  return <div className={`arch arch-${tone}${className ? ` ${className}` : ""}`} aria-hidden="true" />;
}

/* ── the wordmark: a clay square is the full stop ── */
export function Wordmark({ big = false }: { big?: boolean }) {
  return (
    <span className={big ? "wordmark wordmark-big" : "wordmark"}>
      suyash<i className="wordmark-dot" aria-hidden="true" />
    </span>
  );
}

/* ── navigation ── */
const LINKS = [
  { href: "#why", label: "Why me" },
  { href: "#work", label: "Work" },
  { href: "#journey", label: "Journey" },
  { href: "#about", label: "About" },
];

export function Nav() {
  const [current, setCurrent] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);

  // the section being read lights its link (once per frame at most)
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      let cur: string | null = null;
      for (const l of LINKS) {
        const el = document.querySelector<HTMLElement>(l.href);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = l.href;
      }
      setCurrent(cur);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  // looping drawings only run while their section is near the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-off", !e.isIntersecting)),
      { rootMargin: "20% 0px" },
    );
    document.querySelectorAll("main > section").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const lensAt = hover ?? current;
  return (
    <header className="nav">
      <a href="#top" className="glass nav-logo" aria-label="Suyash Agrawal, back to top">
        <Wordmark />
      </a>
      <nav className="glass nav-links" aria-label="Sections" onMouseLeave={() => setHover(null)}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onMouseEnter={() => setHover(l.href)} onFocus={() => setHover(l.href)} onBlur={() => setHover(null)} aria-current={current === l.href ? "location" : undefined}>
            {lensAt === l.href && <motion.span layoutId="nav-lens" className="nav-lens" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="nav-label">{l.label}</span>
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <a href={CONTACT.resume} className="glass nav-resume" target="_blank" rel="noopener noreferrer">Resume <ArrowIcon /></a>
        <a href="#contact" className="btn btn-citrus nav-cta">Hire me</a>
      </div>
    </header>
  );
}

/* ── footer ── */
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-mark">
        <Wordmark big />
      </div>
      <div className="footer-row">
        <nav aria-label="Footer">
          {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href="#contact">Contact</a>
          <a href="#top">Back to top</a>
        </nav>
        <div className="footer-contact">
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          <span>Bengaluru, India · open to relocation</span>
        </div>
      </div>
      <p className="footer-fine">© 2026 Suyash Agrawal. Designed and built by hand in Next.js.</p>
    </footer>
  );
}
