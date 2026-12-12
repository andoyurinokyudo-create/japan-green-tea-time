# Japan Green Tea Time — website source

A Next.js App Router website for Japan Green Tea Time, built from the saved V9 membership preview and expanded with the latest content and membership decisions.

## Run locally

Requirements: Node.js 20.9+ (Node 24 LTS recommended) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

Import this project folder/repository into the Vercel project `japan-green-tea-time-9`. Keep the framework set to Next.js and use the repository root as the Root Directory. Review the preview deployment before promoting it to production.

## Membership plans

- Beginner: £20/month — all 28 themes at Beginner level
- Intermediate: £20/month — all 28 themes at Intermediate level
- Advanced: £20/month — all 28 themes at Advanced level
- Complete: £50/month — all 28 themes across all three levels

All plans are recurring monthly memberships. The membership page currently presents the approved plan structure; checkout, account creation, payment webhooks, entitlement checks, and automated welcome emails still require verified Stripe payment links, a connected member database/authentication provider, and server-side environment variables. Do not add secret keys to client-side code.

## Content structure

- `/` — editorial homepage and conversion journey
- `/themes` — original 28-day learning programme
- `/episodes/[day]` — individual theme pag���q�^