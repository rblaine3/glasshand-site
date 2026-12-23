# Glasshand site

Static pages for glasshand.com: the home page, use-case pages, device pages, comparisons, guides, FAQ, docs and pricing.

Preview: https://glasshand-site-github.vercel.app

## How it is laid out

- Every page is a plain `.html` file at its real address. `guides/is-it-safe.html` is served at `/guides/is-it-safe`.
- Beside each page is a plain-text `.md` version for AI crawlers, at the same address plus `.md`.
- All links and pictures are written from the site root (`/pricing`, `/assets/...`), so the files work on any host that serves this folder at the top of the domain.
- `llms.txt`, `sitemap.xml` and `robots.txt` list the pages. `agents.md` and `openapi.json` are the existing files, unchanged.

## Moving it onto glasshand.com

1. **Keep the addresses exactly.** Canonical tags, the sitemap, `llms.txt`, share tags and structured data all use `https://glasshand.com/<address>` with no `.html` and no trailing slash. Serve each page at that address (on Vercel, `cleanUrls: true` does it; see `vercel.json`).
2. **Serve the `.md` files and `llms.txt` as plain text** at the top of the domain.
3. **Put `robots.txt` and `sitemap.xml` at the top of the domain.** The live site has neither today.
4. **Add analytics back.** The analytics script was removed from this copy.
5. **Do not copy the noindex rule to the real domain.** `vercel.json` adds `X-Robots-Tag: noindex` only on `*.vercel.app`, so the preview stays out of search. On glasshand.com no page should send noindex.
6. **After it is live:** add the site in Google Search Console and Bing Webmaster Tools, submit `https://glasshand.com/sitemap.xml`, and ask for indexing of the home page and the five use-case pages first.
7. **Check a few pages** with Google's Rich Results Test (FAQ, breadcrumb and product markup are on the pages) and share one link in Slack or iMessage to see the preview picture.

## Not final

Some lines still need a check by the Glasshand team before launch: how larger orders are planned, the "not a bulk sender" note, and anything about stock, lead time or uptime, which the pages leave to a call.
