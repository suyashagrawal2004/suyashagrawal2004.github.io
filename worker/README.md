# The chat relay

The twelve suggested questions are answered by the website itself. Only a typed question needs AI,
and it goes through this Cloudflare Worker so that the Gemini key is never published.

1. Create a key at <https://aistudio.google.com/apikey> (**Create API key**).
2. Add it to `.env.local` in the project root as `GEMINI_API_KEY=...` (git ignores this file).
3. Check it:

   ```powershell
   node worker/check-key.mjs
   ```

4. Sign in to Cloudflare (free account), deploy, and give the Worker the key (paste it when asked):

   ```powershell
   npx wrangler login
   ```

   ```powershell
   npx wrangler deploy -c worker/wrangler.toml
   ```

   ```powershell
   npx wrangler secret put GEMINI_API_KEY -c worker/wrangler.toml
   ```

5. Put the Worker's `https://….workers.dev` address in `chatUrl` in `src/data/portfolio.ts`.
