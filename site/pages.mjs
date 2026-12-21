import { stories } from './stories.mjs';
import { pizzaPage as renderPizzaPage } from './pizzeria.mjs';
import { casaEnabled, escapeHtml, layoutFor, menuGroup } from './shared.mjs';
import { categories, menu } from './menu.mjs';

function kitchenGallery(ui) {
  const photos = [
    ['bucatarie', 'Bucătăreasă în bucătăria AVA', 1448],
    ['paine', 'Coșuri cu pâinea casei', 1086],
    ['platou', 'Platou cu sarmale, cârnăciori și mămăligă', 1600],
    ['desert', 'Cheesecake cu citrice și cheesecake cu fructe de pădure', 1448],
  ];
  return `<section class="kitchen-gallery wrap" id="galerie" aria-labelledby="gallery-title">
    <h2 class="kicker" id="gallery-title">Din bucătăria AVA</h2>
    <div class="gallery-grid">
      ${photos.map(([name, alt, width]) => `<a href="${ui.asset(`galerie-${name}.webp`)}" aria-label="Mărește fotografia – ${alt}">
        <img src="${ui.asset(`galerie-${name}-640.webp`)}" alt="${alt}" loading="lazy" decoding="async"
          sizes="(min-width: 1440px) 646px, 45vw"
          srcset="${ui.asset(`galerie-${name}-640.webp`)} 640w, ${ui.asset(`galerie-${name}.webp`)} ${width}w">
      </a>`).join('')}
    </div>
    <dialog class="gallery-viewer" aria-label="Fotografii din bucătăria AVA">
      <img alt="">
      <div class="gallery-controls">
        <button type="button" aria-label="Fotografia anterioară" data-step="-1">←</button>
        <span aria-live="polite"></span>
        <button type="button" aria-label="Fotografia următoare" data-step="1">→</button>
        <button type="button" aria-label="Închide galeria" data-close autofocus>×</button>
      </div>
    </dialog>
    <script type="module" src="${ui.base}gallery.js"></script>
  </section>`;
}

export function homePage() {
  const ui = layoutFor('home');
  const { photo, icon, button, base } = ui;
  const card = ({ href, title, caption, label, image, kind, soon }) => `<a class="entry-card entry-card--${kind}" href="${base}${href}" aria-label="${label}">
    <div class="home-story-photo">${image}</div>
    <div class="home-story-title"><h2>${title}</h2>${icon('home-story-arrow.svg')}</div>
    <p>${soon ? 'În curând · ' : ''}${caption}</p>
  </a>`;

  return ui.document({
    title: 'AVA Brebu • Pizzerie și restaurant',
    description: 'Pizza și bucate bănățene la AVA Brebu. Descoperă meniurile și zonele de livrare.',
    withHeader: false,
    content: `
      <section class="home-intro" aria-labelledby="home-title">
        <h1 class="sr-only" id="home-title">AVA Brebu</h1>
        <img class="home-brand" src="${ui.asset('pizza-header-logo.svg')}" alt="AVA Brebu" width="136" height="136">
        <div class="actions">
          ${button('Rezervă o masă', ui.diningCall, 'wine', 'home-reserve-arrow.svg')}
          <a class="text-link" href="#livrare">Livrare ↓</a>
        </div>
        <div class="entry-grid">
          ${card({
            href: 'pizzeria/', title: 'Pizzeria', caption: 'Mai e loc de o felie?', label: 'Descoperă pizzeria', kind: 'pizza',
            image: `<img class="entry-photo" src="${base}assets/pizza-portrait-640.webp"
              srcset="${base}assets/pizza-portrait-640.webp 640w, ${base}assets/pizza-portrait-1200.webp 1200w"
              sizes="(max-width: 730px) min(440px, 92vw), min(420px, 32vw)" alt="" fetchpriority="high" decoding="async">`,
          })}
          ${card({
            href: 'restaurant/', title: 'Restaurant', caption: 'Bucate bănățene. Oameni la masă.', label: 'Descoperă restaurantul', kind: 'restaurant',
            image: `<img class="entry-photo" src="${base}assets/restaurant-hero-room-mobile.webp" alt="" decoding="async">`,
          })}
          ${casaEnabled ? card({ href: 'casa/', title: 'Cazare', caption: 'Camere liniștite. Dimineți fără grabă.', label: 'Descoperă casa', image: photo('home-room.webp', '', 'entry-photo'), kind: 'stay', soon: true }) : ''}
        </div>
      </section>
      <div class="home-gallery">
        ${kitchenGallery(ui)}
        ${photo('home-seal.svg', '', 'home-story-seal')}
      </div>
      ${ui.deliverySection()}
      ${casaEnabled ? `<section class="home-stay" aria-labelledby="home-stay-title">
        <div class="home-stay-copy">
          <p class="kicker">Cazare</p>
          <div>
            <h2 id="home-stay-title">Mai stai.<br>Îți prinde bine.</h2>
            <p>După o masă bună, vine o noapte liniștită. Camere calde, dimineți blânde și nicio grabă să pleci.</p>
          </div>
          <a class="line-link" href="./casa/">Găsește-ți camera ${icon('home-room-arrow.svg')}</a>
        </div>
        ${photo('home-room.webp', 'Cameră cu pat dublu, mobilier din lemn și lumină naturală', 'home-stay-photo')}
      </section>` : ''}`,
  });
}

