import { SITE } from '../site.mjs'; export const GET = () => new Response(`User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
