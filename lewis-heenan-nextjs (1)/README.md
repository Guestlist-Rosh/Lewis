# Lewis Heenan Training — Next.js redesign

This version rebuilds the site as a **Next.js + Tailwind CSS + Framer Motion** app, as requested. It's a genuinely different stack from the previous plain-HTML site, so a couple of things about how you run and deploy it are different too — read "Deploying this" below before you drag anything into Netlify.

## What's new in this pass

- **Hero photo replaced** with your new cutout, set inside an angled frame with a soft vignette that blends its edges into the dark background.
- **Bigger logo mark** in the top-left (was 38px, now 56px) and a **bigger, brass-coloured "Creative Personal Training"** tagline next to it.
- **New video section** ("Watch a session before you book one") with your four Facebook Reels — hover a card (tap on mobile) and it mounts the embed and autoplays muted; move away and it unmounts again.
- **Subtler palette** — dropped the neon citron from the last version for a deep ink background with a muted brass/gold and steel-blue accent. No neon anywhere now.
- **Framer Motion throughout** — staggered entrance animations, hover lifts on cards/buttons, a mouse-following ambient glow behind the hero copy, spring-timed micro-interactions.
- Booking wizard, pricing, quals, coverage areas, footer — all carried over with the same content and functionality as before, now as React state instead of vanilla JS.

## About your hero photo

Heads up: the file you sent (`Remove_background_project_...png`) still has its **sky background baked in as fully opaque pixels** — the background wasn't actually removed, it's not a transparent PNG. I tried an automatic cutout on our end and the result was messy around the face and logo, so rather than ship something that looks broken, I kept your photo as-is and used a framing + vignette treatment to blend the sky into the site's dark background, which reads as intentional rather than accidental.

If you can get a **proper transparent PNG** (most background-removal tools have a toggle for this, or ask whoever generated that file to export with transparency), swapping it in is a one-line change in `components/Hero.tsx` — send it over and I'll drop it in.

## Running it locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`. Changes to any file hot-reload in the browser.

## Deploying this — how it's different from before

The previous version was a single `index.html` you could drag straight into Netlify. **This version needs a build step**, because Next.js compiles the React/Tailwind/Framer Motion code into static output before it can be served. The good news: this is still a five-minute job, no server to manage.

**Easiest route — Vercel** (made by the Next.js team, free tier is generous):
1. Push this folder to a GitHub repo (ask me if you want help with that).
2. Go to [vercel.com](https://vercel.com), sign up, click **Add New → Project**, and import the repo.
3. Leave all settings on their defaults — Vercel detects Next.js automatically. Click **Deploy**.
4. You get a live link immediately, and every future push to GitHub redeploys automatically.

**Staying on Netlify:** Netlify supports Next.js too — connect the same GitHub repo under **Add new site → Import an existing project**, and Netlify's Next.js runtime handles the build for you. Manual drag-and-drop deploys (like before) aren't an option for a Next.js project, since there's a compile step involved.

If you'd rather keep the simple "drag a folder into Netlify" workflow you had before, say the word and I can port these exact visual changes (new photo, video section, bigger logo, new palette) back into the plain HTML version instead — no build step, same result in the browser.

## Facebook video embeds

The four reels are wired up in `lib/data.ts` under `reels`. To swap or add one, just change the `href` to the reel's Facebook URL — the embed code is generated automatically. A couple of things worth knowing:
- Facebook's player occasionally blocks autoplay depending on the visitor's browser/ad-blocker settings — if that happens, the poster card still shows and clicking plays it normally.
- These load from Facebook's own servers, so they'll only appear once the site's live on a real domain (not always visible from `localhost` depending on Facebook's embed restrictions) — check the reels once deployed.

## Formspree & Stripe

Same as before — search `FORM_ENDPOINT` in `components/BookingModal.tsx` to wire up your Formspree inbox, and the Stripe Payment Link step for the "reserve" step is noted in the code comments in the same file.

## File map

```
app/
  layout.tsx        fonts + page metadata
  page.tsx           assembles every section
  globals.css        design tokens, duotone photo treatment, pulse-line divider, noise texture
components/
  Nav.tsx            sticky nav, bigger logo + tagline
  Hero.tsx           hero with your new photo, stats, postcode ticker
  VideoReels.tsx      hover-to-play Facebook Reels section
  BookingModal.tsx    5-step booking wizard
  Sections.tsx        About / Services / intro offer / packages / how-it-works / areas / CTA / footer
  PulseDivider.tsx    the signature animated line between sections
lib/data.ts           all editable content — prices, services, postcodes, reel links, quals
public/images/        your portrait
```
