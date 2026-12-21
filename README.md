# Chimbote Story Page (Hannah)

A bilingual (Spanish / English) story page for the Chimbote community website.
Each story pairs a photograph with a resident's memory, and readers can switch
languages while staying on the same story.

This is a practice project built before the team repository skeleton exists.
The story page will move into the shared repo, where it will use the team's
common layout, header, footer and language switch.

## Features

- **Bilingual routes** with localized slugs, e.g. `/es/stories/la-bahia` and
  `/en/stories/the-bay`
- **Language switch by stable story ID**: switching keeps the same photo and
  credit and changes the title, text and interface labels
- **Reusable template**: one page renders every story; adding a story only
  needs a new data file
- **Responsive photo** that keeps its original proportions with no horizontal
  scrolling at 375, 768 and 1440 px
- **Optional fields**: an unknown approximate date is omitted, not left blank
- **SEO and accessibility**: localized page titles, `hreflang` alternates,
  `<html lang>`, descriptive alt text, visible keyboard focus, semantic HTML
  (`article`, `figure`, `figcaption`, `dl`)
- **Development samples kept out of search** with `noindex`
- **Next.js 16 instant navigation**: URL params are read inside a `<Suspense>`
  boundary so the route can share a prefetched App Shell

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- CSS Modules and CSS variables
- ESLint

## Screenshots

_Add phone and desktop screenshots here._

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open:

- http://localhost:3000/es/stories/la-bahia
- http://localhost:3000/en/stories/the-bay
- http://localhost:3000/es/stories/sample (story without a date)

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the production version |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type-check without building |

## Project structure

```
src/
  app/[locale]/
    layout.tsx                  temporary layout (validates es / en)
    page.tsx                    temporary home page
    stories/[slug]/
      page.tsx                  story page template
      story.module.css          story page styles
  content/stories/
    types.ts                    Story data type
    index.ts                    story list and lookup helpers
    la-bahia.ts, sample.ts      development fixtures
  i18n/locales.ts               supported languages and interface labels
public/images/                  development sample image
```

## Adding a story

1. Create a file in `src/content/stories/` following `la-bahia.ts`.
2. Give it a unique `id` and a unique slug for each language.
3. Import it in `src/content/stories/index.ts` and add it to `stories`.

The page template does not need to change.

## Moving to the team repository

| Keep (my work) | Replace with the shared version |
| --- | --- |
| `src/app/[locale]/stories/[slug]/` (page and CSS) | `src/app/[locale]/layout.tsx` |
| `src/content/stories/` (type, helpers) | `src/app/[locale]/page.tsx` (home) |
| | `src/app/globals.css` and `src/i18n/` labels |
| | temporary language link on the story page |

## Content note

All text and the image in this repository are labeled development samples,
not real contributions. Real photos, credits and translations are added only
after permission and editorial approval.
