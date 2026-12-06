"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { PlaneShape } from "@/components/Illustrations";
import { ArrowIcon } from "./Chrome";

/* ── the whole stack: an exploded product that assembles as you scroll, then ships ── */

const INK = "#10231C";
const CX = 250;          // stack centre
const W = 150;           // half-width of a slab's top face
const H = W / 2;         // 2:1 isometric
const T = 34;            // slab thickness
const Y0 = 470;          // top-face centre of the bottom slab, assembled
const SPREAD = 115;      // extra gap per layer when exploded

type Layer = {
  name: string;
  sub: string;
  faces: [string, string, string]; // top, left, right
  art: React.ReactNode;
};

const diamond = (x: number, y: number, a: number) => `M${x} ${y - a / 2}L${x + a} ${y}L${x} ${y + a / 2}L${x - a} ${y}Z`;

function Cube({ x, y, a, h, faces }: { x: number; y: number; a: number; h: number; faces: [string, string, string] }) {
  return (
    <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
      <path d={`M${x - a} ${y - h}L${x} ${y + a / 2 - h}L${x} ${y + a / 2}L${x - a} ${y}Z`} fill={faces[1]} />
      <path d={`M${x} ${y + a / 2 - h}L${x + a} ${y - h}L${x + a} ${y}L${x} ${y + a / 2}Z`} fill={faces[2]} />
      <path d={diamond(x, y - h, a)} fill={faces[0]} />
    </g>
  );
}

