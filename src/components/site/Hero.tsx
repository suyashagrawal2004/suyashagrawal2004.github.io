"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { HeroFlight, ReasonArt, type ReasonObject } from "@/components/Illustrations";
import { Arch, ArrowIcon, COMPACT, STACK, usePinned, useStill } from "./Chrome";
import { turnTo, usePaging } from "./paging";

const ease = [0.16, 1, 0.3, 1] as const;

const rise = {
  hidden: { y: 28 },
  show: (i: number) => ({ y: 0, transition: { delay: 0.08 + i * 0.06, duration: 0.8, ease } }),
};

const PROOF = [
  { name: "EduJobs", note: "Live at edujobs.in", href: "https://edujobs.in", className: "proof-a" },
  { name: "ZapFee", note: "Live at zapfee.in", href: "https://zapfee.in", className: "proof-b" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <section ref={ref} className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <motion.h1 className="display hero-title" initial="hidden" animate="show">
            {["I ship", "whole AI", "products,"].map((line, i) => (
              <motion.span key={line} className="line" custom={i} variants={rise}>{line}</motion.span>
            ))}
            <motion.span className="line" custom={3} variants={rise}><em className="accent">alone.</em></motion.span>
          </motion.h1>
          <motion.p className="hero-lede" initial={{ y: 16 }} animate={{ y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease }}>
            I&apos;m <strong>Suyash Agrawal</strong>, an AI/ML Engineer at Appiness Interactive in Bengaluru. I design, build and run AI software end to end: the agents, the data, the interface and the tests.
          </motion.p>
          <motion.div className="hero-actions" initial={{ y: 16 }} animate={{ y: 0 }} transition={{ delay: 0.38, duration: 0.8, ease }}>
            <a className="btn btn-citrus btn-lg" href="#contact">Hire me <ArrowIcon dir="e" /></a>
            <a className="btn btn-outline btn-lg" href="#work">See the work</a>
          </motion.div>
          <motion.p className="hero-status" initial={{ y: 10 }} animate={{ y: 0 }} transition={{ delay: 0.46, duration: 0.8, ease }}>
            <span className="status-dot" /> Open to full-time roles, contracts and relocation, India and worldwide
          </motion.p>
        </div>

        <motion.div className="hero-scene" style={reduce ? undefined : { y: sceneY }}>
          <motion.div className="hero-arch-wrap" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.1, ease }}>
            <Arch tone="forest" className="hero-arch" />
          </motion.div>
          {PROOF.map((p, i) => (
            <motion.a
              key={p.name}
              className={`proof-card ${p.className}`}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.12, duration: 0.8, ease }}
            >
              <span className="live-dot" aria-hidden="true" />
              <span><b>{p.name}</b>{p.note}</span>
              <ArrowIcon />
            </motion.a>
          ))}
          <motion.p className="proof-chip tabular" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 0.8, ease }}>
            <b>4,556</b> automated tests
          </motion.p>
          <motion.div className="flight-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
            <HeroFlight className="flight" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── why hire me: a pinned sequence, the character swaps what he holds per reason ── */
type Reason = {
  art: ReasonObject;
  label: string;
  ghost: string;
  stat: { value: number; label: string };
  title: string;
  body: string;
  proof: { label: string; href?: string }[];
};

