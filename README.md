# Intora Slides

Public slide deck for **Intora**, a cloud-based fagsystem for Norwegian municipal flyktningtjeneste and voksenopplæring.

Built with Vite + React 19 + TypeScript + Tailwind v4 + Motion + Lucide — same stack as the [rollercoaster](https://anatoliid.github.io/rollercoaster/) reference deck.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Keyboard shortcuts:

- `Space` / `→` — next slide
- `←` — previous slide
- `r` — reset to first slide
- `f` — toggle fullscreen

## Build

```bash
npm run build       # outputs to dist/
npm run preview     # serve the production build locally
npm run lint        # tsc --noEmit
```

The build is path-relative (`base: './'` in `vite.config.ts`), so it works on any GitHub Pages URL — user/org pages, project pages, or a custom domain.

## Publish to GitHub Pages

1. Create a new GitHub repo (e.g. `intora-slides`) and push this folder.
2. In the repo settings, go to **Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main`. The workflow at `.github/workflows/deploy.yml` will build and publish on every push.
4. The site appears at `https://<your-org>.github.io/intora-slides/`.

That's it — no extra config needed.

## Editing the deck

All slide content lives in [`src/constants.ts`](src/constants.ts). Each slide is a `SlideData` object with title, phase, mood, bullet points, optional stats, speaker script, background colour, accent colour, and a Lucide icon name.

The default visual is a generated stat panel. To use a real image instead, set `imageURL` and remove `visualType: 'panel'`.

## Project layout

```
src/
  App.tsx              # navigation, keyboard, fullscreen, autoplay, progress bar
  constants.ts         # SLIDES array — edit this to change deck content
  types.ts             # SlideData type
  index.css            # Tailwind v4 entry + font import
  main.tsx             # React mount
  components/
    Slide.tsx          # one slide: title, bullets, presenter notes, animations
    Visual.tsx         # image OR generated stat panel
  lib/
    utils.ts           # cn() — tailwind-merge + clsx
```
