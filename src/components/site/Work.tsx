"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { PROJECTS, type Project } from "@/data/portfolio";
import { ArrowIcon, STACK, usePinned } from "./Chrome";
import { isGliding, usePaging } from "./paging";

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

/* ── selected work as a book. Scrolling turns only the first TOP pages; the rest open by name, drag, swipe or arrow keys ── */
const N = PROJECTS.length;
const TOP = 3;
const SLOT = 62;      // vh of scroll the section reserves per page
const FLIP_MS = 820;  // a whole page, lifted, carried over and laid down
const POCKET_MS = 700; // the same on a phone
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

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
const POCKET_SEGS = 6;
const BEND = 15; // degrees the free edge leads the spine at mid-turn
const clampDeg = (d: number) => Math.min(180, Math.max(0, d));
const segAngle = (f: number, i: number, segs: number) => clampDeg(180 * f + BEND * Math.sin(Math.PI * clamp01(f)) * ((2 * i) / (segs - 1) - 1));
const midTurn = (v: number) => v > 0.001 && v < 0.999;

function Strip({ i, f, front, back, segs = SEGS }: { i: number; f: MotionValue<number>; front: React.ReactNode; back: React.ReactNode; segs?: number }) {
  const rotateY = useTransform(f, (v) => -(segAngle(v, i, segs) - (i ? segAngle(v, i - 1, segs) : 0)));
  const shade = useTransform(f, (v) => Math.abs(Math.sin((segAngle(v, i, segs) * Math.PI) / 180)) * 0.3);
  return (
    <motion.div className={i ? "strip strip-nested" : "strip"} style={{ rotateY }}>
      <div className="strip-face">
        <div className="strip-content" style={{ left: `${-i * 100}%` }}>{front}</div>
        <motion.i className="leaf-shade" style={{ opacity: shade }} />
      </div>
      <div className="strip-face strip-back">
        <div className="strip-content" style={{ left: `${-(segs - 1 - i) * 100}%` }}>{back}</div>
        <motion.i className="leaf-shade" style={{ opacity: shade }} />
      </div>
      {i < segs - 1 && <Strip i={i + 1} f={f} front={front} back={back} segs={segs} />}
    </motion.div>
  );
}

function Leaf({ k, pos }: { k: number; pos: MotionValue<number> }) {
  const f = useTransform(pos, (v) => (k < N - 1 ? clamp01(v - k) : 0));
  const [turning, setTurning] = useState(() => midTurn(f.get()));
  useMotionValueEvent(f, "change", (v) => setTurning(midTurn(v)));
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

/* Which page the book is open at, and where it is between pages (pos), for both book layouts. */
function useBook(section: React.RefObject<HTMLElement | null>, flipMs: number) {
  const [page, setPage] = useState(0);
  const pos = useMotionValue(0);
  const step = useRef(0); // the scroll step last acted on
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  const show = (i: number) => {
    const to = Math.min(N - 1, Math.max(0, i));
    setPage(to);
    const far = Math.abs(to - pos.get());
    animate(pos, to, { duration: Math.min(1, flipMs / 1000 + 0.07 * Math.max(0, far - 1)) * Math.max(0.35, Math.min(1, far)), ease: [0.65, 0, 0.35, 1] });
  };

  const onStep = (i: number) => { step.current = i; show(i); };
  usePaging(section, TOP, flipMs, "all", { sideways: false, onStep });
  // a link, the scrollbar or anything else that moves the page without paging
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (isGliding()) return;
    const s = Math.min(TOP - 1, Math.max(0, Math.round(v * (TOP - 1))));
    if (s !== step.current) onStep(s);
  });

  /* Open any page by hand. The scroll position is moved underneath (the book is pinned, so nothing shifts),
     so that scrolling on from an extra project leaves the section instead of paging back through the book. */
  const open = (i: number) => {
    const to = Math.min(N - 1, Math.max(0, i));
    show(to);
    const el = section.current;
    if (!el || isGliding()) return;
    const r = el.getBoundingClientRect();
    if (r.top > 2 || r.bottom < window.innerHeight - 2) return;
    step.current = Math.min(TOP - 1, to);
    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, r.top + window.scrollY + ((el.offsetHeight - window.innerHeight) * step.current) / (TOP - 1));
    root.style.scrollBehavior = "";
  };

  useEffect(() => {
    section.current?.setAttribute("data-buddy", PROJECTS[page].title);
  }, [section, page]);

  // left and right arrow keys, while the book fills the screen
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d || e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement | null)?.closest?.("input, textarea, select, [contenteditable]")) return;
      const r = section.current?.getBoundingClientRect();
      if (!r || r.top > 2 || r.bottom < window.innerHeight - 2) return;
      e.preventDefault();
      open(page + d);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return { page, pos, open, show };
}

