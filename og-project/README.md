# ONROLLING — studio site

React port of the original single-file prototype (`../onrolling.html`), built with Vite.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Contact form

The form POSTs JSON to `VITE_CONTACT_ENDPOINT`. Copy `.env.example` to `.env` and point it at
a real inbox (Formspree, Resend, a serverless function — anything that accepts a JSON POST):

```
VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxx
```

**Until that is set the form reports an error instead of success.** That is deliberate: the
prototype animated a "✓ SCENE LOGGED" confirmation while discarding every submission, so a
missing endpoint now fails loudly rather than silently dropping leads.

## Structure

```
src/
  data/content.js        all copy, services, reel list
  data/legal.js          privacy policy + terms, as structured blocks
  pages/                 Home, LegalPage (renders either doc), NotFound
  context/               lightbox state (lightbox.js = hook, LightboxContext.jsx = provider)
  hooks/                 reduced-motion, timecode, reveal, smooth-scroll, section label
  components/            one per section + Loader, Hud, Lightbox
  styles/global.css      the original stylesheet, ported
```

## Behaviour changes from the prototype

These were bugs in the original rather than design decisions, so the port does not reproduce them:

| Original | Now |
|---|---|
| Loader hung on `window.load`; one stalled video blocked the page forever | Self-contained timeline, no `load` dependency |
| Form discarded submissions and claimed success | Real POST, or a loud error when unconfigured |
| `mouseenter` set `pausedByHover = false` — hover-to-pause never worked | Hover pauses the feed |
| Infinite scroll wrapped on `scrollHeight / 3`, which included 240px of padding, so the feed drifted | Wraps on a measured card set |
| 24 `<video>` elements preloaded on mount | Only cards within 2 of centre mount a video |
| `getBoundingClientRect()` on 24 nodes per scroll event | O(1) arithmetic from one measurement |
| Accordions were `div`s with click handlers | `<button>` + `aria-expanded` + panel region |
| Labels had no `for`, inputs no `id`/`name` | Properly associated and named |
| Lightbox had no Escape, focus trap, or focus restore | All three, plus scroll lock |
| Hero timecode contradicted the HUD timecode | One shared `useTimecode` |
| Hero headline stayed hidden: CSS `translateY(110%)` cannot be undone by `yPercent: 0` | GSAP owns the offset; text fails visible |
| `prefers-reduced-motion` only affected CSS | GSAP, auto-scroll, and typing all respect it |
| Fixed `max-height` on service panels risked clipping | Animated `grid-template-rows` |
| `.clapper-stripes::after` was permanently `opacity: 0` | Fires on submit |
| No meta description, OG tags, or `noscript` | Added |

## Routes

| Path | Page |
|---|---|
| `/` | the one-page site |
| `/privacy` | Privacy Policy |
| `/terms` | Terms & Conditions |
| anything else | 404 |

Client-side routing via react-router, so a static host must rewrite unknown paths to
`index.html`. `public/_redirects` covers Netlify and `vercel.json` covers Vercel; for Nginx
use `try_files $uri /index.html`. Without a rewrite, loading `/privacy` directly 404s.

Both legal documents render from `data/legal.js` — edit the copy there, not in JSX.

## Naming

The brand reads **Onrolling, a Video Production House** — the word "studio" is deliberately
avoided in all visible copy. One exception remains: the contact address is still
`hello@onrolling.studio`, because that is a real domain and renaming it would point at an
inbox that may not exist. It appears in `data/content.js`, `Contact.jsx` (the failure
message) and the `noscript` block in `index.html`. Give me the correct address and I will
change all three.

## Still outstanding

- Reel and hero footage are Google sample clips (16:9, cropped to 9:16). Swap for real work.
- The About terminal copy is unchanged, pending your call.
- Footer phone is a placeholder; social links point at `#`.
- `public/og-cover.jpg` is referenced by the OG tags but not yet added.
