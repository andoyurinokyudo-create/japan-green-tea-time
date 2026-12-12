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

## Membership checkout

- Monthly: £50/month — https://buy.stripe.com/3cI7sN8bO6H7aEu5ncaZi0e
- Lifetime: £300 one-time — https://buy.stripe.com/bJe6oJeAc6H713UaHwaZi0c

The checkout links are external Stripe Payment Links. This source does not implement account creation, payment webhooks, entitlement checks, or automated welcome emails. Those require secure server-side Stripe integration and configured environment variables before launch. Do not add secret keys to client-side code.

## Content structure

- `/` — editorial homepage and conversion journey
- `/themes` — original 28-day learning programme
- `/episodes/[day]` — individual theme pages
- `/discoveries` — standalone cultural features that complement the 28 days
- `/membership` — £50 monthly and £300 lifetime offers
- `/listen`, `/guides`, `/journal`, `/about`, `/experiences`, `/contact` — supporting sections

## Editorial notes

- Preserve the original 28-day programme; standalone features do not renumber it.
- Hyakunin Isshu is cross-linked conceptually with Day 25 rather than added as another numbered day.
- Use licensed or public-domain material for song lyrics and modern literary excerpts. Do not reproduce copyrighted lyrics or substantial modern book text.
- Health and wellness material should distinguish cultural traditions from established medical evidence.
