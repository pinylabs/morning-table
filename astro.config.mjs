import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { d1, r2 } from "@emdash-cms/cloudflare";
import icon from "astro-iconset";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

// The home page draws the seed's photos through astro:assets. `compile` makes WebP at build time with Sharp for any
// page that is prerendered and asks Cloudflare for no image binding. A page rendered on the server, as EmDash's pages
// are, serves the copy as it is from the site's own assets, which is why each copy is kept at the width its largest
// place needs. `cloudflare-binding`, the default, would resize them on the server, but its `/_image` route cannot
// load the original on a site that Piny publishes, so every photo there would be broken.
export default defineConfig({
	// The fonts are the @fontsource files that the lockfile installs, served from the site itself through Astro's fonts
	// option: no request to a font service, the first face preloaded, and fallbacks whose metrics match, so text does not move
	// when a face arrives. Each family keeps its licence, the SIL Open Font License; see the README.
	fonts: [
		{
			provider: fontProviders.local(),
			name: "Cormorant Garamond",
			cssVariable: "--font-cormorant-garamond",
			fallbacks: ["serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2"], weight: "400 600", style: "normal" },
					{ src: ["@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2"], weight: "400 600", style: "italic" },
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: "Karla",
			cssVariable: "--font-karla",
			fallbacks: ["sans-serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/karla/files/karla-latin-wght-normal.woff2"], weight: "400 600", style: "normal" },
				],
			},
		},
	],
	output: "server",
	adapter: cloudflare({ imageService: "compile" }),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	vite: {
		plugins: [tailwindcss()],
		ssr: {
			optimizeDeps: {
				// Pre-bundle so it isn't discovered mid-render, which would trigger
				// a Vite dep re-optimization and break in-flight worker imports
				// under the Cloudflare dev runner (workerd).
				include: ["astro-iconset/components"],
			},
		},
	},
	integrations: [
		react(),
		icon({
			// Only ship the Phosphor icons actually referenced in templates,
			// not the full @iconify-json/ph set (which adds megabytes to the
			// deployed worker bundle).
			include: {
				ph: [
					"arrow-right",
					"bell-simple",
					"buildings",
					"chart-bar",
					"chat-circle",
					"check",
					"check-circle",
					"clock",
					"cloud",
					"code",
					"currency-dollar",
					"envelope",
					"file-text",
					"gauge",
					"globe",
					"heart",
					"leaf",
					"lifebuoy",
					"lightning",
					"list",
					"lock",
					"map-pin",
					"pause",
					"phone",
					"play",
					"plug",
					"plus",
					"shield-check",
					"sparkle",
					"star",
					"sun",
					"thermometer-simple",
					"trend-up",
					"users-three",
					"x",
				],
			},
		}),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
		}),
	],
	// The webfonts, Cormorant Garamond and Karla, come from the Google Fonts
	// link in src/layouts/Base.astro and src/pages/index.astro.
	devToolbar: { enabled: false },
});
