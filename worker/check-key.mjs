// Checks that a Gemini key works, without ever printing it.
// Reads GEMINI_API_KEY (or the older NEXT_PUBLIC_GEMINI_API_KEY) from .env.local in the project root. Run:  node worker/check-key.mjs
import { readFileSync } from "node:fs";

const env = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
const read = (name) => env.match(new RegExp(`^[ \t]*${name}[ \t]*=[ \t]*"?([^"\r\n]+?)"?[ \t]*\r?$`, "m"))?.[1];
const key = read("GEMINI_API_KEY") ?? read("NEXT_PUBLIC_GEMINI_API_KEY");
if (!key) {
  console.log("No GEMINI_API_KEY line found in .env.local");
  process.exit(1);
}
const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent", {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-goog-api-key": key },
  body: JSON.stringify({ contents: [{ parts: [{ text: "Reply with exactly: key works" }] }] }),
});
const data = await res.json().catch(() => ({}));
if (res.ok) console.log("OK:", data.candidates?.[0]?.content?.parts?.[0]?.text?.trim());
else console.log("FAILED:", res.status, data.error?.message ?? "");
process.exitCode = res.ok ? 0 : 1; // not process.exit(): that trips a Node assertion on Windows