export function pizzaPage() {
  return renderPizzaPage(menu, categories);
}

const dailyCourseLabels = [
  ['Felul întâi', 'course-soup.svg'],
  ['Felul principal', 'course-main.svg'],
  ['Alături', 'course-side.svg'],
];

const dailyMenu = menu.filter(({ section, active }) => section === 'daily' && active);

function dailyPanel(ui, table = false) {
  const weightLabel = (grams) => `<span class="daily-weight">${grams}&nbsp;g</span>`;
  return `<section class="daily-panel wrap" id="meniul-zilei" aria-labelledby="daily-title" style="--menu-texture: url('${ui.asset('restaurant-daily-texture.webp')}')">
    <header class="panel-head">
      ${table ? '' : '<p class="kicker">Meniul zilei / O pauză cum se cuvine</p>'}
      <h2 id="daily-title">${table ? 'Meniul zilei' : 'Prânzul are gust la meniul zilei'}</h2>
      <p>Luni – Vineri / 12:00 – 16:00</p>
    </header>
    <div class="daily-grid">
      ${dailyMenu.map(({ name, price, servings, courses, breadWeight }) => `<article class="daily-card">
          <h3 class="sr-only">${escapeHtml(name)}</h3>
          <dl>
            ${dailyCourseLabels.map(([label, icon], index) => {
              const [dish, grams] = courses[index];
              return `<div><dt class="sr-only">${label}</dt><dd>${ui.icon(icon)}<span>${escapeHtml(dish)}</span>${weightLabel(grams)}</dd></div>`;
            }).join('')}
          </dl>
          <div class="daily-summary">
            <p class="daily-bread">${ui.icon('course-bread.svg')}<span>Pâine de casă inclusă</span>${weightLabel(breadWeight)}</p>
            <p class="daily-price">${price} lei <small class="daily-serving">/ ${servings} ${servings === 1 ? 'porție' : 'porții'}</small></p>
          </div>
      </article>`).join('') || '<p>Meniul zilei va fi disponibil în curând.</p>'}
    </div>
    <p class="daily-portion-note">Gramajele și porțiile sunt orientative.</p>
    ${table ? '' : `<div class="daily-footer">
      <div><h3>Veniți mai mulți? Vă facem loc.</h3><p>Pentru grupuri și mese în familie, pregătim totul din timp.</p></div>
      ${ui.button('Contactează-ne', ui.diningCall, 'cream', 'restaurant-daily-arrow.svg')}
    </div>`}
  </section>`;
}

