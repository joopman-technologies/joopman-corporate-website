/**
 * Build-time pre-rendering for joopman.co.
 *
 * Runs after `vite build` (browser bundle in dist/) and `vite build --ssr src/entry-server.tsx`
 * (server bundle in dist-ssr/). For every public page it writes a complete HTML file with the
 * page's own text, title, description, canonical address, Open Graph tags and structured data,
 * so search engines and link previews see the page without running JavaScript.
 *
 * Output:
 *   dist/index.html                      home page
 *   dist/<path>.html                     every other public page (served at /<path>)
 *   dist/404.html                        real 404 page (noindex)
 *   dist/sitemap.xml                     public, finished pages only
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const SITE_ORIGIN = 'https://joopman.co';

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeText = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON for a <script> tag, safe against "</script>" inside strings. */
const jsonForScript = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

function setMetaContent(html, attr, key, value) {
  const pattern = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`, 's');
  const multiLine = new RegExp(`(<meta\\s+${attr}="${key}"\\s*\\n\\s*content=")[^"]*(")`, 's');
  if (pattern.test(html)) return html.replace(pattern, `$1${escapeAttr(value)}$2`);
  if (multiLine.test(html)) return html.replace(multiLine, `$1${escapeAttr(value)}$2`);
  throw new Error(`index.html is missing <meta ${attr}="${key}">`);
}

function buildPage(template, appHtml, seo, organization) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(seo.title)}</title>`);
  html = setMetaContent(html, 'name', 'description', seo.description);
  html = setMetaContent(html, 'property', 'og:title', seo.title);
  html = setMetaContent(html, 'property', 'og:description', seo.description);
  html = setMetaContent(html, 'property', 'og:url', seo.canonical);
  html = setMetaContent(html, 'name', 'twitter:title', seo.title);
  html = setMetaContent(html, 'name', 'twitter:description', seo.description);

  const headExtras = [];
  if (seo.noindex) {
    headExtras.push('<meta name="robots" content="noindex, follow" />');
  } else {
    headExtras.push(`<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`);
  }
  headExtras.push(`<script type="application/ld+json">${jsonForScript(organization)}</script>`);
  for (const item of seo.jsonLd || []) {
    headExtras.push(`<script type="application/ld+json" data-page-schema>${jsonForScript(item)}</script>`);
  }
  html = html.replace('</head>', `    ${headExtras.join('\n    ')}\n  </head>`);

  if (!html.includes('<div id="root"></div>')) throw new Error('index.html is missing <div id="root"></div>');
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

function outputFileFor(routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html');
  return path.join(distDir, `${routePath.replace(/^\//, '')}.html`);
}

async function main() {
  const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
  const { render, getRoutes, getOrganizationSchema } = await import(pathToFileURL(ssrEntry).href);
  const { prerender, sitemap } = getRoutes();
  const organization = getOrganizationSchema();

  const problems = [];
  for (const routePath of prerender) {
    const { html: appHtml, seo } = await render(routePath);
    if (!seo.title || !seo.canonical) problems.push(`${routePath}: page did not report its title/canonical`);
    if (seo.noindex) problems.push(`${routePath}: rendered as not found / noindex but is listed as public`);
    if (!/<h1[\s>]/.test(appHtml)) problems.push(`${routePath}: no <h1> main heading in the HTML`);
    const file = outputFileFor(routePath);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, buildPage(template, appHtml, seo, organization));
  }

  // Real 404 page, served by Vercel (and server.ts) for unknown addresses.
  const notFound = await render('/__joopman_not_found__');
  await fs.writeFile(
    path.join(distDir, '404.html'),
    buildPage(template, notFound.html, { ...notFound.seo, noindex: true }, organization)
  );

  const today = new Date().toISOString().slice(0, 10);
  const urls = sitemap
    .map((p) => {
      const loc = p === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${p}`;
      return `  <url>\n    <loc>${escapeText(loc)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`;
    })
    .join('\n');
  await fs.writeFile(
    path.join(distDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );

  console.log(`[prerender] ${prerender.length} pages, 404.html, sitemap.xml (${sitemap.length} URLs)`);
  if (problems.length) {
    console.error(`[prerender] Problems found:\n  - ${problems.join('\n  - ')}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