const LAYERS: Layer[] = [
  {
    name: "Data",
    sub: "PostgreSQL 17, PostGIS, RLS on every table",
    faces: ["#C3D6BD", "#A8C3A0", "#8FAE87"],
    art: (
      <g stroke={INK} strokeWidth="2">
        <path d={diamond(0, 0, W * 0.62)} fill="none" opacity=".35" />
        <path d="M-34 -40v26a34 17 0 0 0 68 0v-26" fill="#FBF8F1" />
        <path d="M-34 -27a34 17 0 0 0 68 0" fill="none" opacity=".4" />
        <ellipse cx="0" cy="-40" rx="34" ry="17" fill="#E4DECF" />
      </g>
    ),
  },
  {
    name: "Backend",
    sub: "Audit log on every write, signed webhooks",
    faces: ["#F5B89B", "#F0A07E", "#D98762"],
    art: (
      <g>
        <Cube x={-44} y={4} a={30} h={30} faces={["#FBF8F1", "#E4DECF", "#C9C1AE"]} />
        <Cube x={44} y={4} a={30} h={30} faces={["#FBF8F1", "#E4DECF", "#C9C1AE"]} />
        <Cube x={0} y={-18} a={30} h={46} faces={["#FBF8F1", "#E4DECF", "#C9C1AE"]} />
      </g>
    ),
  },
  {
    name: "AI",
    sub: "Gemini, Claude, GPT, voice agents",
    faces: ["#D9774F", "#C4572E", "#A3421C"],
    art: (
      <g>
        <Cube x={0} y={6} a={56} h={10} faces={["#15503F", "#0E3B2E", "#0A241C"]} />
        <path className="asm-spark" d="M0 -58l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#FBF8F1" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    name: "Interface",
    sub: "Next.js 16, React 19, Tailwind",
    faces: ["#FBF8F1", "#E4DECF", "#C9C1AE"],
    art: (
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <path d={diamond(-34, -6, 54)} fill="#DCE7D8" />
        <path d={diamond(52, 8, 34)} fill="#F6DCCF" />
        <path d={diamond(6, 34, 26)} fill="#F2EEE3" />
      </g>
    ),
  },
];

function Slab({ i, layer, assemble, labelOpacity }: { i: number; layer: Layer; assemble: MotionValue<number>; labelOpacity: MotionValue<number> }) {
  const offset = (i - (LAYERS.length - 1) / 2) * SPREAD;
  const y = useTransform(assemble, (a) => -(1 - a) * offset);
  const x = useTransform(assemble, (a) => (1 - a) * (i % 2 ? 30 : -30));
  const top = Y0 - i * T;
  return (
    <motion.g style={{ x, y }}>
      <g transform={`translate(${CX} ${top})`}>
        <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
          <path d={`M${-W} 0L0 ${H}L0 ${H + T}L${-W} ${T}Z`} fill={layer.faces[1]} />
          <path d={`M0 ${H}L${W} 0L${W} ${T}L0 ${H + T}Z`} fill={layer.faces[2]} />
          <path d={`M0 ${-H}L${W} 0L0 ${H}L${-W} 0Z`} fill={layer.faces[0]} />
        </g>
        {layer.art}
      </g>
      <motion.g style={{ opacity: labelOpacity }}>
        <path d={`M${CX + W + 8} ${top + T / 2}H${CX + W + 52}`} stroke="rgba(242,238,227,.45)" strokeWidth="1.5" strokeDasharray="3 5" />
        <circle cx={CX + W + 8} cy={top + T / 2} r="4" fill="#F0A07E" />
        <text className="asm-name" x={CX + W + 64} y={top + T / 2 + 2}>{layer.name}</text>
        <text className="asm-sub" x={CX + W + 64} y={top + T / 2 + 30}>{layer.sub}</text>
      </motion.g>
    </motion.g>
  );
}

export function Assembly() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const still = useMotionValue(0.3);
  const p = reduce ? still : scrollYProgress;

  const assemble = useTransform(p, [0.12, 0.62], [0, 1]);
  const labelOpacity = useTransform(p, [0.34, 0.46], [1, 0]);
  const planeX = useTransform(p, [0.7, 0.96], [0, 330]);
  const planeY = useTransform(p, [0.7, 0.96], [0, -300]);
  const planeO = useTransform(p, [0.64, 0.7, 0.9, 0.97], [0, 1, 1, 0]);
  const [shipped, setShipped] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => setShipped(v > 0.68));
  const wordScale = useTransform(p, [0, 1], [1.08, 0.96]);
  const topY = Y0 - (LAYERS.length - 1) * T - H;

  return (
    <section ref={ref} className="asm" id="stack" aria-labelledby="asm-title">
      <div className="asm-sticky">
        <motion.p className="asm-word display" aria-hidden="true" style={reduce ? undefined : { scale: wordScale }}>SHIP</motion.p>
        <div className="asm-copy">
          <h2 id="asm-title" className="display section-title">Every layer, <em className="accent">one engineer.</em></h2>
          <p className="asm-lede">Taken apart, a product is four hard problems: the data, the backend, the AI and the interface. I build every layer myself, then put it together and ship it.</p>
          <div className={shipped ? "asm-shipped on" : "asm-shipped"}>
            <span className="live-dot" aria-hidden="true" /> Assembled and live:
            <a className="chip chip-link" href="https://edujobs.in" target="_blank" rel="noopener noreferrer">edujobs.in <ArrowIcon /></a>
            <a className="chip chip-link" href="https://zapfee.in" target="_blank" rel="noopener noreferrer">zapfee.in <ArrowIcon /></a>
          </div>
        </div>
        <div className="asm-art">
          <svg viewBox="0 0 820 790" role="img" aria-label="A product taken apart into four layers, data, backend, AI and interface, that assemble into one as you scroll">
            <ellipse cx={CX} cy={Y0 + H + T + 34} rx={W + 20} ry={(W + 20) / 2.6} fill="rgba(0,0,0,.22)" />
            {LAYERS.map((layer, i) => (
              <Slab key={layer.name} i={i} layer={layer} assemble={assemble} labelOpacity={labelOpacity} />
            ))}
            {!reduce && (
              <motion.g style={{ x: planeX, y: planeY, opacity: planeO }}>
                <g transform={`translate(${CX} ${topY - 26}) rotate(-42) scale(.9)`}><PlaneShape /></g>
              </motion.g>
            )}
          </svg>
        </div>
      </div>
    </section>
  );
}
