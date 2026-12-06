"use client";

import { useEffect, useRef, useState } from "react";

/* The opening: the page is first seen through the letters of SUYASH,
   then the camera dives into the crossbar of the A and the page is simply there. ~1.3s. */

const WORD = "SUYASH";
const HOLD = 420;
const ZOOM = 880;

export function Intro() {
  const [done, setDone] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }
    let cancelled = false;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const run = async () => {
      const c = canvas.current;
      const w = wrap.current;
      if (!c || !w) return;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const family = getComputedStyle(root).getPropertyValue("--font-bricolage").trim() || "sans-serif";
      try {
        await document.fonts.load(`800 100px ${family}`);
      } catch {
        /* fall back to whatever is loaded */
      }
      if (cancelled) return;

      const ctx = c.getContext("2d");
      if (!ctx) return;
      c.width = W * dpr;
      c.height = H * dpr;
      c.style.width = `${W}px`;
      c.style.height = `${H}px`;
      ctx.scale(dpr, dpr);

      // size the word to the screen
      ctx.font = `800 100px ${family}`;
      const w100 = ctx.measureText(WORD).width;
      const fs = Math.min((W * 0.9 * 100) / w100, H * 0.42);
      ctx.font = `800 ${fs}px ${family}`;
      ctx.textBaseline = "alphabetic";
      const m = ctx.measureText(WORD);
      const x = (W - m.width) / 2;
      const cap = m.actualBoundingBoxAscent;
      const baseline = H / 2 + cap / 2;

      // find the A's crossbar: scan the A's centre column for its lowest filled run
      const aw = ctx.measureText("A").width;
      const ax = x + ctx.measureText("SUYA").width - aw / 2;
      const probe = document.createElement("canvas");
      probe.width = Math.ceil(W);
      probe.height = Math.ceil(H);
      const pc = probe.getContext("2d");
      let oy = baseline - cap * 0.3;
      if (pc) {
        pc.font = ctx.font;
        pc.textBaseline = "alphabetic";
        pc.fillText(WORD, x, baseline);
        const col = pc.getImageData(Math.round(ax), 0, 1, Math.ceil(H)).data;
        let runStart = -1;
        let last: [number, number] | null = null;
        for (let y = 0; y < H; y++) {
          const on = col[y * 4 + 3] > 140;
          if (on && runStart < 0) runStart = y;
          if (!on && runStart >= 0) { last = [runStart, y]; runStart = -1; }
        }
        if (last) oy = (last[0] + last[1]) / 2;
      }

      // cream sheet with the word cut out of it
      ctx.fillStyle = "#f2eee3";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillText(WORD, x, baseline);
      w.classList.add("ready");

      c.style.transformOrigin = `${ax}px ${oy}px`;
      const anim = c.animate(
        [
          { transform: "scale(1)", opacity: 1, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
          { transform: "scale(1.05)", opacity: 1, offset: HOLD / (HOLD + ZOOM), easing: "cubic-bezier(0.55, 0, 0.7, 0.15)" },
          { transform: "scale(80)", opacity: 1, offset: 0.93 },
          { transform: "scale(100)", opacity: 0 },
        ],
        { duration: HOLD + ZOOM, easing: "linear", fill: "forwards" },
      );
      await anim.finished.catch(() => undefined);
      if (!cancelled) setDone(true);
    };

    run();
    return () => {
      cancelled = true;
      root.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (done) document.documentElement.style.overflow = "";
  }, [done]);

  if (done) return null;
  return (
    <div className="intro" ref={wrap} aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
