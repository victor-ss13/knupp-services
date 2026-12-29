# CLAUDE.md

## Project
Knupp Services one-page site (tile, marble, flooring; South Florida).
- Main goal: tap-to-call 772-985-2631.
- Three languages: English at `/`, Brazilian Portuguese at `/pt`, neutral US Spanish ("usted") at `/es`. Static HTML; no redirect by browser language, no cookie, no `localStorage`.
- Live at https://knuppservices.com, approved by the owner on 2026-12-24. `preview` in `src/config/site.ts` stays `false`; `true` would hide the site from search engines again.
- Search data comes from `src/config/site.ts` and `src/i18n/locales.ts`: canonical and `hreflang` (`src/i18n/metadata.ts`), `src/app/sitemap.ts`, `src/app/robots.ts` and the business JSON-LD (`src/lib/businessJsonLd.ts`). The JSON-LD only repeats what the page shows, with no rating, reviews or street address.

## Stack
Next.js (App Router) + TypeScript + SCSS Modules, static export, no backend.
- Copy lives in `src/i18n/en.ts`, `pt.ts` and `es.ts`, never inside components; components get texts through props. `en.ts` defines the `Dictionary` type, so a missing key in `pt` or `es` breaks the build. No i18n library.
- Never translate: business names, the slogan, "BTR #153118", "Google", "Instagram", phone, review authors and review text (kept in English with `lang="en"`).
- One root layout per language (`src/app/(en)` and `src/app/[lang]`); the single English 404 is `src/app/global-not-found.tsx` (needs `experimental.globalNotFound`).
- Reviews are data (text, author, rating, date); the section links to the Google profile.
- Business data lives in `src/config/site.ts`, including opening hours and `preview` (`noindex` on every page plus the footer notice).
- Prefixed routes come from `src/i18n/locales.ts`; do not list `pt` and `es` in route files.
- Image file names, widths and the hero data live in `src/lib/images.ts`.
- Node 26. CI (`.github/workflows/ci.yml`) runs lint, format check, unit tests, build and `tsc --noEmit` on every push and pull request.
- Unit tests use Vitest and live in `tests/` (outside `src/`): `npm test` runs once, `npm run test:watch` keeps watching.

## Source of truth
`DESIGN.md` wins over the mockups in `design/`.

## Division of work
- The developer (Victor) types the code in `src/`.
- Claude Code does infrastructure and review only (git, build, lint, Prettier, Lighthouse, audits) and does NOT edit `src/`.
- Review reports are read-only.

## Git rules
- One commit per theme.
- `git add <file>`, never `git add .`.
- Run `git diff --stat` first.
- No `--amend`, no `reset --hard`.
- No `Co-Authored-By`, `Claude-Session` or "Generated with Claude Code" in commits or PRs (enforced by `.claude/settings.json` and `.githooks/commit-msg`).
- In every new clone, run once: `git config core.hooksPath .githooks`.
- No push, PR, merge or deploy without an explicit request.

## Honesty
- No "Licensed & Insured", prices, specific cities, invented reviews, badges or awards.
- Only the 3 real Google reviews, original text.
- AI-made images are labeled in `CREDITS.md`.
- Photos of unfinished work never appear in prominent places.

## Images
- Hero photo is `knupp-floor-pattern-01`; do not repeat it in the gallery.
- Narrow portrait screens get the portrait crop of the hero through `<picture>`. Its aspect ratio (0.7) must stay equal to or wider than the one in the media query.
- Originals in `images/work/` are never committed; the site uses copies from `npm run images` in `public/images/work/` (no metadata).
- The script only processes the photos in its `PHOTOS` list; `public/images/work/` holds nothing the site does not use.
- `design/assets/` and `design/*.png` are not tracked.

## Next.js agent rules
@AGENTS.md
