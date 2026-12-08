"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { PROJECTS, type Project } from "@/data/portfolio";
import { ArrowIcon, usePinned } from "./Chrome";

function isSolo(p: Project) {
  return !p.context?.startsWith("Team");
}

/* Snake layout: row 1 runs left to right, row 2 right to left, so every arrow points at the next step. */
function snake(i: number, cols: number, last: boolean) {
  const row = Math.floor(i / cols);
  const forward = row % 2 === 0;
  const col = forward ? (i % cols) + 1 : cols - (i % cols);
  const arrow = last ? "none" : i % cols === cols - 1 ? "down" : forward ? "right" : "left";
  return { row: row + 1, col, arrow };
}

function Flow({ nodes }: { nodes: NonNullable<Project["flow"]> }) {
  return (
    <ol className="flow" aria-label="How it works, step by step">
      {nodes.map((n, i) => {
        const last = i === nodes.length - 1;
        const s3 = snake(i, 3, last);
        const s2 = snake(i, 2, last);
        return (
        <motion.li
          key={n.label}
          className="flow-node"
          data-a3={s3.arrow}
          data-a2={s2.arrow}
          style={{ "--c3": s3.col, "--r3": s3.row, "--c2": s2.col, "--r2": s2.row } as React.CSSProperties}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="flow-step tabular">{i + 1}</span>
          <b>{n.label}</b>
          <span>{n.note}</span>
          {!last && (
            <svg className="flow-arrow" viewBox="0 0 40 24" aria-hidden="true">
              <path d="M2 12h32M26 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </motion.li>
        );
      })}
    </ol>
  );
}

/* the big-number slot only takes counts, never words like "Live" or unmeasured percentages */
const isNumber = (v: string) => /^[\d.,]+\+?$/.test(v.trim());

function Panel({ p }: { p: Project }) {
  const [tab, setTab] = useState<"overview" | "architecture">("overview");
  const [open, setOpen] = useState(false);
  const stats = (p.stats ?? []).filter((s) => isNumber(s.value));
  const hasFlow = Boolean(p.flow?.length);
  return (
    <article className={open ? "panel open" : "panel"}>
      <header className="panel-head">
        <div>
          <h3 className="display panel-title">{p.title}</h3>
          <p className="panel-cat">{p.category}</p>
        </div>
        <span className={isSolo(p) ? "badge badge-solo" : "badge badge-team"}>{isSolo(p) ? "Solo build" : "Team · Appiness"}</span>
      </header>

      {hasFlow && (
        <div className="tabs" role="tablist" aria-label={`${p.title} views`}>
          {(["overview", "architecture"] as const).map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? "tab on" : "tab"} onClick={() => setTab(t)}>
              {t === "overview" ? "Overview" : "Architecture"}
            </button>
          ))}
        </div>
      )}

      <div className="panel-body">
        {tab === "architecture" && p.flow ? (
          <Flow nodes={p.flow} />
        ) : (
          <div className={p.image ? "overview with-shot" : "overview"}>
            <div>
              <p className="panel-summary">{p.description ?? p.summary}</p>
              <ul className="panel-points">
                {(p.highlights ?? []).slice(0, 3).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            {p.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="panel-shot" src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
            )}
          </div>
        )}
      </div>

      <footer className="panel-foot">
        {stats.length > 0 && (
          <dl className="panel-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="tabular">{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="panel-actions">
          <button type="button" className="panel-more" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? "Less" : "More details"}
          </button>
          <ul className="stack-chips" aria-label="Built with">
            {p.stack.slice(0, 6).map((s) => <li key={s}>{s}</li>)}
          </ul>
          {p.url && (
            <a className="btn btn-citrus" href={p.url} target="_blank" rel="noopener noreferrer">
              Visit live <ArrowIcon />
            </a>
          )}
        </div>
      </footer>
    </article>
  );
}

