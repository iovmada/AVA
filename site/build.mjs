import { mkdir, writeFile } from 'node:fs/promises';
import { casaPage, homePage, pizzaPage, restaurantPage, tableMenuPage } from './pages.mjs';
import { adminPage } from './admin.mjs';

import { casaEnabled } from './shared.mjs';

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

for (const [directory, render] of pages) {
  const destination = new URL(`../dist/${directory}`, import.meta.url);
  await mkdir(destination, { recursive: true });
  const html = render().replace(/[ \t]+$/gm, '');
  await writeFile(new URL('index.html', destination), html);
}
