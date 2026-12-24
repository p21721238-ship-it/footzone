# JARVIS for FOOTZONE (starter)

## Install in your EXISTING GitHub `footzone` repository
1. Upload `jarvis.html` to the root (next to `index.html`).
2. Upload `api/jarvis.mjs` inside the existing `api` folder (next to `news.js`). Keep the folder structure. Do not replace existing files.
3. Create a Gemini API key at https://aistudio.google.com/api-keys (check whether your selected model has free-tier access).
4. In Vercel project Settings > Environment Variables, add `GEMINI_API_KEY` as a Secret with your Gemini key.
5. Also add `JARVIS_ADMIN_TOKEN` as a Secret. Generate a LONG RANDOM private token, different from all other keys. Do not upload it to GitHub or share it. Set both for Production.
6. Redeploy if necessary, then open `https://YOUR-VERCEL-DOMAIN/jarvis.html` and enter the admin token.
7. Try 'Check news API', then ask JARVIS a question.

## Limitations / security
- This is an experimental private assistant, not a secure multi-user login or an autonomous site manager. The admin token is required for each call and is not stored by the page. Use a strong unique token and avoid sharing it.
- The `/api/jarvis` endpoint is publicly reachable but rejects requests without the admin token. It has no server-side rate limiting or usage accounting. Monitor provider usage; do not expose it widely.
- JARVIS does NOT automatically update GitHub, Vercel, news, or stats. It only suggests changes and can report that its own backend is configured.
- Gemini API free-tier availability, model IDs, and quota can change. If the configured model is unavailable, update the model in `api/jarvis.mjs` to one listed in your Google AI Studio account.
- The news API key is separate from the Gemini key.