function menuSections(section) {
  const dishes = menu.filter(item => item.section === section && item.active);
  return categories[section].map(category => ({
    id: category.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ +/g, '-'),
    label: escapeHtml(category),
    entries: dishes.filter(item => item.category === category),
  })).filter(group => group.entries.length);
}

function categoryNavigation(groups) {
  return `<label class="menu-category-picker">
      <span class="sr-only">Mergi la categorie</span>
      <select data-menu-jump>
        <option value="">Mergi la categorie</option>
        ${groups.map(({ id, label }) => `<option value="${id}">${label}</option>`).join('')}
      </select>
    </label>
    <nav class="menu-filters" aria-label="Categorii de meniu">
      ${groups.map(({ id, label }) => `<a href="#${id}">${label}</a>`).join('')}
    </nav>`;
}

function restaurantMenu(ui) {
  const groups = menuSections('restaurant');
  if (!groups.length) return '';

  return `<section id="meniu" class="menu-panel wrap menu-panel--green menu-panel--mobile-select" aria-labelledby="menu-title" style="--menu-texture: url('${ui.asset('restaurant-menu-texture.webp')}')">
    <header class="panel-head">
      <p class="kicker">À la carte / Rețete cu rost</p>
      <h2 id="menu-title">Din bucătăria noastră.</h2>
    </header>
    ${categoryNavigation(groups)}
    ${groups.map(({ id, label, entries }) => `<section class="menu-section" id="${id}" aria-labelledby="${id}-title" tabindex="-1">
      <h3 id="${id}-title">${label}</h3>
      ${menuGroup(ui, entries, 'h4')}
    </section>`).join('')}
  </section>`;
}

export function tableMenuPage(section) {
  const ui = layoutFor(section, '../../');
  const restaurant = section === 'restaurant';
  const name = restaurant ? 'Restaurant' : 'Pizzeria';
  const groups = menuSections(section);
  const withDaily = restaurant && dailyMenu.length > 0;
  const links = withDaily ? [...groups, { id: 'meniul-zilei', label: 'Meniul zilei' }] : groups;
  return `<!doctype html>
<html lang="ro">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Meniu ${name} • AVA Brebu</title>
  <link rel="icon" href="${ui.asset('pizza-header-logo.svg')}" type="image/svg+xml">
  <link rel="stylesheet" href="${ui.base}styles.css">
  <link rel="stylesheet" href="${ui.base}table-menu.css">
  <script src="${ui.base}site.js" defer></script>
</head>
<body class="table-menu table-menu--${section}">
  <header class="table-header">
    <div class="table-bar wrap">
      <img src="${ui.asset('pizza-header-logo.svg')}" width="54" height="54" alt="AVA Brebu">
      <nav class="table-switch" aria-label="Alege meniul">
        <a href="../pizzeria/"${restaurant ? '' : ' aria-current="page"'}>Pizzeria</a>
        <a href="../restaurant/"${restaurant ? ' aria-current="page"' : ''}>Restaurant</a>
      </nav>
    </div>
    <div class="table-categories menu-panel--mobile-select">
      ${categoryNavigation([...links, { id: 'livrare', label: 'Livrare' }])}
    </div>
  </header>
  <main class="wrap${restaurant ? ' menu-panel--green' : ''}">
    <h1 class="sr-only">Meniu ${name}</h1>
    ${groups.map(({ id, label, entries }) => `<section class="menu-section" id="${id}" aria-labelledby="${id}-title" tabindex="-1">
      <h2 id="${id}-title">${label}</h2>
      ${menuGroup(ui, entries)}
    </section>`).join('')}
    ${withDaily ? dailyPanel(ui, true) : ''}
    ${links.length ? '' : '<p>Meniul va fi disponibil în curând.</p>'}
    ${ui.deliverySection(true)}
  </main>
</body>
</html>`;
}

