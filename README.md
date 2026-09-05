# Personal landing page

Static digital business card built with Next.js (App Router), TypeScript, and Tailwind CSS. Profile copy lives in `src/data/profile.ts`. Images live in `public/images/`.

## Fill in your details

1. Edit `src/data/profile.ts` and replace every `REPLACE_ME` value.
2. Replace these files with your assets (keep the filenames):
   - `public/images/profile.jpg`
   - `public/images/hero-bg.jpg`
   - `public/images/company-logo.png`
   - `public/images/og-share.jpg` (1200×630, used for WhatsApp / Open Graph)
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your production domain (no trailing slash), e.g. `https://your-project.web.app`.

## Local development

```bash
npm install
npm run dev
```

## Build (static export)

```bash
npm run build
```

Output is written to `out/`. Open Graph tags are baked into `out/index.html` (WhatsApp does not run JavaScript).

## Deploy to Firebase Hosting

From this directory (`personal-web`):

```bash
npm run build
firebase deploy --only hosting
```

Requires the Firebase CLI (`npm i -g firebase-tools`) and login to the `personal-web-hao` project.
