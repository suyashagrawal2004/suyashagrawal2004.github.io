"use client";

import { useEffect, useRef, useState } from "react";
import { usePinned } from "./Chrome";

/* One laptop for the whole page, and it moves as little as possible:
   it starts on the opening screen, glides up beside the name as you scroll, and stays there showing what is on screen.
   At "the short version" it grows out of that corner, a block marked SA swings across its screen wiping one fact
   into the next, and it folds back. Pressing it, at any size, shuts the lid; pressing again opens it.
   Every position is a function of the scroll, eased only enough to hide wheel steps: no springs, no wandering. */

const FACTS = [
  { num: "2", label: "live products built alone" },
  { num: "4,556", label: "automated tests" },
  { num: "1,141", label: "solo commits" },
  { num: "4", label: "AI providers in production" },
  { num: "3", label: "team products live at Appiness" },
  { num: "8.52", label: "B.Tech CGPA, VIT-AP" },
];

/* The section is the room the laptop opens into. Its words are here for screen readers and for reduced motion. */
export function ShortVersion() {
  return (
    <section className="short" aria-labelledby="short-title">
      <div className="short-sticky" aria-hidden="true" />
      <div className="short-words">
        <h2 id="short-title" className="display section-title">The short <span className="accent accent-light">version</span></h2>
        <ul className="short-list">
          {FACTS.map((f) => (
            <li key={f.label}><b className="display tabular">{f.num}</b> {f.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const HALF_MS = 2500; // one pass of the swinging block, edge to edge

const SAYS: Record<string, string> = { hero: "hello_", asm: "build", why: "why?", work: "work", short: "SA", creds: "certs", about: "hi :)", contact: "say hi", footer: "bye!" };

function screenText(section: HTMLElement, id: string) {
  if (id === "journey") {
    // the year of whichever milestone is nearest the middle of the screen
    let best = "";
    let near = Infinity;
    section.querySelectorAll<HTMLElement>(".milestone").forEach((m) => {
      const r = m.getBoundingClientRect();
      const d = Math.hypot(r.left + r.width / 2 - window.innerWidth / 2, r.top + r.height / 2 - window.innerHeight / 2);
      const year = m.querySelector(".milestone-when")?.textContent?.match(/\d{4}/)?.[0];
      if (r.width && year && d < near) { near = d; best = year; }
    });
    return best || "story";
  }
  return section.dataset.buddy || SAYS[id] || "SA";
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => { const t = clamp01(v); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* centre, screen width, screen height over width, how far open (0 to 1), visible */
type Pose = { x: number; y: number; w: number; r: number; e: number; o: number };

function Laptop() {
  const root = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("hello_");

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const stage = el.querySelector<HTMLElement>(".lt-facts")!;
    const [under, over] = stage.querySelectorAll<HTMLElement>(".lt-layer");
    const line = stage.querySelector("line")!;
    const bob = stage.querySelector<HTMLElement>(".lt-block")!;
    const hit = el.querySelector<HTMLButtonElement>(".lt-hit")!;
    let shut = false;
    let wasBig = false;
    let swinging = 0;
    let clock = 0; // ms of swing; stands still while the lid is shut
    let before = -1;
    let pass = -1;
    let raf = 0;
    let last = 0;
    let now: Pose | null = null;
    let typing = false;
    let stageW = 0;

    const setShut = (v: boolean) => {
      shut = v;
      el.classList.toggle("shut", v);
      hit.setAttribute("aria-label", v ? "Open the laptop lid" : "Close the laptop lid");
    };
    const toggle = () => setShut(!shut);

    const show = (layer: HTMLElement, i: number) => {
      layer.querySelectorAll<HTMLElement>(".lt-fact").forEach((f, k) => { f.style.display = k === i ? "grid" : "none"; });
    };
    /* a real pendulum hung above the screen: its string is the edge between this fact and the next */
    const swing = (t: number) => {
      if (before >= 0 && !shut) clock += Math.min(64, t - before);
      before = t;
      swinging = requestAnimationFrame(swing);
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W || !H) return;
      const py = -H;
      const L = 1.8 * H;
      const max = Math.min(Math.atan((0.34 * W) / (1.25 * H)) * 1.08, Math.asin(Math.min(0.9, (W / 2 - bob.offsetWidth * 0.75) / L)));
      const n = Math.floor(clock / HALF_MS);
      const dir = n % 2 === 0 ? 1 : -1;
      const theta = -dir * max * Math.cos(Math.PI * (clock / HALF_MS - n));
      if (n !== pass) {
        pass = n;
        show(under, n % FACTS.length);
        show(over, (n + 1) % FACTS.length);
      }
      const x0 = W / 2 + H * Math.tan(theta); // where the string crosses the top of the screen
      const x1 = W / 2 + 2 * H * Math.tan(theta); // and the bottom
      const left = `polygon(0px 0px, ${x0}px 0px, ${x1}px ${H}px, 0px ${H}px)`;
      const right = `polygon(${x0}px 0px, ${W}px 0px, ${W}px ${H}px, ${x1}px ${H}px)`;
      over.style.clipPath = dir > 0 ? left : right;
      under.style.clipPath = dir > 0 ? right : left;
      const bx = W / 2 + L * Math.sin(theta);
      const by = py + L * Math.cos(theta);
      line.setAttribute("x1", String(W / 2));
      line.setAttribute("y1", String(py));
      line.setAttribute("x2", String(bx));
      line.setAttribute("y2", String(by));
      bob.style.transform = `translate(${bx}px, ${by}px) rotate(${-theta}rad)`;
    };

    const aim = (): Pose => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const narrow = W <= 860;

      // the open laptop: as large as the screen comfortably allows
      // never let these reach zero, even in a very short window
      const room = Math.max(180, H - 230);
      const openW = narrow ? Math.min((W - 24) / 1.14, 520) : Math.min(960, W * 0.72, room / 0.6);
      const openR = narrow ? Math.max(0.62, Math.min(room / openW, 1.3)) : 0.6;
      if (Math.abs(openW - stageW) > 0.5) {
        stageW = openW;
        el.style.setProperty("--w", `${openW}px`);
      }

      // the resting place: beside the name in the menu bar
      const logo = document.querySelector(".nav-logo")?.getBoundingClientRect();
      const links = document.querySelector(".nav-links")?.getBoundingClientRect();
      const next = links?.width ? links : document.querySelector(".nav-actions")?.getBoundingClientRect();
      const gap = logo && next ? next.left - logo.right : 0;
      const dockW = Math.min(narrow ? 50 : 62, (gap - 14) / 1.14);
      const dock = logo && dockW >= 34
        ? { x: logo.right + 8 + (dockW * 1.14) / 2, y: logo.top + logo.height / 2, w: dockW, o: 1 }
        : { x: W / 2, y: 60, w: 40, o: 0 };

      // on a wide screen it first sits on the opening screen and rides up to its place with the scroll
      let { x, y, w, o } = dock;
      if (!narrow && H > 560) {
        const t = smooth(window.scrollY / (H * 0.7));
        x = mix(W * 0.485, dock.x, t * t); // up first, then across, clear of the words
        y = mix(H * 0.84, dock.y, t);
        w = mix(Math.min(150, W * 0.11), dock.w, t);
        o = mix(1, dock.o, t);
      }

      // the short version
      let e = 0;
      const short = document.querySelector(".short")?.getBoundingClientRect();
      if (short && document.querySelector<HTMLElement>(".short-sticky")?.offsetHeight) { // in very short windows the facts are a plain list
        const opening = (H * 0.3 - short.top) / (H * 0.5);
        const closing = (short.bottom - H * 0.5) / (H * 0.5);
        e = smooth(Math.min(opening, closing));
      }
      el.classList.toggle("big", e > 0.85); // full size: show how to use it
      if (e > 0.05 && !wasBig) setShut(false); // never arrive at the facts with the lid down
      wasBig = e > 0.05;
      if (e > 0.05 && !swinging) {
        before = -1;
        swinging = requestAnimationFrame(swing);
      } else if (e <= 0.05 && swinging) {
        cancelAnimationFrame(swinging);
        swinging = 0;
        clock = 0;
        pass = -1;
      }

      const mid = H * 0.5;
      const section = [...document.querySelectorAll<HTMLElement>("main > section, footer")].find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom > mid;
      });
      if (section) setText(screenText(section, section.classList[0]));

      return {
        x: mix(x, W / 2, e),
        y: mix(y, narrow ? H * 0.51 : H * 0.54, e),
        w: Math.exp(mix(Math.log(w), Math.log(openW), e)), // grows evenly to the eye
        r: mix(0.62, openR, e),
        e,
        o: typing ? 0 : mix(o, 1, e),
      };
    };

    const frame = (t: number) => {
      // some tools and previews shrink the page to a pixel for a moment: nothing sensible can be sized from that
      if (window.innerWidth < 200) { raf = 0; return; }
      const goal = aim();
      const k = now && last ? 1 - Math.exp(-(t - last) / 80) : 1;
      last = t;
      const from = now && Number.isFinite(now.w) ? now : goal;
      now = {
        x: mix(from.x, goal.x, k),
        y: mix(from.y, goal.y, k),
        w: mix(from.w, goal.w, k),
        r: mix(from.r, goal.r, k),
        e: mix(from.e, goal.e, k),
        o: mix(from.o, goal.o, Math.min(1, k * 1.6)),
      };
      const s = now.w / stageW;
      el.style.transform = `translate(${now.x - (stageW * s) / 2}px, ${now.y - (stageW * now.r * s) / 2}px) scale(${s})`;
      el.style.height = `${stageW * now.r}px`;
      el.style.opacity = String(now.o);
      el.classList.toggle("live", now.o > 0.5); // can be pressed whenever it can be seen
      // how tall the shut lid appears (tipped 94 degrees, seen from the same distance as in the CSS), so the base meets it
      const h = stageW * now.r;
      const far = stageW * 14;
      el.style.setProperty("--s", String(s));
      el.style.setProperty("--slab", `${(0.5698 * h * far) / (far - 0.9976 * h) - 0.5 * h}px`);
      el.style.setProperty("--label", String(clamp01(1 - now.e * 2.6)));
      el.style.setProperty("--facts", String(clamp01((now.e - 0.5) / 0.4)));
      const settled = Math.abs(goal.x - now.x) < 0.3 && Math.abs(goal.y - now.y) < 0.3 && Math.abs(goal.w - now.w) < 0.3 && Math.abs(goal.e - now.e) < 0.002 && Math.abs(goal.o - now.o) < 0.01;
      raf = settled ? 0 : requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
    };
    const focus = (ev: FocusEvent) => {
      typing = ev.type === "focusin" && Boolean((ev.target as HTMLElement).closest("input, textarea"));
      kick();
    };

    hit.addEventListener("click", toggle);
    kick();
    const late = window.setTimeout(kick, 1500); // fonts and the opening animation may have moved the menu
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    document.addEventListener("focusin", focus);
    document.addEventListener("focusout", focus);
    const mo = new MutationObserver(kick);
    const main = document.querySelector("main");
    if (main) mo.observe(main, { subtree: true, attributes: true, attributeFilter: ["data-buddy"] });
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(swinging);
      hit.removeEventListener("click", toggle);
      window.clearTimeout(late);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      document.removeEventListener("focusin", focus);
      document.removeEventListener("focusout", focus);
      mo.disconnect();
    };
  }, []);

  return (
    <div className="lt" ref={root}>
      <div className="lt-body">
        <div className="lt-lid" aria-hidden="true">
          <div className="lt-screen">
            <span key={text} className="lt-label" style={{ fontSize: `calc(var(--w) * ${Math.min(0.17, 1.15 / Math.max(5, text.length)).toFixed(3)})` }}>{text}</span>
            <div className="lt-facts">
              {[0, 1].map((layer) => (
                <div className="lt-layer" key={layer}>
                  {FACTS.map((f, i) => (
                    <p className="lt-fact" key={f.label} style={{ display: i === layer ? "grid" : "none" }}>
                      <b className="display tabular">{f.num}</b>
                      <span className="display">{f.label}</span>
                    </p>
                  ))}
                </div>
              ))}
              <p className="display lt-title">The short <span>version</span></p>
              <svg className="lt-string"><line /></svg>
              <div className="lt-block">SA</div>
            </div>
          </div>
          <div className="lt-back"><span className="display">SA</span></div>
        </div>
        <div className="lt-deck" aria-hidden="true"><i /></div>
        <p className="lt-hint" aria-hidden="true" />
      </div>
      <button type="button" className="lt-hit" aria-label="Close the laptop lid" />
    </div>
  );
}

export function Buddy() {
  const moving = usePinned("(prefers-reduced-motion: reduce)");
  return moving ? <Laptop /> : null;
}
