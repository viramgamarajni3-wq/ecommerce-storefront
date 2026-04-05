# ecommerce-storefront

Next.js 14 storefront for the multi-vendor ecommerce platform.

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- NextAuth.js
- TanStack Query
- Zustand
- Razorpay payments

## Getting Started

```bash
npm install
cp .env.example .env.local
# Fill in your .env.local values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts
| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Build for production |
| `npm start` | Run production server |
| `npm run lint` | Lint code |

## Deployment (Vercel / Railway)

### Vercel
1. Import this repo on [vercel.com](https://vercel.com)
2. Set environment variables from `.env.example`
3. Deploy

## Environment Variables
See `.env.example` for the full list of required variables.