/* Hold and drag sideways, with a mouse or a finger: the page comes along, and letting go finishes or undoes the turn.
   Left turns forward, right turns back. `single` is the one-page book, whose turned page is off screen. */
function useDragTurn(book: ReturnType<typeof useBook>, single: boolean) {
  const drag = useRef<{ id: number; x: number; y: number; t: number; on: boolean } | null>(null);
  const swallowClick = useRef(false);
  const { page, pos, open, show } = book;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swallowClick.current = false;
    if (e.button !== 0 || (e.target as HTMLElement).closest("[data-hscroll], .book-index")) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), on: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (e.pointerType === "mouse" && !(e.buttons & 1)) { drag.current = null; return; }
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.on) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { drag.current = null; return; }
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      d.on = true;
      swallowClick.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      pos.stop();
    }
    const reach = Math.min(560, e.currentTarget.clientWidth * (single ? 0.8 : 0.4));
    const frac = Math.min(0.98, Math.abs(dx) / reach);
    if (dx < 0) pos.set(page < N - 1 ? page + frac : page);
    // on the one-page book the returning page only shows past edge-on, so the first pixel starts it there
    else pos.set(page > 0 ? page - (single ? 0.46 + 0.54 * frac : frac) : page);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.on) return;
    const dx = e.clientX - d.x;
    const quick = Math.abs(dx) / (performance.now() - d.t) > 0.35;
    const far = Math.abs(dx) > Math.min(110, e.currentTarget.clientWidth * 0.18);
    if (Math.abs(dx) > 30 && (far || quick)) open(page + (dx < 0 ? 1 : -1));
    else show(page);
  };
  const onPointerCancel = () => {
    if (drag.current?.on) show(page);
    drag.current = null;
  };
  // a drag that ends over a link must not follow it
  const onClickCapture = (e: React.MouseEvent) => {
    if (swallowClick.current) { e.preventDefault(); e.stopPropagation(); swallowClick.current = false; }
  };
  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClickCapture, onDragStart: (e: React.DragEvent) => e.preventDefault() };
}

function WorkPinned({ section }: { section: React.RefObject<HTMLElement | null> }) {
  const book = useBook(section, FLIP_MS);
  const drag = useDragTurn(book, false);
  const { page, pos, open } = book;

  const entry = (p: Project, i: number) => (
    <li key={p.title}>
      <button type="button" className={i === page ? "on" : undefined} aria-current={i === page} onClick={() => open(i)}>
        <span className="bi-name">{p.title}</span>
        <i aria-hidden="true" />
        <span className="bi-page tabular">{i * 2 + 2}</span>
        {i < TOP && <small>{isSolo(p) ? "Solo" : "Team"} · {p.category}</small>}
      </button>
    </li>
  );

  return (
      <div className="work-sticky" {...drag}>
        <div className="work-head">
          <h2 className="display section-title">Selected work, <em className="accent">receipts included.</em></h2>
        </div>
        <div className="book-row">
        <nav className="book-index" aria-label="All projects">
          <h3 className="book-index-title">Top three</h3>
          <ol>{PROJECTS.slice(0, TOP).map(entry)}</ol>
          <h3 className="book-index-more">More projects</h3>
          <ol className="book-index-rest">{PROJECTS.slice(TOP).map((p, i) => entry(p, i + TOP))}</ol>
        </nav>
        <div className="book" role="group" aria-label={`Project book, open at ${PROJECTS[page].title}`}>
          <div className="book-cover" aria-hidden="true" />
          <div className="book-base">
            <LeftPage p={PROJECTS[0]} k={0} />
          </div>
          {PROJECTS.map((p, k) => (
            <Leaf key={p.title} k={k} pos={pos} />
          ))}
          <i className="book-spine" aria-hidden="true" />
        </div>
        </div>
        <p className="book-hint"><ArrowIcon dir="s" /> Scroll for the top three. Drag the page sideways, or pick a name, for the rest.</p>
      </div>
  );
}

/* ── on a narrow screen: one page at a time, bound on the left, turned by a swipe ── */
function PocketPage({ p, k, flow, onFlow }: { p: Project; k: number; flow: boolean; onFlow?: () => void }) {
  return (
    <div className="page pocket-page">
      <h3 className="display pk-title">{p.title}</h3>
      <p className="pk-cat">{p.category}</p>
      <p className="pk-who">{isSolo(p) ? "Solo build" : "Team · Appiness Interactive"}</p>
      {flow && p.flow ? (
        <ol className="page-flow">
          {p.flow.map((n, i) => (
            <li key={n.label}>
              <span className="tabular">{i + 1}</span>
              <b>{n.label}</b>
              <small>{n.note}</small>
            </li>
          ))}
        </ol>
      ) : (
        <>
          <p className="pk-summary">{p.summary}</p>
          {p.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="pk-shot" src={p.image} alt={`${p.title} screenshot`} />
          )}
          <Rows p={p} />
          <ul className="page-stack" aria-label="Built with">
            {p.stack.slice(0, 5).map((x) => <li key={x}>{x}</li>)}
          </ul>
        </>
      )}
      <div className="pk-foot">
        {p.url && (
          <a className="btn btn-citrus" href={p.url} target="_blank" rel="noopener noreferrer">
            Visit live <ArrowIcon />
          </a>
        )}
        {p.flow?.length ? (
          <button type="button" className="pk-flow" aria-pressed={flow} onClick={onFlow}>{flow ? "Overview" : "How it works"}</button>
        ) : null}
        <span className="page-num tabular" aria-hidden="true">{k + 1} / {N}</span>
      </div>
    </div>
  );
}

