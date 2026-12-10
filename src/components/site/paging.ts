"use client";

import { useEffect, useRef, type RefObject } from "react";

/* Paging for the pinned sections: one wheel gesture, key press or swipe moves exactly one step, never a half step.
   The section is a tall element whose sticky child fills the screen; step i of n sits at i/(n-1) of its scroll span. */

const ease3 = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/* an eased scroll: the one way a paged section ever moves. While it runs, `busy` keeps other input out of the way. */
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

/** True while paging itself is moving the page. */
export const isGliding = () => busy;

const geom = (el: HTMLElement) => ({ top: el.getBoundingClientRect().top + window.scrollY, span: el.offsetHeight - window.innerHeight });

/** Riffle to step i, taking a little longer the further away it is. */
export function turnTo(el: HTMLElement | null, i: number, n: number, from: number) {
  if (!el || busy) return;
  const g = geom(el);
  glide(window.scrollY, g.top + (g.span * i) / (n - 1), Math.min(900, 320 + 90 * Math.abs(i - from)));
}

/**
 * @param n      number of steps
 * @param flipMs time one step takes
 * @param query  media query under which paging is on ("all" for always)
 * @param options.sideways  whether left/right swipes also step (off when the caller handles them itself)
 * @param options.onStep    called as soon as a move to step i starts
 */
export function usePaging(
  ref: RefObject<HTMLElement | null>,
  n: number,
  flipMs: number,
  query = "all",
  { sideways: swipeSideways = true, onStep }: { sideways?: boolean; onStep?: (i: number) => void } = {},
) {
  const heading = useRef(onStep);
  useEffect(() => { heading.current = onStep; });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = window.matchMedia(query);
    type G = ReturnType<typeof geom>;
    const place = (i: number, g: G) => g.top + (g.span * i) / (n - 1);
    const pageAt = (y: number, g: G) => ((y - g.top) / g.span) * (n - 1);
    const inside = (y: number, g: G) => y >= g.top - 2 && y <= g.top + g.span + 2;
    const step = (s: number, d: number) => (d > 0 ? Math.floor(s + 0.02) + 1 : Math.ceil(s - 0.02) - 1);
    /* the step a move in direction d would land on, or null when the section should let the page scroll on */
    const target = (d: number, g: G) => {
      const y = window.scrollY;
      if (!inside(y, g)) return null;
      const t = step(pageAt(y, g), d);
      return t < 0 || t > n - 1 ? null : t;
    };

    const go = (i: number, g: G, ms: number) => {
      heading.current?.(i);
      glide(window.scrollY, place(i, g), ms);
    };

    let lastT = 0;
    let prevAbs = 0;
    const onWheel = (e: WheelEvent) => {
      if (!on.matches || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const dy = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1);
      if (!dy) return;
      const d = dy > 0 ? 1 : -1;
      const abs = Math.abs(dy);
      const now = performance.now();
      // a new gesture: after a pause, or a wheel notch that is not just a trackpad coasting to a stop
      const fresh = now - lastT > 110 || (abs >= 40 && abs >= prevAbs);
      lastT = now;
      prevAbs = abs;
      flicked = false;
      const g = geom(el);
      const y = window.scrollY;
      if (busy) { e.preventDefault(); return; }
      if (inside(y, g)) {
        const t = target(d, g);
        if (t === null) return; // past the first or last page: scroll on
        e.preventDefault();
        if (fresh) go(t, g, flipMs);
        return;
      }
      // arriving: stop at the first (or last) page instead of sailing past it
      if (d > 0 && y < g.top && y + dy > g.top) { e.preventDefault(); go(0, g, 360); }
      else if (d < 0 && y > g.top + g.span && y + dy < g.top + g.span) { e.preventDefault(); go(n - 1, g, 360); }
    };

    const onKey = (e: KeyboardEvent) => {
      if (!on.matches || e.ctrlKey || e.metaKey || e.altKey) return;
      if ((e.target as HTMLElement | null)?.closest?.("input, textarea, select, button, a, [contenteditable]")) return;
      const d = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey) ? 1
        : e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey) ? -1 : 0;
      if (!d) return;
      const g = geom(el);
      const t = target(d, g);
      if (t === null) return;
      e.preventDefault();
      if (!busy) go(t, g, flipMs);
    };

    /* touch: a swipe up or left turns forward, down or right turns back */
    let flicked = false; // a finger flung the page natively (a tap on a link is not a flick)
    let down = false;
    let x0 = 0;
    let y0 = 0;
    let axis: "x" | "y" | null = null;
    let claimed = false; // this swipe belongs to the section, the page must not scroll with it
    let onStrip = false; // a swipe along a sideways list scrolls that list, nothing else
    const onStart = (e: TouchEvent) => {
      flicked = false;
      down = e.touches.length === 1;
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
      axis = null;
      claimed = false;
      onStrip = Boolean((e.target as HTMLElement | null)?.closest?.("[data-hscroll]"));
    };
    const onMove = (e: TouchEvent) => {
      if (!on.matches || !down || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - x0;
      const dy = e.touches[0].clientY - y0;
      if (!axis) {
        if (!dx && !dy) return;
        axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (axis === "y") claimed = busy ? inside(window.scrollY, geom(el)) : target(dy < 0 ? 1 : -1, geom(el)) !== null;
      }
      if (claimed && e.cancelable) e.preventDefault();
      else if (axis === "y") flicked = true;
    };
    const onEnd = (e: TouchEvent) => {
      if (!down) return;
      down = false;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      const sideways = swipeSideways && axis === "x" && !onStrip && el.contains(e.target as Node) && Math.abs(dx) > 45;
      const upDown = axis === "y" && claimed && Math.abs(dy) > 28;
      if (on.matches && !busy && (sideways || upDown)) {
        const g = geom(el);
        const t = target((sideways ? dx : dy) < 0 ? 1 : -1, g);
        if (t !== null) go(t, g, flipMs);
      }
      settle();
    };

    /* when scrolling stops, settle on a whole step */
    let idle = 0;
    let rest = window.scrollY; // where the page last came to rest
    const settle = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        if (busy || down) return;
        const y = window.scrollY;
        const from = rest;
        rest = y;
        if (!on.matches) return;
        const g = geom(el);
        if (y < g.top || y > g.top + g.span) return;
        // a flick from outside arrives at the first (or last) page rather than somewhere in the middle
        const arriving = flicked;
        flicked = false;
        if (arriving && from < g.top - 2) { go(0, g, 420); return; }
        if (arriving && from > g.top + g.span + 2) { go(n - 1, g, 420); return; }
        const s = pageAt(y, g);
        if (Math.abs(s - Math.round(s)) > 0.003) go(Math.round(s), g, 460);
      }, 180);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", settle, { passive: true });
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onEnd, { passive: true });
    window.addEventListener("touchcancel", onEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", settle);
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
      window.removeEventListener("touchcancel", onEnd);
      window.clearTimeout(idle);
    };
  }, [ref, n, flipMs, query, swipeSideways]);
}
