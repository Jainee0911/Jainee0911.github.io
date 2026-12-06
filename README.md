# Jainee Patel, portfolio

My personal site at **https://jainee0911.github.io**: React, Vite, Tailwind v4, shadcn/ui and a few React Bits animations.

## Run it locally

```bash
npm install
npm run dev
```

## Edit the content

Everything the site says lives in `src/data/profile.ts`: intro, projects, skills, education, hobbies and links.

### Add your photo

The hero has a photo frame covered in stickers.

1. Put your photo in `public/`, e.g. `public/jainee.jpg`. A 4:5 portrait crop fits best.
2. In `src/data/profile.ts`, set `photo: "jainee.jpg"`.

### Certificates

Each certificate in `src/data/profile.ts` (`certificates`) points at files in `public/certificates/` by its `slug`:

- `<slug>-thumb.webp`: the small image on the pinboard (about 560px on the long side)
- `<slug>.webp`: the full image in the viewer (about 1600px)
- `<slug>.pdf`: the original, linked from the viewer when `pdf: true`

### Mochi the bunny

Mochi (`src/components/mochi/`) sits on the top edges of page elements. Any element with `data-perch="0.2"` is a place she can sit, at 20% of its width. Optional attributes:

- `data-perch-min` / `data-perch-max`: how far along the edge she may walk toward the cursor
- `data-perch-say`: a line she says the first time she lands there
- `data-perch-start`: where she pops up after the loader

Other parts of the page can talk to her with `emitMochi()` from `src/lib/mochi.ts`, for example `emitMochi({ type: "cheer", text: "Nice!" })`. Visitors can tuck her into a burrow with the moon button, and that choice is remembered.

The favicon (`public/favicon.svg`) and the nav logo are her head.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

One-time setup: in the repo on GitHub, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
