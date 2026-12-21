import { stories } from './stories.mjs';
import { layoutFor, menuPanel } from './shared.mjs';

export function pizzaPage(menu, categories) {
  const ui = layoutFor('pizzeria');
  return ui.document({
    title: 'Pizzeria AVA • Felie cu felie.',
    description: 'Descoperă meniul Pizzeriei AVA din Brebu. Alege pizza de 34 sau 48 cm, la masă sau la pachet.',
    content: `
      <section class="pizza-hero wrap" aria-labelledby="pizzeria-title">
        <picture>
          <source media="(max-width: 730px)"
            srcset="${ui.base}assets/pizza-portrait-640.webp 640w, ${ui.base}assets/pizza-portrait-1200.webp 1200w"
            sizes="(max-width: 425px) 390px, 92vw">
          <img class="pizza-hero-photo" src="${ui.base}assets/pizza-hero-1920.webp"
            srcset="${ui.base}assets/pizza-hero-1280.webp 1280w, ${ui.base}assets/pizza-hero-1920.webp 1920w, ${ui.base}assets/pizza-hero-2560.webp 2560w"
            sizes="(min-width: 1440px) 1312px, 92vw" alt="" fetchpriority="high" decoding="async">
        </picture>
        <div class="pizza-hero-copy">
          <p class="kicker">Pizzeria AVA · Brebu</p>
          <h1 id="pizzeria-title">Felie cu<br><em>felie.</em></h1>
          <p>Margherita, Diavola sau poate o pizza AVA? Alege una de 34 cm pentru tine sau împarte una de 48 cm cu ai tăi.</p>
          <div class="actions">
            ${ui.button('Descoperă meniul', '#meniu', 'gold', 'pizza-hero-arrow.svg')}
            <a class="text-link" href="#livrare">Livrare ↓</a>
          </div>
        </div>
      </section>
      ${ui.deliverySection()}
      ${menuPanel(ui, {
        title: 'Ce-ți face poftă?', caption: 'Alege. Împarte. Mai ia o felie.',
        categories: categories.pizzeria, items: menu.filter(({ section, active }) => section === 'pizzeria' && active),
        texture: 'pizza-menu-texture.webp', tone: 'wine', mobileSelect: true,
      })}
      ${ui.relatedSection('Mai rămâi puțin.', [
        {
          href: stories.restaurant.href, title: 'Restaurantul nostru',
          imageSrc: `${ui.base}assets/restaurant-hero-room-mobile.webp`,
          description: 'La prânz cu prietenii sau duminica în familie, te așteptăm la masă în Brebu.',
        },
        {
          href: `${stories.restaurant.href}#meniu`, title: 'Bucate bănățene', image: 'galerie-platou.webp',
          description: 'Ți-e poftă de sarmale cu mămăligă, smântână și ardei iute? Descoperă meniul restaurantului.',
        },
      ], { seal: 'pizza-seal.svg' })}`,
  });
}
