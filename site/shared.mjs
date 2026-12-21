const diningPhone = '+40 734 229 229';
const diningCall = `tel:${diningPhone.replaceAll(' ', '')}`;
const diningMap = 'https://maps.app.goo.gl/gPSRSJkumgxwuME99';
const casaMap = 'https://www.google.com/maps/search/?api=1&amp;query=Brebu%2C+Cara%C8%99-Severin%2C+Rom%C3%A2nia';
export const casaEnabled = false;
export const siteOrigin = 'https://www.ava-brebu.ro';
const destinations = [
  ['pizzeria/', 'Pizzeria'],
  ['restaurant/', 'Restaurant'],
  ...(casaEnabled ? [['casa/', 'Casa']] : []),
];

export function layoutFor(page, base = page === 'home' ? './' : '../') {
  const asset = (file) => `${base}assets/site/${file}`;
  const icon = (file) => `<img class="icon" src="${asset(file)}" alt="" aria-hidden="true">`;
  const photo = (file, alt, classes = '', eager = false) =>
    `<img class="${classes}" src="${asset(file)}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

  function button(label, href, tone = 'wine', arrow) {
    return `<a class="pill pill--${tone}" href="${href}">${label}${arrow ? icon(arrow) : ''}</a>`;
  }

  function header() {
    const links = destinations.map(([path, label]) =>
      `<a href="${base}${path}"${path === `${page}/` ? ' aria-current="page"' : ''}>${label}</a>`).join('');
    const logo = page === 'casa'
      ? '<span class="nav-wordmark">ava</span><span class="kicker">/ CASA</span>'
      : `<img src="${asset(page === 'pizzeria' ? 'pizza-header-logo.svg' : 'restaurant-header-logo.svg')}" width="127" height="127" alt="">`;
    const reserve = page === 'casa'
      ? button('Întreabă de o cameră', '#contact', 'outline', 'casa-header-arrow.svg')
      : button('Sună', diningCall, page === 'restaurant' ? 'green' : 'wine', 'home-reserve-arrow.svg');
    return `<header class="page-header${page === 'casa' ? ' page-header--casa' : ''}">
      <div class="page-header-inner wrap">
        <nav class="page-nav" aria-label="Navigare principală">${links}${page === 'casa' ? '' : '<a href="#livrare">Livrare</a>'}</nav>
        <a class="page-brand" href="${base}" aria-label="AVA Brebu, acasă">${logo}</a>
        <div class="page-reserve">${reserve}</div>
      </div>
    </header>`;
  }

  function deliverySection(table = false) {
    return `<section class="action-band delivery${table ? '' : ' wrap'}" id="livrare" aria-labelledby="delivery-title">
        <div>
          <h2 id="delivery-title">Livrăm în Brebu și împrejurimi.</h2>
          <p>Sună pentru livrare sau ridică personal comanda de la AVA.</p>
          <div class="actions">
            ${button(diningPhone, diningCall, 'wine', 'home-reserve-arrow.svg')}
            ${page === 'pizzeria' && !table ? `<a class="text-link" href="${diningCall}">Rezervă o masă ↗</a>` : ''}
          </div>
        </div>
        <table aria-label="Comanda minimă pentru livrare în localitățile din jurul Brebului">
          <thead><tr><th scope="col">Localitate</th><th scope="col">Comandă minimă</th></tr></thead>
          <tbody>
            <tr><th scope="row">Valeadeni, Zorlențu Mare</th><td>100 lei</td></tr>
            <tr><th scope="row">Apadia</th><td>150 lei</td></tr>
            <tr><th scope="row">Delinești, Zorlencior</th><td>200 lei</td></tr>
            <tr><th scope="row">Soceni</th><td>250 lei</td></tr>
            <tr><th scope="row">Cornuțel</th><td>300 lei</td></tr>
          </tbody>
        </table>
      </section>`;
  }

  function relatedCard({ href, label, title, image, imageSrc = asset(image), description }, compact) {
    return `<a class="related-card ${compact ? 'related-card--compact' : ''}" href="${base}${href}">
      <img class="related-photo" src="${imageSrc}" alt="" loading="lazy" decoding="async">
      <div>${label ? `<p class="kicker">${label}</p>` : ''}<h3>${title}</h3>
      ${description ? `<p class="related-description">${description}</p>` : ''}</div>
      ${icon('home-story-arrow.svg')}
    </a>`;
  }

  function relatedSection(title, cards, { compact = false, subtitle = '', seal = '' } = {}) {
    return `<section class="related wrap">
      <div class="related-head"><h2>${title}</h2>${subtitle ? `<p class="kicker">${subtitle}</p>` : ''}</div>
      <div class="related-grid${seal ? ' related-grid--seal' : ''}">
        ${relatedCard(cards[0], compact)}
        ${seal ? photo(seal, '', 'related-seal') : ''}
        ${cards[1] ? relatedCard(cards[1], compact) : ''}
      </div>
    </section>`;
  }

  function footer() {
    const casa = page === 'casa';
    const directions = casa ? casaMap : diningMap;
    const arrow = '<span aria-hidden="true">↗</span>';
    return `<footer id="contact" class="site-footer ${casa ? 'site-footer--casa' : 'site-footer--patterned'}">
      <div class="wrap">
        ${casa ? '<p class="kicker">Suntem aici. Cu drag.</p>' : ''}
        <div class="footer-head">
          <h2>${casa ? 'Ne vedem la Ava.' : 'Hai să ne vedem.'}</h2>
          <a class="footer-direction" href="${directions}" aria-label="${casa ? 'Găsește Brebu pe hartă' : 'Găsește AVA Brebu pe Google Maps'}">${icon(casa ? 'casa-footer-arrow.svg' : 'home-footer-arrow.svg')}</a>
        </div>
        <div class="footer-columns">
          <a class="footer-brand" href="${base}" aria-label="AVA Brebu, acasă">
            ${casa ? '<span class="nav-wordmark">ava</span><span class="kicker">Gust. Odihnă. Împreună.</span>' : photo('home-footer-logo.svg', '', 'footer-seal')}
          </a>
          <nav class="footer-links" aria-label="Explorează">
            <p class="kicker">Explorează</p>
            ${destinations.map(([path, label]) => `<a href="${base}${path}">${label}</a>`).join('')}
          </nav>
          <div class="footer-links">
            <p class="kicker">${casa ? 'Planifică o vizită' : 'Contact &amp; rezervări'}</p>
            ${casa ? '' : `<a href="${diningCall}">${diningPhone}</a>`}
            <a href="${directions}">${casa ? 'Cum ajungi la noi' : 'Brebu, Caraș-Severin'} ${arrow}</a>
            <a href="${base}restaurant/#meniul-zilei">Meniul zilei${casa ? '' : ` ${arrow}`}</a>
          </div>
          ${casa ? `<div class="footer-links">
            <p class="kicker">Contact &amp; rezervări</p>
            <p>Brebu, Caraș-Severin</p>
            <p class="footer-note">Detaliile de rezervare vor fi publicate aici.</p>
          </div>` : `<div class="footer-links">
            <p class="kicker">Ținem legătura</p>
            <p>Instagram ${arrow}</p>
            <p>Facebook ${arrow}</p>
          </div>`}
        </div>
        <div class="footer-bottom">
          <p>© 2026 AVA</p>
          ${casa ? '' : '<p class="footer-legal">Confidențialitate Cookies ANPC</p>'}
        </div>
      </div>
    </footer>`;
  }

  function document({ title, description, content, withHeader = true }) {
    return `<!doctype html>
<html lang="ro">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f1eddf">
  <meta name="description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ro_RO">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <title>${title}</title>
  <link rel="canonical" href="${siteOrigin}/${page === 'home' ? '' : page + '/'}">
  <link rel="icon" href="${base}assets/ava-logo.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${base}styles.css">
  ${page === 'pizzeria' || page === 'restaurant' ? `<script src="${base}site.js" defer></script>` : ''}
</head>
<body class="page-${page}">
  <a class="skip-link" href="#continut">Mergi la conținut</a>
  ${withHeader ? header() : ''}
  <main id="continut">${content}</main>
  ${footer()}
</body>
</html>
`;
  }

  return { base, asset, button, icon, photo, document, relatedSection, deliverySection, diningCall, diningPhone };
}

export function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function nutritionFacts(nutrition) {
  if (!nutrition) return '';
  const number = value => value.toLocaleString('ro-RO', { maximumFractionDigits: 1 });
  const allergens = [
    nutrition.allergens?.length && `Alergeni: ${nutrition.allergens.map(escapeHtml).join(', ')}`,
    nutrition.traces?.length && `Poate conține urme de: ${nutrition.traces.map(escapeHtml).join(', ')}`,
  ].filter(Boolean).join('. ');
  return `
    <p class="dish-nutrition">${number(nutrition.energyKcal)} kcal · ${number(nutrition.energyKj)} kJ / 100 g${allergens ? `<br>${allergens}` : ''}</p>`;
}

function menuItem({ name, price, description, weight, volume, sideWeights = [], servings, note, section, nutrition }, heading) {
  const grams = value => `${section === 'restaurant' ? value.toLocaleString('ro-RO') : value} g`;
  const portion = [weight && grams(weight), volume && `${volume} ml`, ...sideWeights.map(grams)].filter(Boolean).join(' / ');
  const people = servings && `${servings} ${servings === 1 ? 'persoană' : 'persoane'}`;
  const detail = [people, portion, note].filter(Boolean).join(' · ');
  const formattedPrice = price?.toLocaleString('ro-RO', { minimumFractionDigits: Number.isInteger(price) ? 0 : 2 });
  return `<div class="dish-copy">
    <div class="dish-title"><${heading}>${escapeHtml(name)}</${heading}>${price == null ? '' : `<p class="dish-price">${formattedPrice} <small>lei</small></p>`}</div>
    ${description ? `<p class="dish-description">${escapeHtml(description).replaceAll('\n', '<br>')}</p>` : ''}
    ${detail ? `<p class="dish-detail">${escapeHtml(detail)}</p>` : ''}${nutritionFacts(nutrition)}
  </div>`;
}

export function menuGroup(ui, entries, heading = 'h3') {
  const withPhoto = entries.filter(({ photo }) => photo);
  const withoutPhoto = entries.filter(({ photo }) => !photo);
  return `${withPhoto.length ? `<p class="kicker menu-featured-label">Recomandările casei</p><div class="dish-grid dish-grid--featured">
    ${withPhoto.map((item) => `<article class="featured-dish">
      <div class="featured-photo">${ui.photo(escapeHtml(item.photo), escapeHtml(item.name))}${item.label ? `<span class="featured-label">${escapeHtml(item.label)}</span>` : ''}</div>
      ${menuItem(item, heading)}
    </article>`).join('')}
  </div>` : ''}
  ${withoutPhoto.length ? `<div class="dish-grid">${withoutPhoto.map((item) => `<article class="dish">${menuItem(item, heading)}</article>`).join('')}</div>` : ''}`;
}

export function menuPanel(ui, { title, caption, categories, items, texture, tone, mobileSelect = false }) {
  return `<section id="meniu" class="menu-panel wrap menu-panel--${tone}${mobileSelect ? ' menu-panel--mobile-select' : ''}" data-menu aria-labelledby="menu-title" style="--menu-texture: url('${ui.asset(texture)}')">
    <header class="panel-head">
      <p class="kicker">${caption}</p>
      <h2 id="menu-title">${title}</h2>
    </header>${mobileSelect ? `
    <label class="menu-category-picker">
      <span class="sr-only">Categorie de meniu</span>
      <select data-menu-select>
        ${categories.map((label, index) => `<option value="${index}">${escapeHtml(label)}</option>`).join('')}
      </select>
    </label>` : ''}
    <div class="menu-filters" role="group" aria-label="Categorii de meniu">
      ${categories.map((label, i) => `<button type="button" data-menu-filter="${i}" aria-controls="menu-group-${i}" aria-pressed="${i === 0}">${label}</button>`).join('')}
    </div>
    ${categories.map((label, index) => {
      const entries = items.filter(({ category }) => category === label);
      return `<div id="menu-group-${index}" data-menu-group="${index}"${entries.length ? '' : ' class="menu-empty"'}${index === 0 ? '' : ' hidden'}>
        ${entries.length ? menuGroup(ui, entries) : `<h3>${label}</h3><p>Preparatele din această categorie vor fi adăugate în curând.</p>`}
      </div>`;
    }).join('')}
    <p class="menu-review-note">Meniu de prezentare. Produsele și prețurile se confirmă înainte de lansare.</p>
  </section>`;
}
