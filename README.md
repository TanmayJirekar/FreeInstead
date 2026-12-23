# freeInstead

freeInstead helps people find clear, practical alternatives to paid tools.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run lint
npm run build
```

## Ads and contact

Edit `src/data/ads.ts` to add, update, or move ads. Supported placements are `navbar`, `left`, `right`, `bottom-left`, and `bottom-right`. Ads appear only when that placement has complete ad details; clear the `ads` array to hide all ad slots.

The contact email is set in `src/data/site.ts`. The contact form opens the visitor's email app with a prepared message; it does not send messages through a server.

## Vercel deployment

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Choose the Next.js framework preset.
4. Add environment variables from `.env.example` when Supabase is configured in Phase 2.
5. Deploy. No custom build command or server settings are required.