export function restaurantPage() {
  const ui = layoutFor('restaurant');
  return ui.document({
    title: 'Restaurant AVA • Bucate bănățene la Brebu',
    description: 'Bucate bănățene, rețete de familie și loc pentru toți ai tăi la restaurantul AVA Brebu.',
    content: `
      <section class="restaurant-hero wrap" aria-labelledby="restaurant-title">
        <picture>
          <source media="(max-width: 500px)" srcset="${ui.base}assets/restaurant-hero-room-mobile.webp">
          <img class="restaurant-hero-photo" src="${ui.base}assets/restaurant-hero-room-2020.webp"
            srcset="${ui.base}assets/restaurant-hero-room-1280.webp 1280w, ${ui.base}assets/restaurant-hero-room-2020.webp 2020w"
            sizes="(min-width: 1440px) 1312px, 92vw" alt="Sală de restaurant luminată cald, cu mese pregătite și oameni în mișcare"
            width="2020" height="778" fetchpriority="high" decoding="async">
        </picture>
        <div class="restaurant-hero-copy">
          <h1 id="restaurant-title">Gustul care<br>ne aduce<br>împreună.</h1>
          <p>Rețete de familie, bucate făcute cu grijă și loc pentru toți ai tăi. La noi, o masă bună se întinde mereu la povești.</p>
          <div class="actions">
            ${ui.button('Vezi meniul zilei', '#meniul-zilei', 'gold', 'pizza-hero-arrow.svg')}
            <a class="text-link" href="${ui.diningCall}">Rezervă o masă ↗</a>
          </div>
        </div>
      </section>
      ${dailyPanel(ui)}
      ${ui.deliverySection()}
      ${restaurantMenu(ui)}
      <section class="restaurant-story wrap">
        ${ui.photo('restaurant-story-tochitura.webp', 'Tochitură cu mămăligă, pâine proaspătă și tacâmuri pe o masă de lemn')}
        <div><p class="kicker">Lasă graba la ușă.</p><h2>Mai mult decât<br>o masă bună.</h2>
        <p>Un prânz între prieteni sau o duminică în familie. La Ava, ne plac mesele care adună oamenii și poveștile care mai cer încă o cafea. Așază-te. Ești de-al casei.</p></div>
      </section>
      ${kitchenGallery(ui)}
      <section class="action-band action-band--occasion wrap">
        ${ui.photo('restaurant-wordmark.svg', 'AVA', 'occasion-wordmark')}
        <div><p class="kicker">Ocazii mici. Mese frumoase.</p><h2>La masă, cu toți ai tăi.</h2><p>Pentru un prânz tihnit sau o întâlnire în familie, îți păstrăm un loc.</p></div>
        <div class="action-stack">
          ${ui.button('Rezervă o masă', ui.diningCall, 'wine', 'home-reserve-arrow.svg')}
          <a class="text-link" href="#meniul-zilei">Meniul zilei, la pachet ↗</a>
        </div>
      </section>
      ${ui.relatedSection('Mai rămâi puțin.', casaEnabled ? [stories.pizza, stories.casa] : [stories.pizza], { compact: true })}`,
  });
}

const rooms = [
  ['Camera dublă', '2 oaspeți · Pat matrimonial · 22 m²', 250, 'home-room.webp'],
  ['Camera twin', '2 oaspeți · Două paturi · 24 m²', 250, 'casa-twin.webp'],
  ['Camera de familie', '4 oaspeți · Două dormitoare · 38 m²', 390, 'casa-family.webp'],
];

const amenities = [
  ['wifi', 'Wi-Fi gratuit'],
  ['parking', 'Parcare privată'],
  ['air', 'Aer condiționat'],
  ['breakfast', 'Mic dejun la cerere'],
  ['food', 'Restaurant &amp; pizzerie'],
  ['landscape', 'Liniște și aer curat'],
];