function PocketLeaf({ k, pos, current, flow, onFlow }: { k: number; pos: MotionValue<number>; current: boolean; flow: boolean; onFlow: () => void }) {
  const f = useTransform(pos, (v) => (k < N - 1 ? clamp01(v - k) : 0));
  const [state, setState] = useState(() => (midTurn(f.get()) ? "turning" : f.get() >= 0.999 ? "turned" : "flat"));
  useMotionValueEvent(f, "change", (v) => setState(midTurn(v) ? "turning" : v >= 0.999 ? "turned" : "flat"));
  const p = PROJECTS[k];
  return (
    <>
      <div className="leaf" style={{ zIndex: N - k, visibility: state === "flat" ? "visible" : "hidden" }} inert={!current}>
        <PocketPage p={p} k={k} flow={flow} onFlow={onFlow} />
      </div>
      {state === "turning" && (
        <div className="leaf leaf-curl" style={{ zIndex: N - k, "--segs": POCKET_SEGS } as React.CSSProperties} aria-hidden="true" inert>
          <Strip i={0} f={f} segs={POCKET_SEGS} front={<PocketPage p={p} k={k} flow={flow} />} back={<div className="page pocket-back" />} />
        </div>
      )}
    </>
  );
}

function PocketBook({ section }: { section: React.RefObject<HTMLElement | null> }) {
  const book = useBook(section, POCKET_MS);
  const drag = useDragTurn(book, true);
  const { page, pos, open } = book;
  const [flowAt, setFlowAt] = useState<number | null>(null);
  const [passing, setPassing] = useState(0); // the page the turn is passing through
  useMotionValueEvent(pos, "change", (v) => setPassing(Math.round(v)));
  const index = useRef<HTMLElement>(null);

  // keep the current project's name in view in the contents strip
  useEffect(() => {
    const nav = index.current;
    const b = nav?.querySelectorAll("button")[page];
    if (nav && b) nav.scrollTo({ left: b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
  }, [page]);

  // only the pages near the turn are built
  const first = Math.min(page, passing) - 1;
  const last = Math.max(page, passing) + 1;

  return (
    <div className="work-sticky pocket" {...drag}>
      <h2 className="display section-title">Selected <em className="accent">work</em></h2>
      <nav ref={index} className="pk-index" aria-label="All projects" data-hscroll>
        {PROJECTS.map((p, i) => (
          <Fragment key={p.title}>
            {i === TOP && <span className="pk-more">More</span>}
            <button type="button" className={i === page ? "on" : undefined} aria-current={i === page} onClick={() => open(i)}>
              {p.title}
            </button>
          </Fragment>
        ))}
      </nav>
      <div className="pk-book" role="group" aria-label={`Project book, open at ${PROJECTS[page].title}`}>
        {PROJECTS.map((p, k) =>
          k < first || k > last ? null : (
            <PocketLeaf key={p.title} k={k} pos={pos} current={k === page} flow={flowAt === k && k === page} onFlow={() => setFlowAt(flowAt === k ? null : k)} />
          ),
        )}
      </div>
      <p className="pk-hint">Swipe left or right to turn.<br />Swipe up to carry on.</p>
    </div>
  );
}

export function Work() {
  const ref = useRef<HTMLElement>(null);
  const pinned = usePinned(STACK);
  const wide = usePinned("(max-width: 980px)");
  const [all, setAll] = useState(false);
  return (
    <section ref={ref} className="work" id="work" style={{ height: `${(TOP - 1) * SLOT + 100}vh` }}>
      {!pinned ? (
        /* reduced motion and very short screens: stacked, the top three first */
        <div className="work-stack">
          {PROJECTS.slice(0, all ? N : TOP).map((p) => <Panel key={p.title} p={p} />)}
          {!all && <button type="button" className="btn btn-citrus work-all" onClick={() => setAll(true)}>Show {N - TOP} more projects</button>}
        </div>
      ) : wide ? (
        <WorkPinned section={ref} />
      ) : (
        <PocketBook section={ref} />
      )}
    </section>
  );
}
