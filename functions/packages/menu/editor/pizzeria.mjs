import { pizzaPage } from './pizzeria-page.mjs';

export function pizzeriaPreview(menu) {
  const active = new Set(menu.filter(item => item.section === 'pizzeria' && item.active).map(item => item.category));
  const pizza = ['Pizza 34 cm', 'Pizza 48 cm', 'Extra pizza'];
  const pizzaTabs = active.has('Pizza') ? ['Pizza', ...pizza.filter(category => active.has(category))] : pizza;
  return pizzaPage(menu, { pizzeria: [...pizzaTabs, 'Burgeri', 'Paste', 'Salate', 'Deserturi', 'Băuturi'] })
    .replace('<head>', '<head>\n  <meta name="robots" content="noindex">')
    .replaceAll('href="../"', 'href="https://www.ava-brebu.ro/"')
    .replaceAll('href="../restaurant/', 'href="https://www.ava-brebu.ro/restaurant/')
    .replaceAll('href="../casa/', 'href="https://www.ava-brebu.ro/casa/');
}
