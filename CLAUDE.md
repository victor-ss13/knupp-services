# CLAUDE.md

## Project
Knupp Services one-page site (tile, marble, flooring; South Florida).
- Main goal: tap-to-call 772-985-2631.
- Three languages: English at `/`, Brazilian Portuguese at `/pt`, neutral US Spanish ("usted") at `/es`. Static HTML; no redirect by browser language, no cookie, no `localStorage`.
- The site stays noindex until the owner approves.
- Pending for when noindex is removed: add `hreflang` alternates for the three languages.

## Stack (planned)
Next.js (App Router) + TypeScript + SCSS Modules, static export, no backend.
- Copy lives in `src/i18n/en.ts`, `pt.ts` and `es.ts`, never inside components; components get texts through props. `en.ts` defines the `Dictionary` type, so a missing key in `pt` or `es` breaks the build. No i18n library.
- Never translate: business names, the slogan, "BTR #153118", "Google", "Instagram", phone, review authors and review text (kept in English with `lang="en"`).
- One root layout per language (`src/app/(en)` and `src/app/[lang]`); the single English 404 is `src/app/global-not-found.tsx` (needs `experimental.globalNotFound`).
- Reviews are data (text, author, rating, date); the section links to the Google profile.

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

## Visual refactor
- Hero photo is `knupp-floor-pattern-01`; do not repeat it in the gallery.
- `design/assets/` and `design/*.png` are not tracked.
- Originals in `images/work/` are never committed; the site uses copies from `npm run images` in `public/images/work/` (no metadata).
- Explore branches (direction B Black Marble and direction C photo-first) come later from the same base commit.

## Next.js agent rules
@AGENTS.md