const REASONS: Reason[] = [
  {
    art: "parcel",
    label: "Ships alone",
    ghost: "ALONE",
    stat: { value: 2, label: "live products, built solo" },
    title: "I ship whole products, alone.",
    body: "EduJobs and ZapFee are live businesses I designed, built, tested and still run, from the database schema to deployment. Give me a problem, not a ticket.",
    proof: [
      { label: "edujobs.in", href: "https://edujobs.in" },
      { label: "zapfee.in", href: "https://zapfee.in" },
      { label: "1,141 solo commits" },
    ],
  },
  {
    art: "chip",
    label: "Real AI",
    ghost: "AI",
    stat: { value: 4, label: "AI providers in production" },
    title: "Production AI, not demos.",
    body: "Gemini summaries that only ever see contact-masked chats. Claude vision reading UPI payment screenshots into strict JSON, with a person approving each one. Voice and tool-calling agents at Appiness.",
    proof: [{ label: "Gemini 2.5 Flash" }, { label: "Claude Haiku 4.5" }, { label: "GPT-4o-mini" }, { label: "ElevenLabs" }],
  },
  {
    art: "shield",
    label: "Built to last",
    ghost: "TESTED",
    stat: { value: 4556, label: "automated tests" },
    title: "Built to keep running.",
    body: "Row-level security on every table, an audit log on every write, HMAC-signed payment webhooks, and automated tests across all of it. Things I ship keep working after I log off.",
    proof: [{ label: "4,556 automated tests" }, { label: "83 tables and models under RLS" }],
  },
  {
    art: "laptop",
    label: "On a team",
    ghost: "TEAM",
    stat: { value: 3, label: "team products live at Appiness" },
    title: "Already shipping on a team.",
    body: "AI/ML Engineer at Appiness Interactive since January 2026, contributing to voice agents (Vola), omnichannel agents (Saha) and clinic software (Smart Physio) in production.",
    proof: [
      { label: "vola.appyverse.ai", href: "https://vola.appyverse.ai/" },
      { label: "Internship certificate", href: "/assets/Suyash_Agrawal_Internship_Completion_Certificate.pdf" },
    ],
  },
];

/* the static version (small screens, reduced motion) */
function ReasonBody({ r }: { r: Reason }) {
  return (
    <>
      <h3 className="display reason-title">{r.title}</h3>
      <p className="reason-body">{r.body}</p>
      <ul className="proof-chips">
        {r.proof.map((p) => (
          <li key={p.label}>
            {p.href ? (
              <a className="chip chip-link" href={p.href} target="_blank" rel="noopener noreferrer">{p.label} <ArrowIcon /></a>
            ) : (
              <span className="chip">{p.label}</span>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

/* the pinned version: the title lifts in word by word, the body follows, the proof pops in one chip at a time */
function ReasonLive({ r }: { r: Reason }) {
  return (
    <>
      <h3 className="display reason-title" aria-label={r.title}>
        {r.title.split(" ").map((w, i) => (
          <span className="word-mask" key={i} aria-hidden="true">
            <motion.span className="word" initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ delay: 0.04 + i * 0.06, duration: 0.75, ease }}>{w}</motion.span>
          </span>
        ))}
      </h3>
      <motion.p className="reason-body" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7, ease }}>{r.body}</motion.p>
      <ul className="proof-chips">
        {r.proof.map((p, i) => (
          <motion.li key={p.label} initial={{ opacity: 0, scale: 0.6, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1, type: "spring", stiffness: 420, damping: 18 }}>
            {p.href ? (
              <a className="chip chip-link" href={p.href} target="_blank" rel="noopener noreferrer">{p.label} <ArrowIcon /></a>
            ) : (
              <span className="chip">{p.label}</span>
            )}
          </motion.li>
        ))}
      </ul>
    </>
  );
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const c = animate(0, to, {
      duration: 1.5,
      ease,
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v).toLocaleString("en-US"); },
    });
    return () => c.stop();
  }, [to]);
  return <span ref={ref} className="tabular">{to.toLocaleString("en-US")}</span>;
}

/* a small burst of confetti-dots each time the object changes */
const BURST = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : 0);
  const r = 120 + (i % 3) * 38;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.8, c: ["#F2C94C", "#F0A07E", "#A8C3A0", "#C4572E"][i % 4], s: 7 + (i % 3) * 3 };
});

function Burst() {
  return (
    <div className="why-burst" aria-hidden="true">
      {BURST.map((b, i) => (
        <motion.i
          key={i}
          style={{ width: b.s, height: b.s, background: b.c }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: b.x, y: b.y, opacity: 0, scale: 0.3 }}
          transition={{ duration: 0.95, ease, delay: 0.1 }}
        />
      ))}
    </div>
  );
}

