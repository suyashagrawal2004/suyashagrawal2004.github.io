"use client";

import { useId, useState } from "react";
import { useReducedMotion } from "framer-motion";

/* Object illustrations, no people: a paper plane is the site's travelling motif
   ("I ship"), and each reason to hire gets one drawn object. One ink, one stroke weight. */

const INK = "#10231C";
const PAPER = "#FBF8F1";
const PAPER_SHADE = "#E4DECF";
const PAPER_DEEP = "#C9C1AE";
const FOREST = "#0E3B2E";
const FOREST_2 = "#15503F";
const DEEP = "#0A241C";
const SAGE = "#A8C3A0";
const CLAY = "#F0A07E";
const TERRACOTTA = "#C4572E";
const KRAFT = "#D9A86C";
const KRAFT_LIGHT = "#E7BF8A";
const KRAFT_DARK = "#C08A4E";
const TAPE = "#EED6A8";
const S = 2.5;

/* ── the paper plane: nose points along +x, centred on 0,0 ── */
export function PlaneShape({ stroke = INK }: { stroke?: string }) {
  return (
    <g strokeLinejoin="round" strokeWidth={S} stroke={stroke}>
      <path d="M56 0L-50 -26L-20 3Z" fill={PAPER} />
      <path d="M56 0L-20 3L-36 24Z" fill={PAPER_SHADE} />
      <path d="M56 0L-20 3L-12 13Z" fill={PAPER_DEEP} />
    </g>
  );
}

/* ── a shipped parcel, drawn isometric in a 300-unit box ── */
function Parcel() {
  return (
    <g stroke={INK} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
      <path d="M150 78L252 122L150 166L48 122Z" fill={KRAFT_LIGHT} />
      <path d="M48 122L150 166V262L48 218Z" fill={KRAFT} />
      <path d="M150 166L252 122V218L150 262Z" fill={KRAFT_DARK} />
      <path d="M191 96L211 105L109 149L89 140Z" fill={TAPE} strokeWidth="2" />
      <path d="M89 140L109 149V180L89 171Z" fill={TAPE} strokeWidth="2" />
      <path d="M170 178L232 151V190L170 217Z" fill={PAPER} strokeWidth="2" />
      <path d="M180 186v18M186 183v18M194 180v18M199 178v18M207 174v18M213 172v18" strokeWidth="2" />
    </g>
  );
}

/* the hero flight: a dashed trail draws itself while the plane flies it; click to throw again */
const FLIGHT = "M330 560 C 230 520, 150 430, 210 340 S 300 200, 350 110";
const LANDED = "translate(350 110) rotate(-61)";