function roomCard(ui, [name, description, price, image], first = false) {
  return `<article class="room-card${first ? ' room-card--first' : ''}">
    ${ui.photo(image, name, 'room-photo')}
    <div class="room-copy">
      ${first ? '<p class="kicker">Pentru voi doi</p>' : ''}
      <h3>${name}</h3><p class="room-details">${description}</p>
      <p>Baie privată, aer condiționat, Wi-Fi și tot confortul de care ai nevoie.</p>
      <div class="room-cta"><p class="room-price">${price} lei <small>/ noapte</small></p>
      ${ui.button('Întreabă de cameră', '#contact', 'wine', 'casa-room-arrow.svg')}</div>
    </div>
  </article>`;
}

export function casaPage() {
  const ui = layoutFor('casa');
  return ui.document({
    title: 'Casa AVA • Cazare în Brebu',
    description: 'Descoperă camerele Casei AVA din Brebu, Caraș-Severin.',
    content: `
      <section class="casa-hero wrap" aria-labelledby="casa-title">
        <div class="casa-hero-intro">
          <div><p class="kicker">AVA Casa / O pauză de la grabă</p><h1 id="casa-title">Mai stai puțin.</h1></div>
          <div><p>Camere calde, dimineți liniștite și timp pentru tine. Un loc în care să ajungi și să nu mai numeri orele.</p><a class="line-link" href="#camere">Găsește-ți camera ${ui.icon('casa-browse-arrow.svg')}</a></div>
        </div>
        ${ui.photo('home-room.webp', 'Pat dublu într-o cameră luminoasă a Casei AVA', 'casa-hero-photo', true)}
        <div class="casa-hero-caption"><p class="kicker">Confort simplu. Odihnă adevărată.</p><p>Rămâi pentru liniște. Revino de drag.</p></div>
      </section>
      <section class="rooms wrap" id="camere" aria-labelledby="rooms-title">
        <div class="section-split-head">
          <div><p class="kicker">Trei feluri de a te odihni</p><h2 id="rooms-title">Odihnă, în felul tău.</h2></div>
          <p>Alege camera. Lasă restul în grija noastră.</p>
        </div>
        ${roomCard(ui, rooms[0], true)}
        <div class="rooms-grid">${rooms.slice(1).map((room) => roomCard(ui, room)).join('')}</div>
      </section>
      <section class="stay-info wrap" aria-label="Informații pentru ședere" style="--menu-texture: url('${ui.asset('casa-info-texture.webp')}')">
        <div><h2>Tot ce contează.</h2>
          <ul class="amenities">${amenities.map(([icon, title]) => `<li>${ui.icon(`casa-${icon}.svg`)}${title}</li>`).join('')}</ul>
        </div>
        <div><h2>Înainte să vii.</h2>
          <dl class="stay-details">
            <div><dt>Check-in</dt><dd>de la 14:00</dd></div>
            <div><dt>Check-out</dt><dd>până la 11:00</dd></div>
            <div><dt>Rezervări</dt><dd>Direct, prin telefon sau mesaj</dd></div>
            <div><dt>Micul dejun</dt><dd>Disponibil la cerere</dd></div>
          </dl>
          <p>Tarife orientative pe cameră și pe noapte. Disponibilitatea se confirmă la rezervare.</p>
        </div>
      </section>
      <section class="action-band wrap">
        <div><p class="kicker">Un weekend sau încă o zi?</p><h2>Spune-ne când vii.</h2><p>Scrie-ne perioada și câți sunteți. Îți găsim camera potrivită și pregătim restul.</p></div>
        ${ui.button('Întreabă de disponibilitate', '#contact', 'wine', 'casa-ask-arrow.svg')}
      </section>
      ${ui.relatedSection('Și pofta e binevenită.', [stories.pizza, stories.restaurant], { compact: true, subtitle: 'O masă bună, la câțiva pași.' })}`,
  });
}
