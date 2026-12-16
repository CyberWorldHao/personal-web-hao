# Profile upgrade verification

Tested on 16 December 2026 against the production static export served over loopback with gzip. No production deployment, external form submissions or seat reservations were made.

## Build and configuration

- `npm run lint`, `npm run build` and `git diff --check` passed.
- Built with both homepage keys. Verified that `/` uses the selected profile and retains the named canonical. Rebuilt with the business default and no mock endpoint in the final output.
- Verified named profile HTML, Open Graph and Twitter tags, organization data, sitemap and robots. The custom error page returned HTTP 404 for an unknown path. Neither sample session advertises a public Event to crawlers.
- The initial project contained uncommitted changes to both pages, styles and routing. Work was kept in the working tree, with builds after the renderer migration, visual changes, profile switch and performance adjustments.

## Mobile Lighthouse

Lighthouse 12.8.2 in Chrome, mobile simulation. Scores are local lab measurements and may vary with machine load, hosting and content. The final build uses standard Next.js CSS delivery and defers offscreen section layout on small screens.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Business | 94 | 100 | 100 | 100 | 3.0 s | 0 | 100 ms |
| Boardgame | 94 | 100 | 100 | 100 | 2.7 s | 0.00056 | 160 ms |

## Browser checks

- Captured Playwright screenshots on Chrome, Edge, Firefox and WebKit at 360 × 800, 768 × 1024, 1280 × 800 and 1920 × 1080. Both profiles had a single H1, working hash targets, alt attributes and no horizontal page overflow. Chrome axe checks against WCAG 2.1 A and AA reported no violations across all eight profile and width combinations.
- Keyboard checks covered skipping to main, opening and closing the mobile dialog, Tab and Shift+Tab wrapping, Escape and focus restoration, FAQ toggling, gallery arrows, game search, all four filters, clearing filters and both RSVP links.
- Simulated touch advanced the gallery. Tested section links in Chrome and WebKit. After the header condensed, a direct contact link placed the section within 2px of the header edge in both browsers. The mobile menu navigated to Work and Games, where searching for Azul returned one card.
- Both sites fit a 3840 × 2160 viewport in Chrome and WebKit. Blocking the hero photo requests in those browsers produced the automatic labeled fallback on both pages.
- Simulated 47px top and 34px bottom safe areas at 360px and 100px side insets at 1280px in Chrome. These and desktop WebKit are simulations. Physical iOS Safari and a physical 4K display were not tested.
- Normal scrolling changed the sticky story visual and applied subtle hero scaling. Reduced motion turned off smooth scrolling and zoom, kept all headings visible and yielded zero running animations.
- Intercepted local test requests verified validation, the honeypot, pending state, a 422 response with draft preservation and a 2xx response with reset on each form. These tests do not establish delivery to a live inbox.
- The supplied profiles contain still photography. Playback behavior for a real video and data saver on a physical device remains unverified.