export function HeroFlight({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [throwN, setThrowN] = useState(0);
  const id = useId().replace(/:/g, "");
  /* hold at the launch point for the first 0.4s, then fly */
  const timing = { dur: "3s", fill: "freeze", calcMode: "spline", keyTimes: "0;0.14;1", keySplines: "0 0 1 1;0.45 0 0.2 1" } as const;
  return (
    <button type="button" className={className} onClick={() => setThrowN((n) => n + 1)} aria-label="Throw the paper plane again">
      <svg key={throwN} viewBox="0 0 500 640" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <path id={`flight-${id}`} d={FLIGHT} />
          <mask id={`trail-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="500" height="640">
            <path d={FLIGHT} fill="none" stroke="#fff" strokeWidth="12" pathLength={1} strokeDasharray="1" strokeDashoffset={reduce ? 0 : 1}>
              {!reduce && <animate attributeName="stroke-dashoffset" values="1;1;0" {...timing} />}
            </path>
          </mask>
        </defs>
        <g transform="translate(262 517) scale(.45)"><Parcel /></g>
        <path d={FLIGHT} fill="none" stroke={CLAY} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 11" mask={`url(#trail-${id})`} />
        {reduce ? (
          <g transform={LANDED}><g transform="scale(1.4)"><PlaneShape /></g></g>
        ) : (
          <g>
            <animateMotion rotate="auto" keyPoints="0;0;1" {...timing}>
              <mpath href={`#flight-${id}`} />
            </animateMotion>
            <g className="plane-idle"><g transform="scale(1.4)"><PlaneShape /></g></g>
          </g>
        )}
      </svg>
    </button>
  );
}

/* ── one object per reason to hire ── */
export type ReasonObject = "parcel" | "chip" | "shield" | "laptop";

export function ReasonArt({ kind, className }: { kind: ReasonObject; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 300" aria-hidden="true">
      <g className="obj-float" strokeLinejoin="round" strokeLinecap="round">
        {kind === "parcel" && (
          <g>
            <ellipse cx="150" cy="268" rx="92" ry="12" fill={INK} opacity=".08" />
            <Parcel />
            <circle cx="150" cy="150" r="126" fill="none" stroke={CLAY} strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" opacity=".7" />
            <g className="art-orbit"><g transform="translate(236 58) rotate(43) scale(.62)"><PlaneShape /></g></g>
          </g>
        )}
        {kind === "chip" && (
          <g>
            <g stroke={INK} strokeWidth="4">
              {[105, 135, 165, 195].map((p, n) => (
                <g key={p} className="art-pin" style={{ "--d": `${n * 0.3}s` } as React.CSSProperties}>
                  <path d={`M${p} 62v22M${p} 216v22M62 ${p}h22M216 ${p}h22`} />
                </g>
              ))}
            </g>
            <rect x="84" y="84" width="132" height="132" rx="20" fill={FOREST} stroke={INK} strokeWidth={S} />
            <rect x="108" y="108" width="84" height="84" rx="12" fill={FOREST_2} stroke={SAGE} strokeWidth="2" />
            <path className="obj-spark" d="M150 122l7 21 21 7-21 7-7 21-7-21-21-7 21-7z" fill={CLAY} />
            <circle cx="122" cy="122" r="4" fill={SAGE} />
            <circle cx="178" cy="178" r="4" fill={PAPER} />
            <ellipse cx="150" cy="268" rx="80" ry="10" fill={INK} opacity=".08" />
          </g>
        )}
        {kind === "shield" && (
          <g>
            <ellipse cx="150" cy="268" rx="70" ry="10" fill={INK} opacity=".08" />
            <path d="M150 44l86 30v58c0 62-38 104-86 124-48-20-86-62-86-124v-58z" fill={FOREST} stroke={INK} strokeWidth={S} />
            <path d="M150 66l66 23v45c0 48-29 81-66 97-37-16-66-49-66-97v-45z" fill="none" stroke={SAGE} strokeWidth="2" opacity=".7" />
            <path className="art-draw" pathLength={1} d="M116 146l24 24 46-50" fill="none" stroke={PAPER} strokeWidth="10" />
          </g>
        )}
        {kind === "laptop" && (
          <g>
            <ellipse cx="150" cy="262" rx="118" ry="12" fill={INK} opacity=".08" />
            <rect x="62" y="92" width="176" height="122" rx="10" fill={DEEP} stroke={INK} strokeWidth={S} />
            <g strokeWidth="5">
              <path className="art-type" style={{ "--d": "0.15s" } as React.CSSProperties} d="M84 118h44" stroke={SAGE} />
              <path className="art-type" style={{ "--d": "0.29000000000000004s" } as React.CSSProperties} d="M96 136h70" stroke={CLAY} />
              <path className="art-type" style={{ "--d": "0.43000000000000005s" } as React.CSSProperties} d="M96 154h40" stroke={SAGE} />
              <path className="art-type" style={{ "--d": "0.5700000000000001s" } as React.CSSProperties} d="M108 172h58" stroke={PAPER} opacity=".8" />
              <path className="art-type" style={{ "--d": "0.7100000000000001s" } as React.CSSProperties} d="M84 190h30" stroke={SAGE} />
            </g>
            <path d="M40 214h220l18 22a6 6 0 0 1-5 9H27a6 6 0 0 1-5-9z" fill={PAPER} stroke={INK} strokeWidth={S} />
            <path d="M128 226h44" stroke={PAPER_DEEP} strokeWidth="4" />
            <g className="art-pop" style={{ "--d": "0.9s" } as React.CSSProperties} stroke={INK} strokeWidth="2">
              <rect x="190" y="40" width="74" height="40" rx="12" fill={PAPER} />
              <path d="M206 80l-4 12 14-12" fill={PAPER} />
              <rect x="24" y="52" width="62" height="34" rx="11" fill={CLAY} />
            </g>
            <circle cx="214" cy="60" r="4" fill={TERRACOTTA} />
            <circle cx="228" cy="60" r="4" fill={SAGE} />
            <circle cx="242" cy="60" r="4" fill={FOREST} />
            <path d="M38 69h34" stroke={INK} strokeWidth="3" opacity=".6" />
          </g>
        )}
      </g>
    </svg>
  );
}

/* ── about: a desk still life instead of a portrait ── */
export function DeskScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 500" aria-hidden="true">
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* plant */}
        <g stroke={INK} strokeWidth={S}>
          <path d="M96 300c-30-30-34-70-10-96 6 34 18 58 10 96z" fill={SAGE} />
          <path d="M104 300c4-44 24-74 58-84-8 38-26 66-58 84z" fill="#8FB089" />
          <path d="M100 300c-8-50-2-92 22-120 10 44 6 84-22 120z" fill={SAGE} />
          <path d="M72 300h60l-8 52H80z" fill={TERRACOTTA} />
        </g>
        {/* laptop */}
        <g stroke={INK} strokeWidth={S}>
          <rect x="166" y="256" width="124" height="88" rx="7" fill={DEEP} />
          <path d="M152 344h152l8 12a3 3 0 0 1-3 5H147a3 3 0 0 1-3-5z" fill={PAPER} />
        </g>
        <g strokeWidth="4" strokeLinecap="round">
          <path d="M180 276h30" stroke={SAGE} />
          <path d="M190 290h52" stroke={CLAY} />
          <path d="M190 304h30" stroke={SAGE} />
          <path d="M200 318h40" stroke={PAPER} opacity=".7" />
        </g>
        {/* pendant lamp and its light */}
        <path d="M228 0v118" stroke={PAPER} strokeWidth="1.5" opacity=".35" />
        <path d="M198 152l30-36 30 36z" fill={CLAY} opacity=".08" />
        <path d="M150 360l50-208h56l50 208z" fill={CLAY} opacity=".07" />
        <path d="M198 152a30 30 0 0 1 60 0z" fill={TERRACOTTA} stroke={INK} strokeWidth={S} strokeLinejoin="round" />
        <circle cx="228" cy="156" r="6" fill={CLAY} />
        {/* mug with steam */}
        <g stroke={INK} strokeWidth={S}>
          <path d="M296 304h44v40a8 8 0 0 1-8 8h-28a8 8 0 0 1-8-8z" fill={CLAY} />
          <path d="M340 314h6a10 10 0 0 1 0 20h-6" fill="none" />
        </g>
        <g className="steam" fill="none" stroke={PAPER} strokeWidth="2.5" opacity=".55">
          <path d="M310 290c-6-8 6-14 0-24" />
          <path d="M324 292c-6-8 6-14 0-24" />
        </g>
        {/* the plane, mid-flight across the room */}
        <path d="M36 236q30-40 62-56" fill="none" stroke={CLAY} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity=".8" />
        <g transform="translate(120 170) rotate(-18) scale(.62)"><PlaneShape /></g>
        {/* desk */}
        <path d="M0 360h400" stroke={PAPER} strokeWidth="1.5" opacity=".25" />
        <rect x="0" y="360" width="400" height="140" fill={DEEP} opacity=".45" />
      </g>
    </svg>
  );
}
