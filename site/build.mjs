import { mkdir, writeFile } from 'node:fs/promises';
import { casaPage, homePage, pizzaPage, restaurantPage, tableMenuPage } from './pages.mjs';
import { adminPage } from './admin.mjs';

import { casaEnabled, siteOrigin } from './shared.mjs';

const redirectHome = () => `<!doctype html>
<html lang="ro">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex">
  <meta http-equiv="refresh" content="0; url=../">
  <title>AVA Brebu</title>
</head>
<body><a href="../">AVA Brebu</a></body>
</html>
`;

const pages = [
  ['', homePage],
  ['pizzeria/', pizzaPage],
  ['restaurant/', restaurantPage],
  ['meniu/pizzeria/', () => tableMenuPage('pizzeria')],
  ['meniu/restaurant/', () => tableMenuPage('restaurant')],
  ['casa/', casaEnabled ? casaPage : redirectHome],
  ['admin/', adminPage],
];

const urls = [];
for (const [directory, render] of pages) {
  const destination = new URL(`../dist/${directory}`, import.meta.url);
  await mkdir(destination, { recursive: true });
  const html = render().replace(/[ \t]+$/gm, '');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical && !html.includes('content="noindex"')) {
    if (canonical !== `${siteOrigin}/${directory}`) throw new Error(`Unexpected canonical URL: ${canonical}`);
    urls.push(canonical);
  }
  await writeFile(new URL('index.html', destination), html);
}

await writeFile(new URL('../dist/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`);
await writeFile(new URL('../dist/robots.txt', import.meta.url),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`);
