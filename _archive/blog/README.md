# Archived blog

The blog section (posts, listing pages, RSS feeds) was removed from the public site.
These files are kept here so they can be restored later.

To restore: move `content/blog` and `content/blog-fr` back to `src/content/`,
`content.config.ts` back to `src/`, and `pages/*` back to `src/pages/`,
then re-add the Blog link in `src/layouts/Layout.astro` and remove the
blog redirects from `public/_redirects`.
