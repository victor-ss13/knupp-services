# Knupp Services

One-page site for Knupp Services (tile, marble and flooring in South Florida), in English (`/`), Portuguese (`/pt`) and Spanish (`/es`).

Next.js (App Router), TypeScript and SCSS Modules, exported as static files. No backend.

## Run

Requires Node.js 26.

```sh
npm ci
npm run dev
```

The dev server runs at http://localhost:3000. `npm run build` writes the static site to `out/`.

## Where things live

| What                                      | Where                                |
| ----------------------------------------- | ------------------------------------ |
| Text                                      | `src/i18n/en.ts`, `pt.ts`, `es.ts`   |
| Languages and their paths                 | `src/i18n/locales.ts`                |
| Phone, links, opening hours, preview mode | `src/config/site.ts`                 |
| Reviews and gallery photos                | `src/data/`                          |
| Search data (sitemap, robots, JSON-LD)    | `src/app/`, `src/lib/businessJsonLd.ts` |
| Design rules                              | `DESIGN.md`                          |
| Credits and sources                       | `CREDITS.md`                         |

`preview` in `src/config/site.ts` keeps every page out of search engines (`noindex`) and shows the preview notice in the footer.

## Process photos

Original photos are not in git. Put them in `images/work/`, then:

```sh
npm run images
```

The script writes WebP copies without metadata to `public/images/work/`, including the portrait crop of the hero used on phones. Commit the copies.

It only processes the photos listed in `PHOTOS` in `scripts/process-images.mjs`. To add one to the gallery, add it to that list and to `src/data/work.ts`, with a caption and alt text in each dictionary. The script does not delete copies of photos taken off the list; remove them with `git rm`.

If the hero photo changes, also rebuild the link preview image with `node scripts/make-share-image.mjs`.

## Validate

```sh
npm run lint
npm run format:check
npm test
npm run build
npx tsc --noEmit
```

Run `tsc` after the build, which generates the route types. GitHub Actions runs the same steps on every push and pull request.

`npm run format` fixes formatting.

Unit tests use Vitest and live in `tests/`. `npm run test:watch` reruns them on every save. They also check that every photo in `src/data/work.ts` and the hero has its files in `public/images/work/`, so run `npm run images` before them when a photo changes.

## Publish

The site is published at https://knuppservices.com, on the owner's Cloudflare account, from `main`. The domain is set in `wrangler.jsonc` and in `src/config/site.ts`. Work on a branch, check that CI passes, then merge.

## Set up another computer

```sh
git clone https://github.com/victor-ss13/knupp-services.git
cd knupp-services
git config core.hooksPath .githooks
npm ci
```

The `git config` line turns on the commit message hook and is needed once per clone. To run `npm run images` there, copy the originals into `images/work/` by hand.