function WhyPinned({ section: ref }: { section: React.RefObject<HTMLElement | null> }) {
  const reduce = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  // on a phone each swipe moves one reason; with a mouse the reasons follow the scroll
  const compact = !usePinned(COMPACT);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = REASONS.length;
    setActive(Math.min(n - 1, Math.max(0, compact ? Math.round(v * (n - 1)) : Math.floor(v * n))));
  });
  usePaging(ref, REASONS.length, 650, COMPACT);
  useEffect(() => {
    ref.current?.setAttribute("data-buddy", REASONS[active].ghost);
  }, [ref, active]);
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const ghostX = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  // the object leans toward the pointer, a little
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotY = useSpring(useTransform(px, [-1, 1], [-10, 10]), { stiffness: 110, damping: 15 });
  const rotX = useSpring(useTransform(py, [-1, 1], [8, -8]), { stiffness: 110, damping: 15 });
  const lean = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    if (compact) { turnTo(el, i, REASONS.length, active); return; }
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * ((i + 0.5) / REASONS.length), behavior: "smooth" });
  };

  const r = REASONS[active];
  return (
      <div className={`why-sticky tone-${active}`}>
        <motion.p className="why-ghost display" aria-hidden="true" style={reduce ? undefined : { x: ghostX }}>
          <AnimatePresence mode="wait">
            <motion.span key={active} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.5, ease }}>{r.ghost}</motion.span>
          </AnimatePresence>
        </motion.p>
        <div className="why-grid">
          <div className="why-copy">
            <h2 className="display section-title why-heading">
              Why hire <em className="accent accent-light">me</em>
              <svg className="why-scribble" viewBox="0 0 200 14" aria-hidden="true" preserveAspectRatio="none">
                <motion.path d="M3 9 C 40 2, 70 13, 104 6 S 170 3, 197 8" fill="none" stroke="#C4572E" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3, ease }} />
              </svg>
            </h2>
            <div className="reason-tabs" role="tablist" aria-label="Reasons">
              {REASONS.map((x, i) => (
                <button key={x.title} type="button" role="tab" aria-selected={i === active} className={i === active ? "reason-tab on" : "reason-tab"} onClick={() => jump(i)}>
                  {i === active && <motion.span className="reason-pill" layoutId="reason-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span>{x.label}</span>
                </button>
              ))}
            </div>
            <div className="reason-stage" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={active} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.22 }}>
                  <ReasonLive r={r} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="reason-nav">
              <div className="reason-rail" aria-hidden="true"><motion.i style={{ width: fill }} /></div>
            </div>
          </div>
          <div className="why-scene" onPointerMove={reduce ? undefined : lean} onPointerLeave={() => { px.set(0); py.set(0); }}>
            <Arch tone="sage" className="why-arch" />
            <div className="why-orbit" aria-hidden="true"><i /><i /><i /></div>
            <div className="why-orbit why-orbit-2" aria-hidden="true"><i /><i /></div>
            {["a", "b", "c", "d", "e"].map((k) => <i key={k} className={`why-spark why-spark-${k}`} aria-hidden="true" />)}
            <motion.div className="why-tilt" style={reduce ? undefined : { rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  className="why-art-wrap"
                  initial={{ opacity: 0, y: 40, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -24, scale: 0.9 }}
                  transition={{ duration: 0.55, ease }}
                >
                  <ReasonArt kind={r.art} className="why-art" />
                  <Burst />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <AnimatePresence mode="wait">
              <motion.div key={active} className="why-stat" initial={{ opacity: 0, x: 36, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.5, ease, delay: 0.12 }}>
                <div className="why-stat-in">
                  <b className="display"><CountUp to={r.stat.value} /></b>
                  <span>{r.stat.label}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
  );
}

export function WhyHire() {
  const ref = useRef<HTMLElement>(null);
  const pinned = usePinned(STACK);
  return (
    <section ref={ref} className="why" id="why" style={{ height: `${REASONS.length * 85 + 15}vh` }}>
      {pinned ? (
        <WhyPinned section={ref} />
      ) : (
        /* reduced motion and very short screens: every reason in order */
        <div className="why-list">
          {REASONS.map((x) => (
            <div className="why-item" key={x.title}>
              <div className="why-item-figure"><ReasonArt kind={x.art} className="why-item-art" /></div>
              <ReasonBody r={x} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
