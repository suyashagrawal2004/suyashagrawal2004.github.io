"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT } from "@/data/portfolio";
import { ANSWERS, TOP, match, type Action, type Block, type Card, type Id } from "./chat/answers";
import { ArrowIcon, Icon } from "./site/Chrome";

type Entry =
  | { kind: "you"; text: string }
  | { kind: "ready"; id: Id }
  | { kind: "ai"; text: string }
  | { kind: "sorry" };

const FALLBACK: Action[] = ANSWERS.contact.blocks[0].type === "actions" ? ANSWERS.contact.blocks[0].actions : [];

function Actions({ actions, close }: { actions: Action[]; close: () => void }) {
  // a straight jump: a smooth scroll can be cut off while the panel is closing, leaving the reader where they were
  const jump = (e: MouseEvent, hash: string) => {
    e.preventDefault();
    close();
    history.replaceState(null, "", hash);
    document.querySelector(hash)?.scrollIntoView({ behavior: "instant" });
  };
  return (
    <div className="chat-actions">
      {actions.map((a) => {
        const outside = /^https?:/.test(a.href);
        return (
          <a key={a.label} className={a.main ? "chat-act main" : "chat-act"} href={a.href} onClick={a.href.startsWith("#") ? (e) => jump(e, a.href) : undefined} {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {a.icon && <Icon name={a.icon} className="icon icon-sm" />}
            {a.label}
            {outside && <ArrowIcon />}
          </a>
        );
      })}
    </div>
  );
}

/* cards side by side: swipe them, or use the arrows */
function Cards({ cards }: { cards: Card[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const go = (i: number) => {
    const el = rail.current;
    const card = el?.children[Math.max(0, Math.min(cards.length - 1, i))] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };
  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
    const step = (el.children[1] as HTMLElement | undefined)?.offsetLeft || el.clientWidth;
    setAt(end ? cards.length - 1 : Math.round(el.scrollLeft / step));
  };
  return (
    <div className="chat-carousel">
      <div className="chat-rail" ref={rail} onScroll={onScroll}>
        {cards.map((c) => (
          <article className="chat-card" key={c.title}>
            <h4 className="display">{c.title}</h4>
            {c.tag && <span className={c.tag.toLowerCase().includes("team") ? "chat-tag team" : "chat-tag"}>{c.tag}</span>}
            {c.line && <p>{c.line}</p>}
            {c.chips && <ul className="chat-chips">{c.chips.map((x) => <li key={x}>{x}</li>)}</ul>}
            {c.href && <a href={c.href} target="_blank" rel="noopener noreferrer">{c.link} <ArrowIcon /></a>}
          </article>
        ))}
      </div>
      <div className="chat-pager">
        <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous card"><ArrowIcon dir="e" className="icon flip" /></button>
        <span aria-hidden="true">{cards.map((c, i) => <i key={c.title} className={i === at ? "on" : undefined} />)}</span>
        <button type="button" onClick={() => go(at + 1)} disabled={at === cards.length - 1} aria-label="Next card"><ArrowIcon dir="e" /></button>
      </div>
    </div>
  );
}

function Piece({ block, close }: { block: Block; close: () => void }) {
  switch (block.type) {
    case "cards":
      return <Cards cards={block.cards} />;
    case "stats":
      return (
        <div className="chat-stats">
          {block.stats.map((s) => (
            <p key={s.label}><b className="display tabular">{s.num}</b><span>{s.label}</span></p>
          ))}
        </div>
      );
    case "steps":
      return <ol className="chat-steps">{block.steps.map((s) => <li key={s}>{s}</li>)}</ol>;
    case "chips":
      return <ul className="chat-chips">{block.chips.map((c) => <li key={c}>{c}</li>)}</ul>;
    case "big":
      return <p className="chat-big"><b className="display">{block.big}</b><span>{block.line}</span></p>;
    case "actions":
      return <Actions actions={block.actions} close={close} />;
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const body = useRef<HTMLDivElement>(null);

  // bring the newest question to the top, so its answer is read from the start
  useEffect(() => {
    const el = body.current;
    if (!el || !open) return;
    const asked = el.querySelectorAll<HTMLElement>(".chat-you");
    const last = asked[asked.length - 1];
    if (last) el.scrollTo({ top: last.offsetTop - 12, behavior: "smooth" });
  }, [log, open]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const ready = (id: Id, said = ANSWERS[id].q) => setLog((l) => [...l, { kind: "you", text: said }, { kind: "ready", id }]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim().slice(0, 500);
    if (!text || busy) return;
    setInput("");
    const id = match(text);
    if (id) { ready(id, text); return; }

    const next: Entry[] = [...log, { kind: "you", text }];
    setLog(next);
    if (!CONTACT.chatUrl) { setLog([...next, { kind: "sorry" }]); return; }
    setBusy(true);
    try {
      const messages = next.flatMap((m) =>
        m.kind === "you" ? [{ role: "user", text: m.text }] : m.kind === "ai" ? [{ role: "assistant", text: m.text.slice(0, 600) }] : [],
      );
      const res = await fetch(CONTACT.chatUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages }), signal: AbortSignal.timeout(20000) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) throw new Error("no reply");
      setLog((l) => [...l, { kind: "ai", text: String(data.reply) }]);
    } catch {
      setLog((l) => [...l, { kind: "sorry" }]);
    } finally {
      setBusy(false);
    }
  };

  /* Always three to tap. Unasked ones come first (follow-ups of the last topic leading), so nothing repeats until
     everything has been asked; after that the ones asked longest ago come round again. */
  const history = log.flatMap((m) => (m.kind === "ready" ? [m.id] : []));
  const lastTop = [...history].reverse().flatMap((id) => TOP.filter((t) => t === id || ANSWERS[t].more?.includes(id)))[0];
  const preferred = [...new Set<Id>([...(lastTop ? ANSWERS[lastTop].more ?? [] : []), ...TOP, ...(Object.keys(ANSWERS) as Id[])])];
  const times = (id: Id) => history.filter((x) => x === id).length;
  const offer = preferred
    .filter((id) => id !== history[history.length - 1])
    .sort((x, y) => times(x) - times(y) || history.lastIndexOf(x) - history.lastIndexOf(y))
    .slice(0, 3);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="chat"
            role="dialog"
            aria-label="Ask about Suyash"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <header className="chat-head">
              <b className="display">Ask about Suyash</b>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
            </header>

            <div className="chat-body" ref={body} aria-live="polite">
              <p className="chat-hello">Tap a question. The answers are quick and visual.</p>
              {log.map((m, i) => {
                if (m.kind === "you") return <p className="chat-you" key={i}>{m.text}</p>;
                if (m.kind === "ai") return <p className="chat-ai" key={i}>{m.text}</p>;
                if (m.kind === "sorry") {
                  return (
                    <div className="chat-answer" key={i}>
                      <p className="chat-lead">I can&apos;t answer that one here. Ask him directly:</p>
                      <Actions actions={FALLBACK} close={() => setOpen(false)} />
                    </div>
                  );
                }
                const a = ANSWERS[m.id];
                return (
                  <div className="chat-answer" key={i}>
                    {a.lead && <p className="chat-lead">{a.lead}</p>}
                    {a.blocks.map((b, j) => <Piece key={j} block={b} close={() => setOpen(false)} />)}
                  </div>
                );
              })}
              {busy && <p className="chat-wait" aria-label="Thinking"><i /><i /><i /></p>}
              <div className="chat-offer">
                {offer.map((id) => (
                  <button type="button" key={id} onClick={() => ready(id)} disabled={busy}>{ANSWERS[id].q}</button>
                ))}
              </div>
            </div>

            <form className="chat-form" onSubmit={send}>
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Or type a question" aria-label="Your question" maxLength={500} />
              <button type="submit" disabled={!input.trim() || busy} aria-label="Send"><ArrowIcon dir="n" /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Ask about Suyash"}
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" /></svg>
        )}
      </motion.button>
    </>
  );
}
