/* The ready-made answers. They cover what visitors usually ask, so no AI call is made for any of them.
   Every claim here also appears elsewhere on the site; team products always say they were built with a team. */
import { CONTACT } from "@/data/portfolio";

export type Card = { title: string; tag?: string; line?: string; chips?: string[]; href?: string; link?: string };
export type Action = { label: string; href: string; icon?: "mail" | "phone" | "linkedin" | "github" | "doc"; main?: boolean };
export type Block =
  | { type: "cards"; cards: Card[] }
  | { type: "stats"; stats: { num: string; label: string }[] }
  | { type: "steps"; steps: string[] }
  | { type: "chips"; chips: string[] }
  | { type: "big"; big: string; line: string }
  | { type: "actions"; actions: Action[] };

export type Id =
  | "skills" | "built" | "contact"
  | "models" | "backend" | "ship"
  | "edujobs" | "zapfee" | "team"
  | "relocate" | "roles" | "resume";

export const TOP: Id[] = ["skills", "built", "contact"];

const EDUJOBS = "https://edujobs.in";
const ZAPFEE = "https://zapfee.in";
const VOLA = "https://vola.appyverse.ai/";
const SOLO = "Solo build";
const TEAM = "Team · Appiness";

export const ANSWERS: Record<Id, { q: string; lead: string; blocks: Block[]; more?: Id[] }> = {
  skills: {
    q: "What are his top skills?",
    lead: "AI engineering, end to end.",
    blocks: [{
      type: "cards",
      cards: [
        { title: "AI and LLMs", chips: ["AI agents", "Tool calling", "RAG", "Voice AI", "Vision AI", "LLM orchestration"] },
        { title: "Full stack", chips: ["TypeScript", "Next.js 16", "React 19", "Node.js", "Python"] },
        { title: "Data", chips: ["PostgreSQL", "PostGIS", "Row Level Security", "Supabase", "Drizzle", "Prisma"] },
        { title: "Shipping", chips: ["Vitest", "Playwright", "GitHub Actions", "Vercel", "Cloudflare Workers", "Docker"] },
      ],
    }],
    more: ["models", "backend", "ship"],
  },
  built: {
    q: "What has he built recently?",
    lead: "His top three.",
    blocks: [{
      type: "cards",
      cards: [
        { title: "EduJobs", tag: SOLO, line: "Matches preschool educators with schools within 5 km.", href: EDUJOBS, link: "edujobs.in" },
        { title: "ZapFee", tag: SOLO, line: "Fee collection and GST accounting for education businesses.", href: ZAPFEE, link: "zapfee.in" },
        { title: "Vola", tag: TEAM, line: "AI phone agents with live handoff to humans.", href: VOLA, link: "Visit Vola" },
      ],
    }],
    more: ["edujobs", "zapfee", "team"],
  },
  contact: {
    q: "How can I contact him?",
    lead: "Whichever suits you.",
    blocks: [{
      type: "actions",
      actions: [
        { label: "Write a message", href: "#contact", main: true },
        { label: "Email", href: `mailto:${CONTACT.email}`, icon: "mail" },
        { label: "LinkedIn", href: CONTACT.linkedin, icon: "linkedin" },
        { label: CONTACT.phone, href: CONTACT.phoneHref, icon: "phone" },
      ],
    }],
    more: ["relocate", "roles", "resume"],
  },
  models: {
    q: "Which AI models does he use?",
    lead: "Four, all in production.",
    blocks: [{
      type: "cards",
      cards: [
        { title: "Gemini 2.5 Flash", tag: "EduJobs · solo", line: "Summarises hiring chats with contact details masked." },
        { title: "Claude Haiku 4.5", tag: "ZapFee · solo", line: "Reads UPI payment screenshots. Staff approve each one." },
        { title: "GPT-4o-mini", tag: "Vola · team", line: "Scores each lead after the call." },
        { title: "ElevenLabs", tag: "Vola · team", line: "Voices the phone agents." },
      ],
    }],
  },
  backend: {
    q: "What's his backend stack?",
    lead: "Postgres at the centre.",
    blocks: [
      { type: "steps", steps: ["Next.js server actions", "Drizzle or Prisma", "PostgreSQL with Row Level Security", "Signed, verified webhooks"] },
      { type: "stats", stats: [{ num: "20", label: "tables under RLS, EduJobs" }, { num: "63", label: "models under RLS, ZapFee" }] },
    ],
  },
  ship: {
    q: "How does he test and ship?",
    lead: "Tested properly, then shipped.",
    blocks: [
      { type: "stats", stats: [{ num: "4,556", label: "automated tests, two solo products" }, { num: "1,141", label: "commits, all his" }] },
      { type: "chips", chips: ["Vitest", "Playwright", "GitHub Actions", "Vercel", "Sentry"] },
    ],
  },
  edujobs: {
    q: "Tell me about EduJobs",
    lead: "Hyperlocal hiring, built and run by him alone.",
    blocks: [
      { type: "stats", stats: [{ num: "1,559", label: "tests" }, { num: "20", label: "tables under RLS" }, { num: "403", label: "commits" }] },
      { type: "steps", steps: ["Match within 5 km", "Chat with contacts masked", "Both sides consent", "Placement"] },
      { type: "actions", actions: [{ label: "Visit edujobs.in", href: EDUJOBS, main: true }] },
    ],
  },
  zapfee: {
    q: "Tell me about ZapFee",
    lead: "Fees in, balanced books out. Built solo.",
    blocks: [
      { type: "stats", stats: [{ num: "2,997", label: "tests" }, { num: "63", label: "models under RLS" }, { num: "738", label: "commits" }] },
      { type: "steps", steps: ["Fee quotation", "UPI or Razorpay payment", "AI reads the screenshot", "GST invoice and ledger"] },
      { type: "actions", actions: [{ label: "Visit zapfee.in", href: ZAPFEE, main: true }] },
    ],
  },
  team: {
    q: "What did he build at Appiness?",
    lead: "Three products, with his team.",
    blocks: [{
      type: "cards",
      cards: [
        { title: "Vola", tag: TEAM, line: "Voice agents that call, hand off and follow up on WhatsApp.", href: VOLA, link: "Visit Vola" },
        { title: "Smart Physio", tag: TEAM, line: "Clinic software. His part: care-team alerts and a live notification centre." },
        { title: "Saha", tag: TEAM, line: "Web and WhatsApp agents. His part: the global-agent workspace and widget previews." },
      ],
    }],
  },
  relocate: {
    q: "Is he open to relocating?",
    lead: "",
    blocks: [
      { type: "big", big: "Yes", line: "Anywhere in India or abroad." },
      { type: "chips", chips: ["Based in Bengaluru", "Ready to relocate"] },
    ],
  },
  roles: {
    q: "What roles is he after?",
    lead: "AI work where he can own things.",
    blocks: [
      { type: "steps", steps: ["AI/ML Engineer", "Generative AI", "Full-stack AI builder", "AI Product Manager"] },
      { type: "chips", chips: ["Full-time", "Contract", "Collaboration"] },
    ],
  },
  resume: {
    q: "Can I see his resume?",
    lead: "The short of it:",
    blocks: [
      { type: "steps", steps: ["B.Tech CSE, VIT-AP, CGPA 8.52", "AI/ML Engineer at Appiness, since Jan 2026", "EduJobs and ZapFee live"] },
      { type: "actions", actions: [{ label: "Open resume", href: CONTACT.resume, icon: "doc", main: true }] },
    ],
  },
};

/* A short typed question that plainly means one of the above gets the ready answer too. */
const HINTS: [RegExp, Id][] = [
  [/\b(resume|cv)\b/i, "resume"],
  [/reloca/i, "relocate"],
  [/\b(role|roles|position|looking for)\b/i, "roles"],
  [/\b(contact|email|e-mail|phone|reach|linkedin)\b/i, "contact"],
  [/edujobs/i, "edujobs"],
  [/zapfee/i, "zapfee"],
  [/\b(vola|saha|physio|appiness)\b/i, "team"],
  [/\b(model|models|gemini|claude|gpt)\b/i, "models"],
  [/\b(backend|database|postgres)\b/i, "backend"],
  [/\b(test|tests|testing|deploy)\b/i, "ship"],
  [/\b(skill|skills|stack)\b/i, "skills"],
  [/\b(project|projects|built|build|portfolio)\b/i, "built"],
];

const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export function match(text: string): Id | null {
  const same = (Object.keys(ANSWERS) as Id[]).find((id) => plain(ANSWERS[id].q) === plain(text));
  if (same) return same;
  if (text.split(/\s+/).length > 7) return null; // a longer question deserves its own answer
  return HINTS.find(([re]) => re.test(text))?.[1] ?? null;
}
