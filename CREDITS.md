# Credits & Licenses

All runtime dependencies, fonts, and icons are self-hosted and bundled into `dist/` with zero external runtime network requests.

## Fonts (Self-Hosted `.woff2`, Latin Subset)
- **Instrument Serif** (`@fontsource/instrument-serif` v5.3.1) — Designed by Rodrigo Fuenzalida & Jordan Egstad. Source: [Fontsource / Google Fonts](https://fontsource.org/fonts/instrument-serif). License: **SIL Open Font License 1.1 (OFL-1.1)**.
- **Newsreader** (`@fontsource/newsreader` v5.3.1) — Designed by Production Type. Source: [Fontsource / Google Fonts](https://fontsource.org/fonts/newsreader). License: **SIL Open Font License 1.1 (OFL-1.1)**.

## Icons
- **Phosphor Icons for Svelte** (`phosphor-svelte` v3.1.1) — Individual tree-shaken inline SVG icons (`BookOpenText`, `Compass`, `ChartLineUp`, `ListChecks`, `Kanban`, `ChatsCircle`, `Coffee`, `Megaphone`, `Notebook`, `UsersThree`, `Quotes`, `CaretDown`, `ArrowDown`, `ArrowUp`, `ArrowUpRight`, `List`, `X`). Source: [phosphoricons.com](https://phosphoricons.com/) / [npmjs.com/package/phosphor-svelte](https://www.npmjs.com/package/phosphor-svelte). License: **MIT**.
- **Custom SVG Ornaments & Registration Marks** — Authored inline in project components (`Cover.svelte`, `Activity.svelte`, `KeyFindings.svelte`, `Page.svelte`).

## Frameworks, Styling & Animation
- **Svelte 5** (`svelte`) — [svelte.dev](https://svelte.dev/). License: **MIT**.
- **Vite** (`vite`, `@sveltejs/vite-plugin-svelte`) — [vite.dev](https://vite.dev/). License: **MIT**.
- **TypeScript** (`typescript`) — [typescriptlang.org](https://www.typescriptlang.org/). License: **Apache-2.0**.
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`) — [tailwindcss.com](https://tailwindcss.com/). License: **MIT**.
- **GSAP** (`gsap` v3.15.1 — Core, `ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, `CustomEase`) — [gsap.com](https://gsap.com/). License: **Standard "No Charge" GSAP License** ([gsap.com/licensing](https://gsap.com/licensing)).

## UI Primitives Decision
- Hand-built accessible Contents drawer (`role="dialog"`, `aria-modal="true"`, Escape handling, focus restoration) and semantic progress bar (`<progress>` / `aria-valuenow`) rather than adding `bits-ui` + `@floating-ui` overhead for a single modal menu.

## Design Research References (Inspiration Only — No Code, Assets, or Fonts Copied)
- `https://sirup.online/owaridiary/`
- `https://www.c-na.dev/`
- `https://oryzo.ai/`
- `https://gsap.com/showcase/`
- `https://rekhchandsahu.com/`
- `https://xiftstudio-bloom.netlify.app`
- `https://www.cnsl404.com/`
- `https://below-the-grassland.ameen-abdullah.dev/`
- `https://lettra.dev`
