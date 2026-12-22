# Maisonelle

One brand, one website, one domain, one shared cart, two storefronts:

- `/` — Maisonelle
- `/beauty` — Maisonelle Beauty (cosmetics & skincare)
- `/moments` — Maisonelle Moments (personalized gifts & handmade creations)

Spec: [`maisonelle.md`](maisonelle.md) · Task plan: [`tasks/`](tasks/00-README.md) · Deployment: [`DEPLOYMENT.md`](DEPLOYMENT.md)

## Stack

Next.js (App Router) · TypeScript (strict) · Tailwind CSS v4 · Zustand · Zod

## Development

```bash
nvm use            # Node version from .nvmrc
npm install
npm run dev        # http://localhost:3000
```

| Script              | Purpose                    |
| ------------------- | -------------------------- |
| `npm run dev`       | Development server         |
| `npm run build`     | Production build           |
| `npm run start`     | Serve the production build |
| `npm run lint`      | ESLint                     |
| `npm run typecheck` | `tsc --noEmit`             |
| `npm run format`    | Prettier                   |
