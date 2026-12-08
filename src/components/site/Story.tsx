"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, useReducedMotion, AnimatePresence, type MotionValue } from "framer-motion";
import { DeskScene, PlaneShape } from "@/components/Illustrations";
import { CERTIFICATIONS, CONTACT, JOURNEY, SKILL_GROUPS } from "@/data/portfolio";
import { Arch, ArrowIcon, Icon, usePinned } from "./Chrome";

/* ── the journey's flight: a hand-drawn, uneven route with a loop; the plane flies it as you scroll ── */
const ROUTE = "M6 62 C 40 72, 62 30, 98 44 C 130 56, 142 80, 172 64 C 202 48, 200 14, 176 14 C 152 14, 154 50, 186 52 C 222 54, 238 22, 270 30 C 298 37, 312 60, 344 42";

function FlightPath({ progress }: { progress: MotionValue<number> }) {
  const path = useRef<SVGPathElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const place = (v: number) => {
    const p = path.current;
    if (!p || !plane.current || !trail.current) return;
    const len = p.getTotalLength();
    const at = Math.max(0.5, Math.min(len - 0.5, v * len));
    const a = p.getPointAtLength(at - 0.5);
    const b = p.getPointAtLength(at + 0.5);
    const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    const pt = p.getPointAtLength(at);
    plane.current.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${deg}) scale(.3)`);
    trail.current.style.strokeDashoffset = String(1 - v);
  };
  useMotionValueEvent(progress, "change", place);
  useEffect(() => place(progress.get()));
  return (
    <svg className="journey-flight" viewBox="0 0 350 96" aria-hidden="true">
      <path ref={path} d={ROUTE} fill="none" stroke="rgba(242,238,227,.3)" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />
      <path ref={trail} d={ROUTE} fill="none" stroke="#F2EEE3" strokeWidth="2" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
      <g ref={plane}><g className="flight-wobble"><PlaneShape /></g></g>
    </svg>
  );
}

/* ── journey: newest first, because the latest work matters most ── */
const MILESTONES = [...JOURNEY].reverse();
/* hold on the newest milestone first, then travel back in time */
const travelled = (v: number) => Math.min(1, Math.max(0, (v - 0.12) / 0.76));

function JourneyPinned({ section: ref }: { section: React.RefObject<HTMLElement | null> }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => {
    const track = trackRef.current;
    if (!track) return 0;
    const travel = Math.max(0, track.scrollWidth - window.innerWidth + 80);
    return -travelled(v) * travel;
  });
  const travel = useTransform(scrollYProgress, travelled);

  return (
      <div className="journey-sticky">
        <div className="journey-head">
          <h2 className="display section-title">The journey <em className="accent">so far</em></h2>
          <FlightPath progress={travel} />
        </div>
        <motion.div ref={trackRef} className="journey-track" style={reduce ? undefined : { x }}>
          <svg className="journey-path" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 10 Q 12.5 0 25 10 T 50 10 T 75 10 T 100 10" fill="none" stroke="currentColor" strokeWidth=".5" strokeDasharray="1.2 1.6" vectorEffect="non-scaling-stroke" />
          </svg>
          {MILESTONES.map((m, i) => (
            <article key={m.title} className={`milestone ${i % 2 ? "low" : "high"}${i === 0 ? " now" : ""}`}>
              <p className="milestone-when">{m.when}</p>
              <h3 className="milestone-title">{m.title}</h3>
              <p className="milestone-place"><Icon name="pin" className="icon icon-sm" /> {m.place}</p>
              <p className="milestone-detail">{m.detail}</p>
              {m.proof && (
                <ul className="milestone-proof">
                  {m.proof.map((p) => (
                    <li key={p.href}>
                      <a href={p.href} target="_blank" rel="noopener noreferrer"><Icon name="doc" className="icon icon-sm" /> {p.label}</a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </motion.div>
      </div>
  );
}

export function Journey() {
  const ref = useRef<HTMLElement>(null);
  const pinned = usePinned("(max-width: 860px), (prefers-reduced-motion: reduce)");
  return (
    <section ref={ref} className="journey" id="journey" style={{ height: `${MILESTONES.length * 55 + 60}vh` }}>
      {pinned ? (
        <JourneyPinned section={ref} />
      ) : (
        <ol className="journey-list">
          {MILESTONES.map((m) => (
            <li key={m.title} className="milestone">
              <p className="milestone-when">{m.when}</p>
              <h3 className="milestone-title">{m.title}</h3>
              <p className="milestone-place"><Icon name="pin" className="icon icon-sm" /> {m.place}</p>
              <p className="milestone-detail">{m.detail}</p>
              {m.proof && (
                <ul className="milestone-proof">
                  {m.proof.map((p) => (
                    <li key={p.href}><a href={p.href} target="_blank" rel="noopener noreferrer"><Icon name="doc" className="icon icon-sm" /> {p.label}</a></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

/* ── certificates and the stack ── */
export function Credentials() {
  return (
    <section className="creds" id="credentials" aria-labelledby="creds-title">
      <h2 id="creds-title" className="display section-title">Certified, <em className="accent accent-light">with paperwork</em></h2>
      <div className="cert-grid">
        {CERTIFICATIONS.map((c, i) => (
          <motion.a
            key={c.title}
            className="cert"
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ y: 30 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: (i % 4) * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
          >
            <b className="cert-title">{c.title}</b>
            <span className="cert-detail">{c.issuer} · {c.detail}</span>
            <span className="cert-view">View PDF <ArrowIcon /></span>
          </motion.a>
        ))}
      </div>

      <h2 className="display section-title stack-title">What I <em className="accent accent-light">work with</em></h2>
      <div className="stack-groups">
        {SKILL_GROUPS.map((g) => (
          <div key={g.title} className="stack-group">
            <h3>{g.title}</h3>
            <ul>{g.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── about: the stand-in, and the person ── */
export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-grid">
        <figure className="about-figure" aria-hidden="true">
          <motion.div
            className="about-portrait"
            initial={{ clipPath: "inset(30% 0 0 0 round 200px 200px 24px 24px)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0 round 200px 200px 24px 24px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Arch tone="forest" className="about-arch" />
            <DeskScene className="about-desk" />
          </motion.div>
        </figure>
        <div className="about-copy">
          <h2 id="about-title" className="display section-title">Hi, I&apos;m <em className="accent">Suyash</em></h2>
          <p>I&apos;m an AI/ML engineer who likes owning the whole thing. EduJobs and ZapFee are mine from the first commit to production: the PostgreSQL schemas, the AI features, the interfaces, the thousands of tests and the deployments.</p>
          <p>At Appiness Interactive I build with a team on production AI: voice agents that make calls at scale, tool-calling agents on web and WhatsApp, and clinic software.</p>
          <p>I studied Computer Science at VIT-AP University and graduated in 2026 with a CGPA of 8.52. I&apos;m open to full-time roles, contracts and collaborations, in India or anywhere in the world.</p>
          <dl className="about-facts">
            <div><dt>Based in</dt><dd>Bengaluru, ready to relocate</dd></div>
            <div><dt>Now</dt><dd>AI/ML Engineer, Appiness Interactive</dd></div>
            <div><dt>Studied</dt><dd>B.Tech CSE, VIT-AP University</dd></div>
            <div><dt>Off the clock</dt><dd>Organised a Red Cross blood donation camp</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ── contact: a form that writes the email for you, plus direct lines ── */
const REASONS = ["Full-time role", "Contract", "Collaboration", "Just saying hi"];

export function Contact() {
  const [reason, setReason] = useState(REASONS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState({ subject: "", body: "" });
  const sent = status === "sent";

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const f = new FormData(e.currentTarget);
    if (String(f.get("_honey") ?? "")) return; // bots fill the hidden field
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    const next: Record<string, string> = {};
    if (!name) next.name = "Add your name so I know who's writing.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "That email doesn't look right. Check for a typo.";
    if (message.length < 10) next.message = "Add a line or two about what you have in mind.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("sending");
    const subject = `Portfolio: ${reason} from ${name}`;
    setDraft({ subject, body: `${message}\n\n${name}\n${email}` });
    // Web3Forms relays the form to the inbox; a static site has no server of its own to send mail.
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: CONTACT.web3formsKey, subject, from_name: name, name, email, topic: reason, message }),
        signal: AbortSignal.timeout(12000),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error("send failed");
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="display section-title contact-title">Let&apos;s build <em className="accent">something.</em></h2>
      <p className="contact-lede">Hiring for an AI/ML role, need a product built, or want to collaborate? Tell me about it. I&apos;ll reply from {CONTACT.email}.</p>
      <div className="contact-grid">
        <motion.div
          className="form-card"
          initial={{ y: 40 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="sent" className="form-sent" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <svg className="sent-plane" viewBox="-70 -40 140 80" aria-hidden="true"><g transform="rotate(-14)"><PlaneShape /></g></svg>
                <h3 className="display">Message sent</h3>
                <p>It&apos;s in my inbox. I&apos;ll reply to the email you gave.</p>
                <button type="button" className="btn btn-outline-ink" onClick={() => setStatus("idle")}>Write another</button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="field">
                  <label htmlFor="c-name">Your name</label>
                  <input id="c-name" name="name" autoComplete="name" placeholder="Priya Sharma" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "e-name" : undefined} />
                  {errors.name && <p id="e-name" className="field-error">{errors.name}</p>}
                </div>
                <div className="field">
                  <label htmlFor="c-email">Your email</label>
                  <input id="c-email" name="email" type="email" autoComplete="email" placeholder="priya@company.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "e-email" : undefined} />
                  {errors.email && <p id="e-email" className="field-error">{errors.email}</p>}
                </div>
                <fieldset className="field">
                  <legend>What&apos;s it about?</legend>
                  <div className="reason-chips">
                    {REASONS.map((r) => (
                      <button key={r} type="button" className={r === reason ? "rchip on" : "rchip"} aria-pressed={r === reason} onClick={() => setReason(r)}>{r}</button>
                    ))}
                  </div>
                </fieldset>
                <div className="field">
                  <label htmlFor="c-msg">Message</label>
                  <textarea id="c-msg" name="message" rows={4} placeholder="The role, the team, the problem. Whatever helps." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "e-msg" : "h-msg"} />
                  {errors.message ? <p id="e-msg" className="field-error">{errors.message}</p> : <p id="h-msg" className="field-help">I&apos;ll reply to the email you give above.</p>}
                </div>
                {status === "failed" && (
                  <div className="send-failed" role="alert">
                    <p className="field-error">The form couldn&apos;t send that. Your message is still here: send it from your own email instead.</p>
                    <p className="send-alt">
                      <a className="btn btn-outline-ink" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`} target="_blank" rel="noopener noreferrer">Send with Gmail <ArrowIcon /></a>
                      <a className="btn btn-outline-ink" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>Open email app</a>
                    </p>
                  </div>
                )}
                <button type="submit" className="btn btn-citrus btn-lg" disabled={status === "sending"}>{status === "sending" ? "Sending…" : <>Send message <ArrowIcon dir="e" /></>}</button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="channels">
          <div className="channel">
            <a href={`mailto:${CONTACT.email}`}><Icon name="mail" /> <span><b>Email</b><span className="nowrap-parts">{CONTACT.email.split("@")[0]}<wbr />@{CONTACT.email.split("@")[1]}</span></span></a>
            <button type="button" className="copy" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
          </div>
          <a className="channel" href={CONTACT.phoneHref}><Icon name="phone" /> <span><b>Phone</b>{CONTACT.phone}</span></a>
          <a className="channel" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> <span><b>LinkedIn</b>suyashagrawal2004</span></a>
          <a className="channel" href={CONTACT.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> <span><b>GitHub</b>suyashagrawal2004</span></a>
          <a className="channel channel-citrus" href={CONTACT.resume} target="_blank" rel="noopener noreferrer"><Icon name="doc" /> <span><b>Resume</b>One-page PDF</span> <ArrowIcon /></a>
        </div>
      </div>
    </section>
  );
}
