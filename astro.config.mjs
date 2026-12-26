import { defineConfig } from 'astro/config';
import { SITE } from './src/site.mjs';
export default defineConfig({ site: SITE.url, output: 'static', trailingSlash: 'never', build: { format: 'file' }, compressHTML: true, devToolbar: { enabled: false } });