/* ── selected work as a book: every scroll turns exactly one page ── */
const N = PROJECTS.length;
const SLOT = 62;      // vh of scroll the section reserves per page
const FLIP_MS = 820;  // a whole page, lifted, carried over and laid down
const ease3 = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/* an eased scroll: the one way the book ever moves. While it runs, `busy` keeps other input out of the way. */
let busy = false;
function glide(from: number, to: number, ms: number) {
  const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms;
  const root = document.documentElement;
  root.style.scrollBehavior = "auto";
  busy = true;
  let t0 = -1;
  const step = (t: number) => {
    if (t0 < 0) t0 = t;
    const x = dur ? Math.min(1, (t - t0) / dur) : 1;
    window.scrollTo(0, from + (to - from) * ease3(x));
    if (x < 1) requestAnimationFrame(step);
    else { root.style.scrollBehavior = ""; busy = false; }
  };
  requestAnimationFrame(step);
}

function Rows({ p }: { p: Project }) {
  const stats = (p.stats ?? []).filter((s) => isNumber(s.value));
  if (!stats.length) return null;
  return (
    <dl className="page-rows">
      {stats.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <i aria-hidden="true" />
          <dd className="tabular">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function LeftPage({ p, k }: { p: Project; k: number }) {
  return (
    <div className="page page-left">
      <h3 className="display page-title">{p.title}</h3>
      <p className="page-cat">{p.category}</p>
      <p className="page-who">{isSolo(p) ? "Solo build" : "Team · Appiness Interactive"}</p>
      <p className="page-summary">{p.description ?? p.summary}</p>
      <Rows p={p} />
      <ul className="page-stack" aria-label="Built with">
        {p.stack.slice(0, 6).map((s) => <li key={s}>{s}</li>)}
      </ul>
      <span className="page-num tabular" aria-hidden="true">{k * 2 + 2}</span>
    </div>
  );
}

function RightPage({ p, k }: { p: Project; k: number }) {
  return (
    <div className="page page-right">
      {p.flow?.length ? (
        <>
          <h4 className="page-h">How it works</h4>
          <ol className="page-flow">
            {p.flow.map((n, i) => (
              <li key={n.label}>
                <span className="tabular">{i + 1}</span>
                <b>{n.label}</b>
                <small>{n.note}</small>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <>
          {p.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="page-shot" src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
          )}
          <ul className="page-points">
            {(p.highlights ?? []).slice(0, 2).map((h) => <li key={h}>{h}</li>)}
          </ul>
        </>
      )}
      <div className="page-foot">
        {p.url && (
          <a className="btn btn-citrus" href={p.url} target="_blank" rel="noopener noreferrer">
            Visit live <ArrowIcon />
          </a>
        )}
        <span className="page-num tabular" aria-hidden="true">{k * 2 + 3}</span>
      </div>
    </div>
  );
}

/* A turning page folds like paper: a stack of thin hinged strips, each a few degrees off its neighbour, so the bend reads as
   one smooth sheet. The free edge leads the spine a little at mid-turn. Only the page that is turning gets this; at rest a
   flat copy carries the links and the text for screen readers. */
const SEGS = 9;
const BEND = 15; // degrees the free edge leads the spine at mid-turn
const clampDeg = (d: number) => Math.min(180, Math.max(0, d));
const segAngle = (f: number, i: number) => clampDeg(180 * f + BEND * Math.sin(Math.PI * clamp01(f)) * ((2 * i) / (SEGS - 1) - 1));

function Strip({ i, f, front, back }: { i: number; f: MotionValue<number>; front: React.ReactNode; back: React.ReactNode }) {
  const rotateY = useTransform(f, (v) => -(segAngle(v, i) - (i ? segAngle(v, i - 1) : 0)));
  const shade = useTransform(f, (v) => Math.abs(Math.sin((segAngle(v, i) * Math.PI) / 180)) * 0.3);
  return (
    <motion.div className={i ? "strip strip-nested" : "strip"} style={{ rotateY }}>
      <div className="strip-face">
        <div className="strip-content" style={{ left: `${-i * 100}%` }}>{front}</div>
        <motion.i className="leaf-shade" style={{ opacity: shade }} />
      </div>
      <div className="strip-face strip-back">
        <div className="strip-content" style={{ left: `${-(SEGS - 1 - i) * 100}%` }}>{back}</div>
        <motion.i className="leaf-shade" style={{ opacity: shade }} />
      </div>
      {i < SEGS - 1 && <Strip i={i + 1} f={f} front={front} back={back} />}
    </motion.div>
  );
}

function Leaf({ k, progress }: { k: number; progress: MotionValue<number> }) {
  const f = useTransform(progress, (v) => (k < N - 1 ? clamp01(v * (N - 1) - k) : 0));
  const [turning, setTurning] = useState(false);
  useMotionValueEvent(f, "change", (v) => setTurning(v > 0.001 && v < 0.999));
  const zIndex = useTransform(f, (v) => (v > 0.5 ? 10 + k : 10 + N - k));
  const flatTurn = useTransform(f, (v) => (v > 0.5 ? -180 : 0));
  const next = PROJECTS[k + 1];
  const front = <RightPage p={PROJECTS[k]} k={k} />;
  const back = next ? <LeftPage p={next} k={k + 1} /> : <div className="page page-left" />;
  return (
    <>
      <motion.div className="leaf" style={{ rotateY: flatTurn, zIndex, visibility: turning ? "hidden" : "visible" }}>
        <div className="leaf-face leaf-front">{front}</div>
        <div className="leaf-face leaf-back">{back}</div>
      </motion.div>
      {turning && (
        <motion.div className="leaf leaf-curl" style={{ zIndex }} aria-hidden="true" inert>
          <Strip i={0} f={f} front={front} back={back} />
        </motion.div>
      )}
    </>
  );
}

function WorkPinned({ section: ref }: { section: React.RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(N - 1, Math.max(0, Math.round(v * (N - 1)))));
  });

  /* The book takes over the wheel while it is pinned: one gesture, one page, never a half-turned page.
     It lets go at either end so the page scrolls on, and it settles any stray scroll (a dragged scrollbar) onto a whole page. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const off = window.matchMedia("(max-width: 980px), (prefers-reduced-motion: reduce)");
    const geom = () => ({ top: el.getBoundingClientRect().top + window.scrollY, span: el.offsetHeight - window.innerHeight });
    const place = (i: number, g: { top: number; span: number }) => g.top + (g.span * i) / (N - 1);
    const pageAt = (y: number, g: { top: number; span: number }) => ((y - g.top) / g.span) * (N - 1);
    const inside = (y: number, g: { top: number; span: number }) => y >= g.top - 1 && y <= g.top + g.span + 1;
    const flipTo = (i: number, g: { top: number; span: number }) => glide(window.scrollY, place(i, g), FLIP_MS);
    const step = (s: number, d: number) => (d > 0 ? Math.floor(s + 0.001) + 1 : Math.ceil(s - 0.001) - 1);

    let lastT = 0;
    let prevAbs = 0;
    const onWheel = (e: WheelEvent) => {
      if (off.matches || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const dy = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1);
      if (!dy) return;
      const d = dy > 0 ? 1 : -1;
      const abs = Math.abs(dy);
      const now = performance.now();
      // a new gesture: after a pause, or a wheel notch that is not just a trackpad coasting to a stop
      const fresh = now - lastT > 110 || (abs >= 40 && abs >= prevAbs);
      lastT = now;
      prevAbs = abs;
      const g = geom();
      const y = window.scrollY;
      if (busy) { e.preventDefault(); return; }
      if (inside(y, g)) {
        const target = step(pageAt(y, g), d);
        if (target < 0 || target > N - 1) return; // past the first or last page: scroll on
        e.preventDefault();
        if (fresh) flipTo(target, g);
        return;
      }
      // arriving: stop at the first (or last) page instead of sailing past it
      if (d > 0 && y < g.top && y + dy > g.top) { e.preventDefault(); glide(y, g.top, 360); }
      else if (d < 0 && y > g.top + g.span && y + dy < g.top + g.span) { e.preventDefault(); glide(y, g.top + g.span, 360); }
    };

    const onKey = (e: KeyboardEvent) => {
      if (off.matches || e.ctrlKey || e.metaKey || e.altKey) return;
      if ((e.target as HTMLElement | null)?.closest?.("input, textarea, select, button, a, [contenteditable]")) return;
      const d = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey) ? 1
        : e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey) ? -1 : 0;
      if (!d) return;
      const g = geom();
      const y = window.scrollY;
      if (!inside(y, g)) return;
      const target = step(pageAt(y, g), d);
      if (target < 0 || target > N - 1) return;
      e.preventDefault();
      if (!busy) flipTo(target, g);
    };

    let idle = 0;
    const onScroll = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        if (busy || off.matches) return;
        const g = geom();
        const y = window.scrollY;
        if (y < g.top || y > g.top + g.span) return;
        const s = pageAt(y, g);
        if (Math.abs(s - Math.round(s)) > 0.003) glide(y, place(Math.round(s), g), 460);
      }, 180);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(idle);
    };
  }, [ref]);

  /* teleport: riffle through the pages to any project in well under a second */
  const teleport = (i: number) => {
    const el = ref.current;
    if (!el || busy) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    glide(window.scrollY, top + span * (i / (N - 1)), Math.min(900, 320 + 90 * Math.abs(i - active)));
  };

  return (
      <div className="work-sticky">
        <div className="work-head">
          <h2 className="display section-title">Selected work, <em className="accent">receipts included.</em></h2>
        </div>
        <div className="book-row">
        <nav className="book-index" aria-label="All projects">
          <h3 className="book-index-title">Contents</h3>
          <ol>
            {PROJECTS.map((p, i) => (
              <li key={p.title}>
                <button type="button" className={i === active ? "on" : undefined} aria-current={i === active} onClick={() => teleport(i)}>
                  <span className="bi-name">{p.title}</span>
                  <i aria-hidden="true" />
                  <span className="bi-page tabular">{i * 2 + 2}</span>
                  <small>{isSolo(p) ? "Solo" : "Team"} · {p.category}</small>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <div className="book" role="group" aria-label={`Project book, open at ${PROJECTS[active].title}`}>
          <div className="book-cover" aria-hidden="true" />
          <div className="book-base">
            <LeftPage p={PROJECTS[0]} k={0} />
          </div>
          {PROJECTS.map((p, k) => (
            <Leaf key={p.title} k={k} progress={scrollYProgress} />
          ))}
          <i className="book-spine" aria-hidden="true" />
        </div>
        </div>
        <p className="book-hint"><ArrowIcon dir="s" /> Scroll to turn the page, or pick a project from the contents</p>
      </div>
  );
}

export function Work() {
  const ref = useRef<HTMLElement>(null);
  const pinned = usePinned("(max-width: 980px), (prefers-reduced-motion: reduce)");
  return (
    <section ref={ref} className="work" id="work" style={{ height: `${(N - 1) * SLOT + 100}vh` }}>
      {pinned ? (
        <WorkPinned section={ref} />
      ) : (
        /* small screens and reduced motion: every project, stacked */
        <div className="work-stack">
          {PROJECTS.map((p) => <Panel key={p.title} p={p} />)}
        </div>
      )}
    </section>
  );
}

/* ── the short version: a hanging block swings across the screen; its string wipes one fact into the next ── */
const FACTS = [
  { num: "2", label: "live products I built alone" },
  { num: "4,556", label: "automated tests across them" },
  { num: "1,141", label: "commits, every one mine" },
  { num: "8.52", label: "B.Tech CGPA, VIT-AP University" },
];

function Fact({ i }: { i: number }) {
  const f = FACTS[i];
  return (
    <p className={`fact display${i % 2 ? " fact-alt" : ""}`} data-fact={i}>
      <span className="fact-num tabular">{f.num}</span>
      <span className="fact-label">{f.label}</span>
    </p>
  );
}

/* One layer holds all four facts and shows one of them; the swap is done in the frame loop, with no render in between. */
function FactLayer({ layerRef }: { layerRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div className="fact-layer" ref={layerRef} aria-hidden="true">
      {FACTS.map((_, i) => <Fact key={i} i={i} />)}
    </div>
  );
}

const HALF_MS = 2700; // one pass of the pendulum, edge to edge; it never stops

export function ShortVersion() {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const layerA = useRef<HTMLDivElement>(null);
  const layerB = useRef<HTMLDivElement>(null);
  const string = useRef<SVGLineElement>(null);
  const block = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    const a = layerA.current;
    const b = layerB.current;
    const line = string.current;
    const bob = block.current;
    if (!ref.current || !el || !a || !b || !line || !bob) return;

    let raf = 0;
    let clock = 0;      // ms of swing, advances only while the section is on screen
    let last = -1;
    let lastSwing = -1;
    let W = el.clientWidth;
    let H = el.clientHeight;
    const show = (layer: HTMLDivElement, idx: number) => {
      layer.querySelectorAll<HTMLElement>(".fact").forEach((f, i) => { f.style.display = i === idx ? "grid" : "none"; });
    };

    const draw = () => {
      if (!W || !H) return;
      const px = W / 2;
      const py = -H;
      const L = 1.85 * H;
      const small = W < 700;
      const hw = (small ? 0.44 : 0.34) * W;
      const clearText = Math.atan(hw / (1.25 * H)) * 1.08;
      // the block stays on screen at both ends of the swing, on phones too
      const thetaMax = Math.min(clearText, Math.asin((W / 2 - (small ? 40 : 90)) / L));

      // a real pendulum: slowest at the ends, fastest through the middle, never held anywhere
      const swing = Math.floor(clock / HALF_MS);
      const u = clock / HALF_MS - swing;
      const dir = swing % 2 === 0 ? 1 : -1;
      const theta = -dir * thetaMax * Math.cos(Math.PI * u);

      if (swing !== lastSwing) {
        lastSwing = swing;
        show(a, swing % FACTS.length);
        show(b, (swing + 1) % FACTS.length);
      }
      const bx = px + L * Math.sin(theta);
      const by = py + L * Math.cos(theta);
      const x0 = px + (0 - py) * Math.tan(theta);
      const x1 = px + (H - py) * Math.tan(theta);
      const left = `polygon(0px 0px, ${x0}px 0px, ${x1}px ${H}px, 0px ${H}px)`;
      const right = `polygon(${x0}px 0px, ${W}px 0px, ${W}px ${H}px, ${x1}px ${H}px)`;
      b.style.clipPath = dir > 0 ? left : right;
      a.style.clipPath = dir > 0 ? right : left;
      line.setAttribute("x1", String(px));
      line.setAttribute("y1", String(py));
      line.setAttribute("x2", String(bx));
      line.setAttribute("y2", String(by));
      bob.style.transform = `translate(${bx}px, ${by}px) rotate(${-theta}rad)`;
    };

    const tick = (time: number) => {
      if (last >= 0) clock += Math.min(64, time - last);
      last = time;
      draw();
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => { W = el.clientWidth; H = el.clientHeight; draw(); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = -1;
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    draw();
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  return (
    <section ref={ref} className="short" aria-labelledby="short-title">
      <div className="short-sticky" ref={stage}>
        <h2 id="short-title" className="display short-title">The short <span className="accent accent-light">version</span></h2>
        <FactLayer layerRef={layerA} />
        <FactLayer layerRef={layerB} />
        <svg className="short-string" aria-hidden="true"><line ref={string} stroke="currentColor" strokeWidth="1.5" /></svg>
        <div className="short-block" ref={block} aria-hidden="true"><span>SA</span></div>
      </div>
      {/* the same facts for screen readers, and for reduced motion */}
      <ul className="short-list">
        {FACTS.map((f) => (
          <li key={f.label}><b className="display tabular">{f.num}</b> {f.label}</li>
        ))}
      </ul>
    </section>
  );
}
