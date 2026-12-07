# Padayon nga Pagpamantala

A static, mobile-first editorial website built with Svelte 5, TypeScript, Tailwind CSS v4, GSAP (`ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, `CustomEase`), Phosphor icons (`phosphor-svelte`), and self-hosted Fontsource fonts (`Instrument Serif` + `Newsreader`).

## Running locally

Install dependencies (first time only):

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Type-check Svelte and TypeScript:

```bash
npm run check
```

Build the static production site into `dist/` and preview it locally:

```bash
npm run build
npm run preview
```

## Deploying the `dist/` folder (no git required)

Running `npm run build` produces a self-contained static `dist/` folder (`base: './'` is configured in `vite.config.ts` so sub-paths also work).

### Netlify (Drag and Drop)
1. Run `npm run build`.
2. Open [app.netlify.com/drop](https://app.netlify.com/drop) (or your Netlify **Sites** dashboard).
3. Drag and drop the entire `dist/` folder onto the upload area.

### Cloudflare Pages (Direct Upload)
1. Run `npm run build`.
2. In the Cloudflare dashboard, go to **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Give the project a name and upload the `dist/` folder.

## Deep links (URL hashes)

Each booklet page has a direct URL hash for QR codes:

- `#cover` — Cover (Page 1)
- `#overview` — Overview (Page 2)
- `#key-findings` — Key Findings (Page 3)
- `#activities` — Activities and Exercises (Page 4)
- `#activity-1` — "Small Wins" Progress Board (Page 5)
- `#activity-2` — "Check-In Ritual" (Page 6)
- `#activity-3` — "Comp Day After Big Push" (Page 7)
- `#activity-4` — Weekly "Staff Shout-Out" (Page 8)
- `#references` — References (Page 9)
- `#back-cover` — Back Cover (Page 10)

## Adding references later

Open `src/lib/content.ts` and add citation strings to `REFERENCES_CONTENT.references`:

```ts
export const REFERENCES_CONTENT = {
  heading: 'References',
  references: [
    'Author, A. (Year). Title of source...',
  ] as string[],
} as const
```

When `references` is empty (`[]`), the References page renders blank ruled notebook lines. Once entries are added, they automatically render as a numbered list. Rebuild (`npm run build`) and re-upload `dist/`.

## QR code tips for the printed booklet

- **Use a short, stable URL** (and include a `#hash` such as `#activity-2` when linking straight to a specific page).
- **Test the scan on a real phone** before sending the booklet to print, checking both the landing page and any page-specific QR links.
- **Print the QR code at least 2 cm × 2 cm wide** with clear white margin (quiet zone) around it so smartphone cameras focus reliably.

## Assets & Licenses

All runtime assets are self-hosted and bundled into `dist/` (zero external runtime network requests):

- **Instrument Serif** (`@fontsource/instrument-serif`, Latin 400 + 400 italic) — [Fontsource](https://fontsource.org/fonts/instrument-serif) · **OFL-1.1**
- **Newsreader** (`@fontsource/newsreader`, Latin 400 + 400 italic + 600) — [Fontsource](https://fontsource.org/fonts/newsreader) · **OFL-1.1**
- **Phosphor Icons for Svelte** (`phosphor-svelte`, tree-shaken inline SVGs) — [phosphoricons.com](https://phosphoricons.com/) · **MIT**
- **GSAP** (`gsap`: Core, `ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, `CustomEase`) — [gsap.com/licensing](https://gsap.com/licensing) · **Standard "No Charge" GSAP License**
- **Svelte 5**, **Vite**, **Tailwind CSS v4** (**MIT**) and **TypeScript** (**Apache-2.0**)

See [CREDITS.md](CREDITS.md) for the complete dependency, asset, and research reference log.
