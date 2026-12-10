# mrimankato.com scrape (10 Dec 2026)

Source material for the redesign. See [`../docs/content-plan.md`](../docs/content-plan.md) for the analysis.

- `pages/`: every published page converted to Markdown. The `new-*` files are the live pages in the menu; the `legacy-*` files are published but not linked from the menu. `_site-chrome-homepage-full.md` is the full homepage, including the header and footer.
- `images/`: all 43 images from the site's media library at full original resolution, prefixed with their upload month. The content plan rates each one for reuse.
- `raw/`: original WordPress API responses (`pages.clean.json`, `posts.json`, `media.json`) and the rendered HTML of each live page (`live-*.html`).
