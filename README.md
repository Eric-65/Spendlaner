# Spendlaner web app

Marketing site and owner dashboard for Spendlaner: spending lanes for AI agents on Stellar.
**Testnet preview. All dashboard data is mock data**; no keys, contracts or payments yet.

## Run

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
npm run format
```

## Deploy on Vercel

1. In Vercel, **Add New → Project** and import this GitHub repository.
2. Framework preset: **Vite** (detected). Build command `npm run build`, output `dist`.
3. Deploy. `vercel.json` rewrites every route to `index.html`, so `/app/...` links work on refresh.

Vercel deploys the production branch (usually `main`) to the main URL and every other
branch as a preview URL.

## Where things live

| Path                         | What                                                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `src/styles/tokens.css`      | Design tokens. **Provisional** until the template design read.                                                                 |
| `src/components/`            | Primitives: Button, SectionLabel, Counter, Card, ImageFrame, Accordion, Toggle, Avatars, Stat, Tag, Nav, Footer, Drawer, Meter |
| `src/pages/Home.jsx`         | Marketing page (`/`)                                                                                                           |
| `src/pages/app/`             | Dashboard (`/app/...`), code-split                                                                                             |
| `src/mocks/`                 | Mock data and mock API (same shapes as the future API)                                                                         |
| `src/hooks/useSpendlaner.js` | Single data entry point; swap the import to go live                                                                            |
| `src/lib/imageSlots.js`      | Every UI image slot; see `public/images/README.md`                                                                             |
