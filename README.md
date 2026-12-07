# Borngreat Ikwutah Portfolio

Personal portfolio for Borngreat Ikwutah, a software engineer based in Nigeria.
The site includes a home introduction, selected project work, research threads,
open-source repositories, an about page, and a downloadable CV.

## Stack

- TanStack Start and TanStack Router
- React 19 and TypeScript
- Vite 8 and Nitro
- Tailwind CSS 4
- GSAP, Radix UI, and next-themes

## Development

Node 24 or newer and pnpm 9.15 are required.

```bash
pnpm install
pnpm dev
```

The local site runs at `http://localhost:3000`.

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

## Structure

- Routes live in `src/routes/`.
- Shared components live in `src/components/`.
- Project, research, open-source, skill, and experience content lives in `src/data/`.
- The CV and other documents are served from `public/`.
- Static images and metadata assets live in `public/`.
- Design tokens and global styles live in `src/styles/globals.css`.

TanStack Start generates `src/routeTree.gen.ts`. Do not edit that file by hand.
