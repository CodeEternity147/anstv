# Anvseta Ventures Homepage

The homepage is built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Local development

Requires Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Deploy to Vercel

Push this repository to a Git provider, then import it in Vercel. Vercel should detect Next.js automatically; use the repository root and default build settings. The current homepage requires no environment variables or custom `vercel.json`.

The resume buttons are intentionally disabled until the Google Form URL is provided.
