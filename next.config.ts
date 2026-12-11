import type { NextConfig } from "next";

/**
 * Pages from the old WordPress site (mrimankato.com) and where their content
 * lives now, so old Google results, bookmarks and links still land somewhere
 * useful. Each old page existed twice: the live `/new-*` copy in the menu and
 * an older unlinked copy. `/contact/` needs no entry; it's still /contact.
 * Mapping from docs/content-plan.md §2.
 */
const oldSitePages: Record<string, string> = {
  "/new-services": "/residential",
  "/services": "/residential",
  "/new-furnaceac": "/residential/heating",
  "/furnaceac": "/residential/heating",
  "/new-products": "/about#brands",
  "/products": "/about#brands",
  "/new-projects": "/commercial/projects",
  "/projects": "/commercial/projects",
  "/new-safety": "/about#safety",
  "/safety": "/about#safety",
  "/new-management": "/about/team",
  "/management": "/about/team",
  "/new-specials": "/financing",
  "/new-contact": "/contact",
  // Dropped pages and WordPress leftovers.
  "/home": "/",
  "/test": "/",
  "/hello-world": "/",
  "/feed": "/",
  "/comments/feed": "/",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(oldSitePages).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
