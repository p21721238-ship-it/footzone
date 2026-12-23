# FOOTZONE: Online football news edition

This is a static HTML landing page plus a Vercel server-side `/api/news` function.

## Publish
1. Create a free GitHub repository, e.g. `footzone`, and upload `index.html`, `stadium-hero.png`, and the `api/news.js` file (preserve the `api` folder).
2. At https://vercel.com/new, import your GitHub repository and deploy it as an **Other** / no-framework project. Set the root to the repository root, with no build command.
3. At https://gnews.io/register, register and obtain a GNews API key.
4. In Vercel project **Settings > Environment Variables**, add `GNEWS_API_KEY` with the actual key value and enable it for Production.
5. Redeploy the project so the server-side function can access the new setting.
6. Open your deployed website. Its News section loads published articles automatically and links to publisher pages. On API failure it displays sample editorial cards.

## Important
* GNews Free is for non-commercial use, features a 12-hour article delay and a 100-requests-per-day limit. Check licence before monetising, and upgrade to a paid plan for actual real-time or commercial news.
* Search filters loaded headline cards, not the entire web. Player stats, league data, accounts and newsletter forms remain demos needing separate providers/services.
* Do not put a real secret key in `index.html`, GitHub commits, or messages.
* Headline links go to original publishers. Respect source usage rights; do not copy full articles without permission.
* The image on this website was generated with Microsoft Copilot.
