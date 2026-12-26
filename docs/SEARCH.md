# Search engines and AI assistants

Set up 2026-12-26. Google Search Console and Bing Webmaster Tools hold kapowatlas.com under Henry's personal Google login, next to eukleos. Method copied from eukleos `docs/seo.md`.

## What exists
- Ownership tags on the front page, from `src/site.mjs`. Removing one loses access.
- Titles say what people type ("Strongest Marvel characters, ranked by power level"). Every page has its own title, description and canonical address.
- Structured data (JSON-LD, the format search engines read) on every page: site, breadcrumbs, people, films, ranked lists.
- `/powers` and `/powers/<kind>`: everyone with one power, ranked. Under 5 people the page is noindex and left out of the sitemap.
- `/c/<id>.md` and `/mcu/<id>.md`: Markdown copies for AI assistants, noindex, with a canonical header to the real page.
- `/llms.txt`, and `/robots.txt` that welcomes search and AI crawlers by name.
- `/sitemap.xml`: a page's date changes only when its content does. `tools/finish.mjs` remembers the dates in `data/lastmod.json`; commit that file.
- `/versus#a=..&b=..` for free pairs. The part after # is not a separate page to a crawler; the pairs worth ranking have their own `/versus/<a>-vs-<b>`.
- Cloudflare: Always Use HTTPS is on, and the redirect rule "Redirect from WWW to root" sends www to the bare address.

## Commands
- `npm run check`: broken links, then titles, descriptions, canonicals, structured data, sitemap and spoiler words. Must say 0 problems.
- `npm run deploy`: build, check, deploy, then IndexNow (tells Bing and others which pages changed). Needs Henry's yes.

## Rule
No Doomsday spoiler in a title, description, structured data, `llms.txt` or `.md` copy. The spoiler block on `/doomsday` is `data-nosnippet`.
