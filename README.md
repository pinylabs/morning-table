# Morning Table

> **Preview: the full template is being built by the Pinies.** This repository is a small working EmDash site: its home page is the accepted design, and the rest is EmDash's own `marketing-cloudflare` template. The Pinies' real build lands here later.

A calm, photo-led EmDash site for a neighbourhood café: one picture, a short menu and Book a table.

![Morning Table's home page](.piny/preview.webp)

## Demo

The live demo: [morning-table.piny.cloud](https://morning-table.piny.cloud/).

## Start it

- **In Piny:** pick it in the Templates tab.
- **Outside Piny:** `npm create astro -- --template github:pinylabs/morning-table`, then `pnpm install` and `pnpm dev`, and open `/_emdash/admin` to set up the site.

It needs Node 22 or later and pnpm. On Cloudflare it uses a D1 database (`DB`) and an R2 bucket (`MEDIA`), as EmDash's Cloudflare templates do.

## Build and deploy it

It runs on Cloudflare Workers and keeps its content in Cloudflare's services, named in `wrangler.jsonc`: a D1 database (`DB`) and an R2 bucket for media (`MEDIA`). To put it on your own Cloudflare account:

1. Sign in with Wrangler: `pnpm exec wrangler login`.
2. Make the database and the bucket, and put the database's id that Wrangler prints into `wrangler.jsonc`, as its `database_id`:

   ```sh
   pnpm exec wrangler d1 create morning-table
   pnpm exec wrangler r2 bucket create morning-table-media
   ```

3. Build and deploy: `pnpm run deploy`, which runs `astro build` and then `wrangler deploy`.

Then open `/_emdash/admin` on the deployed site to set it up. Cloudflare's [Astro guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/) and Wrangler's [commands](https://developers.cloudflare.com/workers/wrangler/commands/) say more.

## Photos

The site's own copies are kept in the repository, each at the width its largest place needs, and every page credits them in its footer. The pages' photos are in `seed/media`: the seed brings them into the site's media library (R2, and the local copy of it in development), so an editor can replace any of them in the admin, and the pages draw them through EmDash's `<Image>` at the sizes each place needs. Each `$media` entry in `seed/seed.json` names its file by the repository's raw address at the commit that added it, since EmDash only downloads seeded media from a public address. The preview home in `src/pages/index.astro` is written in the page itself, not EmDash content, so it draws the same photos from `src/assets/home` through `astro:assets`, which serves them as WebP at the widths the page needs.

- The home's hero, first of three; the About page: [Keghan Crossland](https://unsplash.com/@keghancphoto) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/modern-coffee-shop-interior-with-curved-counter-ZZxmc66SjfM), kept as `seed/media/morning-table-counter.jpg` and `src/assets/home/morning-table-counter.jpg`.
- The home's hero, second; the About and Visit pages: [Aleksandra Dementeva](https://unsplash.com/@alexphotogram) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/long-wooden-table-with-chairs-in-a-modern-room-K8fPaxVDJyU), kept as `seed/media/morning-table-table.jpg` and `src/assets/home/morning-table-table.jpg`.
- The home's hero, third; the Menu page: [Joe Hepburn](https://unsplash.com/@thatjoebloke) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/cup-of-cappuccino-EcWFOYOpkpY), kept as `seed/media/morning-table-cappuccino.jpg` and `src/assets/home/morning-table-cappuccino.jpg`.
- The home's bakery band; the Bakery page: [Conor Brown](https://unsplash.com/@commonboxturtle) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/a-bunch-of-croissants-that-are-on-a-table-sqkXyyj4WdE), kept as `seed/media/morning-table-croissants.jpg` and `src/assets/home/morning-table-croissants.jpg`.

The footer's credits for the other pages come from `src/utils/credits.ts`; keep it in step with the seed's photos.

With EmDash's Edit mode turned on, a page's title is changed in place; its blocks' words and photos are kept in the page's one blocks field, so a click on them opens that field in the admin.

## Styling

Tailwind CSS 4. The design tokens (colours, fonts, type scale, spacing, widths, radii) are in `src/styles/theme.css`, the one file to edit to retheme the site; `src/styles/global.css` holds the dark variant, the base styles and the few components. Motion is calm and stops under `prefers-reduced-motion`.

## The footer

Every footer shows the five Pinies who made the site, left to right: Sara the Designer with the pencil, Kai the Developer with the laptop, Your Innie with the golden key, a little larger in the middle, Lee who checks with the magnifying glass, and Mia the Reviewer with the lightbulb (`src/components/PiniesFaces.astro`). On the home they play one of four entrances when they come into view. Beside them, "Made by the Pinies in Piny Studio, on EmDash." links Piny Studio with its mark and [EmDash](https://emdashcms.com/) with EmDash's mark (`src/components/EmDashMark.astro`, the `LogoIcon` of `@emdash-cms/admin` 1.4.0, MIT, Copyright 2026 Cloudflare Inc.).

## Licence

MIT. The Piny Studio mark in `public/brand/` is Piny's and isn't covered by the MIT licence. Built on EmDash's `marketing-cloudflare` template, MIT, Copyright 2026 Cloudflare Inc.; its notice is kept in [LICENSE](LICENSE). Made by the Pinies in [Piny](https://piny.studio/).

The fonts, Cormorant Garamond and Karla, come from their Fontsource packages, installed from the lockfile, and Astro serves them from the site itself: no font service is asked. Each is under the SIL Open Font License 1.1, which its package holds.
