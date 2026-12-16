# Personal web profiles

One static Next.js site serves a professional portfolio and a board game community. TypeScript profile files supply the content and theme. Shared components render both sites.

## Run and switch sites

Use Node.js 22.14+ and npm. Run `npm ci`, copy `.env.example` to `.env.local` and start `npm run dev`. Open [the homepage](http://localhost:3000/).

| Setting | Effect |
| --- | --- |
| `SITE_PROFILE=business` | The default homepage shows [Chong Wei Hao](http://localhost:3000/chongweihao/). |
| `SITE_PROFILE=boardgame` | The homepage shows [Hao Hao's Boardgame Heaven](http://localhost:3000/haohaoboardgame/). |
| `NEXT_PUBLIC_SITE_URL` | Production origin for canonical, Open Graph, Twitter, sitemap and sharing. Defaults to `https://personal-web-hao.web.app`. |
| `BUSINESS_CONTACT_URL`, `BOARDGAME_CONTACT_URL` | Optional public form endpoints. Blank values enable the email-draft workflow. |

Restart development after editing the environment. Rebuild and redeploy production. Both named routes are always exported and public. The homepage uses the selected profile’s named URL as its canonical. The old fixed Firebase homepage redirect has been removed.

## Edit a profile

Start in [business](src/data/profiles/business/index.ts) or [boardgame](src/data/profiles/boardgame/index.ts). Each folder exports one `SiteProfile`. [profile.ts](src/data/profile.ts) defines the schema and [contact.ts](src/data/contact.ts) contains the optional form and sharing fields. Shared navigation, playback, gallery and 404 labels live in [ui.ts](src/data/ui.ts).

| Field | Meaning |
| --- | --- |
| `slug` | Unique, lowercase single path segment. Keep established slugs to preserve old links. |
| `brand` | Full name, navigation wordmark, tagline, logo slot, favicon URL and Apple touch icon URL. |
| `seo` | Title, description, social image with alt text and optional employer organization. Metadata is baked into the HTML. |
| `theme` | A base palette and a map of CSS custom properties. |
| `nav`, `action` | Ordered links and an optional header button. Each has `label` and `href`, including the leading `#` for section links. |
| `sections` | Ordered list of discriminated section objects. Move the entire object to reorder, set `hidden: true` to omit it or remove it. Empty lists and links to absent anchors are skipped. |
| `footer` | Location, column headings, back-to-top text and optional extra links. Contact social links are reused. |

### Add another client

1. Copy `src/data/profiles/business/` to `src/data/profiles/studio/`. Change the slug, identity, SEO, contact destination, links, media, colors and section list. Change any links to other client sites.
2. In [people.ts](src/data/people.ts) add `import studio from "./profiles/studio";` and include `studio` alongside `business` and `boardgame` in the `profiles` object. Use a unique key and slug for each registration.
3. Set `SITE_PROFILE=studio` if this should be the homepage. For a dedicated deployment, register only the profiles you want publicly available and check cross-profile links. Keep secrets out of all profile files.
4. Run `npm run lint` and `npm run build`. Check the new path under `out/` and its canonical URL. An unknown homepage key fails the build.

### Sections

Each section has a `type`, a unique `id` without the hash and a `title`. Optional fields are `eyebrow`, `subtitle`, `hidden`, `background` (`base`, `tint`, `dark`) and `layout` (`split`, `wide`, `center` for supported layouts). Use one hero and one contact form per profile. If the hero is hidden the brand name supplies a screen-reader heading.

| Type | Content |
| --- | --- |
| `hero` | Multiline title, optional accent suffix, media slot, location and primary, secondary and scroll-cue links. Choose split for a portrait or wide for a full-bleed photo or film. |
| `showcase` | Items with title, text, media, optional tags, link and browser screenshot preview. On small screens and with reduced motion each story keeps its visual inline. |
| `services`, `highlights` | Items with icon, title, text and optional price and link. Icons are listed by `SymbolName`. |
| `events` | Locale, time zone, labels and sessions. Supply a unique title, ISO start and optional end including UTC offset, venue, address and available seat count. |
| `catalog` | Labels and games with title, player range, minutes, complexity, genre, optional tags and media. Filter choices derive from the games. |
| `team`, `about` | Team members have name, role, optional bio and media. About has text, media and optional labeled facts with logos. |
| `testimonials` | Quotations with attribution and optional source link. |
| `gallery`, `faq` | Slides have media and optional captions. Questions have a question and answer. |
| `contact` | Email, optional phone, locations and social links using `label` and `url`. Omit `form` for links only. |
| `share` | WhatsApp message, optional button and status labels, and copy-link fallback. |

**Before publishing** replace the illustrative testimonial, check the new services and personal descriptions, and confirm the games, host, photos, dates and available seats. The supplied gallery images illustrate the community. Sample sessions show a label and are excluded from Event JSON-LD. Remove `sample: true` only for confirmed sessions. Events that have ended are filtered on each build. A full event has no RSVP action. Schedule a fresh build when attendance or dates change. The static page never reserves or decrements seats.

## Theme and motion

[globals.css](src/app/globals.css) preserves silver, brown, futuristic, red and happy. [foundation.css](src/app/foundation.css) defines semantic color pairs, the Geist font, fluid type, 4px spacing scale, 12-column grid, corners, shadows, timing and easing. The Latin Geist variable font is local with its [license](src/app/geist-OFL.txt).

This example overrides CSS variables in `theme.tokens`.

```ts
theme: {
  palette: "silver",
  tokens: {
    "--accent": "#174fb8", "--on-accent": "#fff",
    "--radius": "1.25rem", "--surface": "#fff",
    "--display-font": "Georgia, serif",
  },
},
```

Check `--ink` and `--muted` against `--bg`, `--surface` and `--tint`, and check text against accent fills. Dark sections use `--dark-*` equivalents. The portrait uses a white studio background and `--hero-blend: multiply`. For a full-color photo use `normal`, remove ring overrides and set suitable `--hero-art` and `--hero-mobile-art` gradients. Motion honors the device’s reduced-motion preference.

## Media

Put originals under `public/images/`. Use paths starting with `/images/`. Development startup and production builds run [prepare-media.mjs](scripts/prepare-media.mjs), which uses sharp to create content-hashed WebP widths for JPEG, PNG, AVIF and WebP sources. The generated manifest and files are ignored. Run `npm run predev` after adding or replacing media while the dev server is running or before a standalone type check on a clean checkout. Remote URLs, videos, SVGs and animated files pass through unchanged. Only put publishable assets in `public/`.

```ts
const photo = { src: "/images/studio.webp", alt: "Sunlit studio desk", position: "65% 50%", ratio: "4/3" };
const film = { kind: "video", src: "/images/tour.webm", poster: "/images/tour.webp", alt: "A walk through the studio", ratio: "16/9" } as const;
const placeholder = { alt: "", label: "Product image 4:5", ratio: "4/5" };
```

| Slot | Recommended source |
| --- | --- |
| Wide hero or gallery | 2400 × 1350, 16:9 |
| Portrait | 1600 × 2000, 4:5, subject near the center |
| Card or story | 1200 × 900, 4:3 |
| Website preview | 1280 × 800, 16:10 |
| Avatar and icons | 400 × 400 avatar, square SVG mark and 180 × 180 PNG touch icon |
| Social preview | 1200 × 630 JPEG or PNG |
| Film | Muted MP4 or WebM under 8 MB with a matching poster |

Write meaningful alt text or `alt: ""` for decoration. Missing paths and failed requests show a reserved-size gradient with a label. Optional example SVGs live in [public/placeholders](public/placeholders). Film playback pauses when out of view. Data saver and reduced motion require manual play. The two portfolio previews are snapshots of the rendered pages. Replace their PNGs when the designs change or omit `preview` to show the background photo alone.

## Contact and RSVP

The original site has no submission backend. With an empty endpoint a valid form opens an email draft. The visitor must send it from their email client. A confirmed RSVP requires a host response. Direct contact links remain available.

To enable delivery, configure a public HTTPS endpoint accepting JSON POST with `subject`, `name`, `email`, `session` and `message`. Allow the deployed origin via CORS. Return a 2xx response on success. Failures and a 15-second timeout leave the draft intact. Validate and rate-limit on the receiving service. The browser includes a honeypot. Keep private credentials on the server.

## Build, verify and deploy

```sh
npm ci
npm run lint
npm run build
npx -y firebase-tools@latest emulators:start --only hosting
```

Use the emulator URL it prints. Check both slugs and the homepage at 360, 768, 1280 and 1920px, test Tab, Shift+Tab, Escape and gallery arrows, and repeat with reduced motion. Run Lighthouse in mobile mode against the static export. Inspect `out/404.html`, `out/sitemap.xml` and `out/robots.txt`.

Firebase Hosting serves `out/`. Confirm the destination in `.firebaserc` and authenticate with the Firebase CLI. For a preview run `npx -y firebase-tools@latest hosting:channel:deploy review --expires 7d`. For a live release run `npx -y firebase-tools@latest deploy --only hosting`.

GitHub Actions already builds same-repository pull requests as previews and publishes pushes to `main`. Supply the four environment settings as repository variables. Use the existing Firebase service account secret in Actions. For a different project also update the workflow project IDs, authentication secret and site origin. Never commit admin credentials.
