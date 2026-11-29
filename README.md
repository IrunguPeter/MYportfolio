# DevStudio

A conversion-focused website for DevStudio, a Kenya-based web studio helping freelancers, creators, and small businesses get discovered, trusted, and paid online.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Wouter
- Lucide icons
- Express + SQLite (sql.js)

## Development

Two servers run in parallel:

```bash
npm install

# Terminal 1 — frontend dev server (Vite on :3000, proxies /api to :3001)
npm run dev

# Terminal 2 — Express + SQLite API server (on :3001)
npm run server
```

## Build

```bash
npm run build     # Vite build → dist/public
npm start         # Express serves API + static frontend on :3001
```

## Stack summary

| Layer | Tech |
|-------|------|
| Frontend | React 19, Vite, Tailwind CSS, Wouter, shadcn/ui-style Radix primitives |
| Backend | Express (Node) |
| Database | SQLite (sql.js, pure JS — no native compile, persists to `server/database.sqlite`) |
| Auth | Session-based admin key for `/admin` |
| Payments | Local invoice tracking (no external provider) |

## Admin workspace

Open `/admin` to manage enquiries, finances, invoices, and marketing plans. All data is stored locally in SQLite — no Supabase, no external database, no email wiring. Everything works within the app.

The site includes a responsive homepage, generated website mockups, Launch/Sell/Scale service structure, FAQ accordion, enquiry form success state, WhatsApp CTA, and a favicon-ready DevStudio logo mark.
