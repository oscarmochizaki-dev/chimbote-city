# Story page sandbox (Hannah)

Practice project for the Chimbote bilingual story page, built before Oscar's
repo skeleton exists. Next.js 16 (App Router, TypeScript).

## Run

```bash
npm install
npm run dev
```

Open:
- http://localhost:3000/es/stories/la-bahia
- http://localhost:3000/en/stories/the-bay

Checks: `npx tsc --noEmit`, `npm run lint`, `npm run build`.

## What moves to the real repo later

| Keep (my work) | Replace with Oscar's version |
| --- | --- |
| `src/app/[locale]/stories/[slug]/` (page + CSS) | `src/app/[locale]/layout.tsx` (temporary) |
| `src/content/stories/` (type, fixture, helpers) | `src/app/[locale]/page.tsx` (temporary Home) |
| | `src/app/globals.css` and `src/i18n/` labels |
| | temporary language link inside the story page |

The image in `public/images/` is a labeled development sample, not real content.
