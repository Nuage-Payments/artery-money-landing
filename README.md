# artery.money

The Artery website. Next.js with a static export: `npm run build` writes the whole site to `out/`, which Netlify publishes.

- `npm install`, then `npm run dev` to work on it locally.
- Links to the app, docs and contact form live in `components/links.ts`.
- The legal pages are rendered from `content/legal/*.md`. These are copies: change the master document first, then copy it here and update that page's date in `LEGAL_UPDATED_BY_PAGE` in `components/legalPages.ts`.
- Every pull request gets a Netlify preview. Merging to `main` puts the change live on artery.money.
- The fonts (Manrope and Space Mono) are stored in `app/fonts`, so a build doesn't download anything from Google.
