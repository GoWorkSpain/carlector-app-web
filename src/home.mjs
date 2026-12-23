// The home page. The texts are in content/<lang>/home.mjs, the cards in content/cards.mjs, the
// looks in assets/home.css and the animations in assets/home.js.
import { CARDS, RARITIES } from "./content/cards.mjs";
import { icon } from "./icons.mjs";

const IMG = "/assets/img/cars/";
const byslug = Object.fromEntries(CARDS.map((card) => [card.slug, card]));
const rarityOf = Object.fromEntries(RARITIES.map((rarity) => [rarity.slug, rarity]));
const esc = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const title = ([first, second], tag = "h2") => `<${tag}>${esc(first)} <b>${esc(second)}</b></${tag}>`;

const years = (card) => (!card.to || card.to === card.from ? `${card.from}` : `${card.from}-${card.to}`);
const seconds = (value, lang) => value.toLocaleString(lang === "es" ? "es-ES" : "en-GB", { minimumFractionDigits: 1 });

/** Everything the scanner needs to draw a card: assets/home.js reads it from the page. */
export function cardData(card, t, lang) {
  const { specs, card: labels, rarities } = t;
  const rarity = rarityOf[card.rarity];
  return {
    rarity: card.rarity, rank: rarity.rank, points: rarity.points, icon: icon(rarity.icon), label: rarities.names[card.rarity],
    brand: card.brand, name: card.name, initials: card.brand.slice(0, 3).toUpperCase(),
    img: `${IMG}${card.slug}.webp`, outline: `${IMG}${card.slug}-o.webp`, body: `${IMG}${card.slug}-f.webp`,
    front: [years(card), `${card.hp} ${labels.hp}`, `${seconds(card.zero, lang)} s`, `${card.top} km/h`],
    back: [
      specs.layout[card.layout].replace("{n}", card.cylinders), `${card.cc.toLocaleString(lang === "es" ? "es-ES" : "en-GB", { useGrouping: "always" })} cc`,
      specs.aspiration[card.aspiration], `${card.torque} Nm`, `${card.weight.toLocaleString(lang === "es" ? "es-ES" : "en-GB", { useGrouping: "always" })} kg`, specs.gearbox[card.gearbox], specs.drive[card.drive],
    ],
  };
}

function bigCard(data, t) {
  const l = t.card;
  const front = [l.years, l.power, l.zero, l.top];
  const back = [l.architecture, l.displacement, l.aspiration, l.torque, l.weight, l.gearbox, l.drive];
  return `<div class="card r-${data.rarity}" id="card"><div class="card-in">
    <div class="face front">
      <div class="art"><img id="card-img" src="${data.img}" alt="${esc(data.name)}" width="720" height="480" fetchpriority="high">
        <span class="badge-r"><span id="card-icon">${data.icon}</span><span data-f="label">${esc(data.label)}</span></span><span class="brand3" data-f="initials">${data.initials}</span>
        <p class="art-name"><small data-f="brand">${esc(data.brand)}</small><strong data-f="name">${esc(data.name)}</strong></p></div>
      <dl class="stats">${front.map((label, i) => `<div><dt>${label}</dt><dd data-front="${i}">${data.front[i]}</dd></div>`).join("")}</dl>
      <span class="flip-hint">${esc(t.hero.flip)}</span>
    </div>
    <div class="face back" aria-hidden="true">
      <p class="back-name"><small><span data-f="brand">${esc(data.brand)}</span> · <span data-front="0">${data.front[0]}</span></small><strong data-f="name">${esc(data.name)}</strong></p>
      <dl class="specs">${back.map((label, i) => `<div><dt>${label}</dt><dd data-back="${i}">${esc(data.back[i])}</dd></div>`).join("")}</dl>
      <span class="flip-hint">${esc(t.hero.flipBack)}</span>
    </div>
    <span class="glare"></span></div>
    <button class="flip" id="flip" type="button" aria-label="${esc(t.hero.flip)}"></button>
  </div>`;
}

const chip = (slug, t) => `<span class="chip"><i></i>${esc(t.rarities.names[slug])}</span>`;

function miniCard(card, t, lang, lazy = true) {
  const sub = [card.variant, card.category[lang]].filter(Boolean).join(" · ");
  return `<span class="mini r-${card.rarity}"><span class="mini-art"><img src="${IMG}${card.slug}-s.webp" alt="" width="400" height="267"${lazy ? ' loading="lazy"' : ""}>${chip(card.rarity, t)}<span class="year">${card.from}</span></span><span class="mini-body"><strong>${esc(card.short)}</strong><small>${icon("tag")}${esc(sub)}</small></span></span>`;
}

function lockedCard({ rarity, brand, year, outline }, t) {
  return `<span class="mini locked r-${rarity}"><span class="mini-art">${outline ? `<span class="outline" style="--m:url(${outline})"></span>` : ""}<span class="padlock">${icon("lock")}</span>${chip(rarity, t)}<span class="year">${year}</span></span><span class="mini-body"><strong>${esc(brand)}</strong><small>${icon("lock")}${esc(t.card.locked)}</small></span></span>`;
}

/** The three cards of the logo with real art; the invitation page shows them too. */
export function logoFan(t, lang) {
  return `<div class="trio" aria-hidden="true">${["lamborghini-huracan-evo-spyder", "jaguar-e-type-roadster-s1", "porsche-911-gt3-rs-991-2"].map((slug) => miniCard(byslug[slug], t, lang, false)).join("")}</div>`;
}

let medals = 0;
function medal(level, symbol) {
  const id = `m${(medals += 1)}`;
  return `<svg class="medal ${level}" viewBox="0 0 100 126" aria-hidden="true"><defs><linearGradient id="${id}" x1=".2" y1="0" x2=".85" y2="1"><stop offset="0" class="s1"/><stop offset="1" class="s2"/></linearGradient></defs><path class="tail" d="M27 66 45 74 36 122 24 111 9 114ZM73 66 55 74 64 122 76 111 91 114Z"/><circle class="disc" cx="50" cy="50" r="47.5" fill="url(#${id})"/><circle class="ring" cx="50" cy="50" r="34"/><ellipse class="shine" cx="40" cy="22" rx="23" ry="10" transform="rotate(-24 40 22)"/><g class="sym" transform="translate(33 33) scale(1.42)">${/<svg[^>]*>(.*)<\/svg>/.exec(icon(symbol))[1]}</g></svg>`;
}

/** The night street seen through the viewfinder. */
const STREET = `<svg class="street" viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b16"/><stop offset=".3" stop-color="#18223d"/><stop offset=".5" stop-color="#4a3247"/><stop offset=".6" stop-color="#a5603f"/></linearGradient>
<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2734"/><stop offset=".45" stop-color="#141824"/><stop offset="1" stop-color="#090c13"/></linearGradient>
<filter id="blur" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="7"/></filter></defs>
<rect width="400" height="560" fill="url(#sky)"/>
<path fill="#0b101c" d="M0 132h52v52h34V100h60v124h30v-72h44v96h36V116h58v78h30v-60h56v196H0z"/>
<g fill="#ffc158" opacity=".55"><path d="M14 142h7v9h-7zM34 142h7v9h-7zM14 176h7v9h-7zM98 108h8v10h-8zM120 108h8v10h-8zM98 140h8v10h-8zM186 154h7v9h-7zM272 126h8v10h-8zM294 160h8v10h-8zM358 138h7v9h-7zM378 172h7v9h-7z"/></g>
<rect y="330" width="400" height="230" fill="url(#road)"/>
<g filter="url(#blur)"><circle cx="46" cy="250" r="17" fill="#ff9f1c" opacity=".55"/><circle cx="352" cy="232" r="21" fill="#4c86ff" opacity=".5"/><circle cx="318" cy="268" r="10" fill="#ff5a4a" opacity=".6"/><circle cx="92" cy="272" r="9" fill="#ffd9a0" opacity=".6"/><ellipse cx="200" cy="446" rx="170" ry="26" fill="#ff9f1c" opacity=".14"/><ellipse cx="352" cy="410" rx="26" ry="60" fill="#4c86ff" opacity=".16"/></g>
<g stroke="#8c98ad" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"><path d="M-10 520h70M110 520h80M240 520h80M370 520h60"/></g></svg>`;

function challenge([level, name, rule], index, t) {
  const kind = ["bronze", "silver", "gold"][index];
  const done = index < 2;
  return `<li class="ch ${kind}${done ? " done" : ""}" style="--n:${index}">${medal(done ? kind : "missing", ["compass", "gauge", "crown"][index])}<div><p class="ch-top"><span class="chip"><i></i>${esc(level)}</span></p><strong>${esc(name)}</strong><small>${esc(rule)}</small><p class="ch-bar"><span class="bar"><i></i></span><em>${done ? `${icon("check")}${esc(t.challenges.done)}` : esc(t.challenges.pending)}</em></p></div></li>`;
}

function podium(t) {
  const people = [["M", "Marta", 700, "silver", 2], [t.ranking.you[0], t.ranking.you, 800, "gold", 1], ["D", "Dani", 460, "bronze", 3]];
  return people.map(([initial, name, points, level, place]) => `<li class="${level}"><span class="avatar">${place === 1 ? icon("crown") : ""}${initial}</span><strong>${esc(name)}</strong><span class="pts"><b data-count="${points}">${points}</b> ${t.ranking.pts}</span><span class="step">${place}</span></li>`).join("");
}

const MAP = `<svg viewBox="0 0 480 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect class="m-land" width="480" height="420"/><path class="m-water" d="M330 0h150v150c-40 6-70-14-92-46S344 40 330 0Z"/><path class="m-park" d="M30 250h108l22 74-60 60H22z"/><g class="m-road"><path d="M-10 110c110-10 190 30 280 90s150 60 230 50"/><path d="M90-10c10 120-10 240 40 440"/><path d="M-10 226c120 10 220-10 300-70S400 40 420-10"/><path d="M250 430c10-90 40-150 120-190"/></g><g class="m-lane"><path d="M20 40l150 30M170 70l-30 90M200 160l-20 110M230 270l120 80M60 170l70 20M300 60l40 90M380 330l80-40M180 330l60-50M20 330l90 20"/></g></svg>`;
const ZONES = [["M", "Marta", "clasico", 27, 34], ["D", "Dani", "exotico", 66, 57], ["L", "Lucía", "especial", 40, 78]];

export function storeButtons(t, stores) {
  if (!stores) {
    return `<p class="soon"><i></i>${esc(t.soon)}</p>`;
  }
  const button = (href, [small, big]) => `<a class="store" href="${href}" rel="noopener"><small>${esc(small)}</small><strong>${esc(big)}</strong></a>`;
  return `<div class="stores" aria-label="${esc(t.stores.label)}">${button(stores.apple, t.stores.apple)}${button(stores.play, t.stores.play)}</div>`;
}

export function renderHome(t, lang, stores) {
  const cars = CARDS.map((card) => cardData(card, t, lang));
  const first = cars[0];
  const picked = RARITIES[4];
  const rarityData = Object.fromEntries(RARITIES.map((r) => [r.slug, { name: t.rarities.names[r.slug], points: r.points, example: t.rarities.example + t.rarities.examples[r.slug] }]));
  // The album starts with cars anyone may see on the street; the two rows with the supercars come last.
  const album = ["volkswagen-golf-gti-mk7", "mazda-mx-5-nd", "toyota-gr86-zn8", "mercedes-benz-280-sl-w113", "audi-rs6-avant-c8", "porsche-911-turbo-3-0-930", "mercedes-benz-g-63-brabus-w463a", "jaguar-e-type-roadster-s1", "ferrari-296-gtb", "lamborghini-huracan-evo-spyder", "mclaren-675lt", "porsche-911-gt3-rs-991-2"].map((slug) => byslug[slug]);
  const price = (plan, extra = "") => `<div class="plan ${extra}"><h3>${esc(plan.name)}</h3><p class="amount"><b>${esc(plan.price)}</b>${plan.per ? ` ${esc(plan.per)}` : ""}</p><ul>${plan.items.map((item) => `<li>${icon("check")}${esc(item)}</li>`).join("")}</ul></div>`;

  return `<section class="hero">
  <div class="hero-copy">${title(t.hero.title, "h1")}<p class="lead">${esc(t.hero.lead)}</p>${storeButtons(t, stores)}<p class="try">${esc(t.hero.try)}</p></div>
  <div class="scanner" id="scanner" data-state="card">
    <div class="finder" aria-hidden="true">${STREET}<span class="target"><span class="car-body" style="--m:url(${first.body})"></span><span class="car-line" style="--m:url(${first.outline})"></span><span class="car-line lit" style="--m:url(${first.outline})"></span></span><span class="corners"><i></i><i></i><i></i><i></i></span><span class="sweep"></span><span class="hud" id="hud" data-ready="${esc(t.hero.ready)}" data-scan="${esc(t.hero.scanning)}">${esc(t.hero.ready)}</span><span class="flash"></span></div>
    <div class="reveal r-${first.rarity}" id="reveal"><div class="sparks" id="sparks" aria-hidden="true"></div><p class="found">${esc(t.hero.found)}</p><p class="plate" id="plate"><b id="points">${first.points}</b><span><strong>${esc(t.hero.points)}</strong>${esc(t.hero.pointsBody)}</span></p><div class="card-stage"><span class="pulse" aria-hidden="true"></span>${bigCard(first, t)}</div></div>
    <button class="shutter" id="shutter" type="button"><span class="ring"><i></i></span><span id="shutter-text" data-shoot="${esc(t.hero.shoot)}" data-again="${esc(t.hero.again)}">${esc(t.hero.again)}</span></button>
    <p class="demo">${esc(t.hero.demo)}</p><p class="sr" id="live" aria-live="polite"></p>
  </div>
  <script type="application/json" id="cars">${JSON.stringify({ found: t.hero.found, flip: t.hero.flip, flipBack: t.hero.flipBack, cars }).replace(/</g, "\\u003c")}</script>
</section>

<section class="rarities" id="${lang === "es" ? "rarezas" : "rarities"}">
  <header class="head">${title(t.rarities.title)}<p>${esc(t.rarities.lead)}</p></header>
  <div class="fan" id="fan">${RARITIES.map((r, i) => `<button type="button" style="--i:${i}" data-rarity="${r.slug}" aria-pressed="${r === picked}" aria-label="${esc(t.rarities.names[r.slug])}">${r.locked ? lockedCard({ rarity: r.slug, ...r.locked }, t) : miniCard(byslug[r.card], t, lang)}</button>`).join("")}</div>
  <div class="rarity r-${picked.slug}" id="rarity" aria-live="polite"><h3 id="rarity-name">${esc(t.rarities.names[picked.slug])}</h3><p class="rarity-points"><b id="rarity-points">${picked.points}</b> ${esc(t.rarities.points)}</p><p id="rarity-example">${esc(rarityData[picked.slug].example)}</p></div>
  <script type="application/json" id="rarity-data">${JSON.stringify(rarityData)}</script>
</section>

<section class="album" id="${lang === "es" ? "albumes" : "albums"}">
  <div class="album-side"><header class="head left">${title(t.album.title)}<p>${esc(t.album.lead)}</p></header>
    <div class="progress"><p><span>${esc(t.album.sample)}</span><span><b id="album-count">12</b> ${esc(t.album.count)}</span></p><span class="bar"><i id="album-bar"></i></span>
      <ul>${["bronze", "silver", "gold"].map((level, i) => `<li data-at="${(i + 1) * 4}" class="on">${medal(level, "zap")}<span>${esc(t.album.medals[i])}</span></li>`).join("")}</ul></div></div>
  <ol class="slots" id="slots">${album.map((card, i) => `<li class="slot on" style="--n:${i}">${lockedCard({ rarity: card.rarity, brand: card.brand, year: card.from, outline: `${IMG}${card.slug}-o.webp` }, t)}<span class="found-card">${miniCard(card, t, lang)}</span><span class="sr">${esc(card.name)}</span></li>`).join("")}</ol>
</section>

<section class="play">
  <article class="row watch"><div class="row-copy">${title(t.challenges.title)}<p>${esc(t.challenges.lead)}</p></div><ul class="panel challenges">${t.challenges.items.map((item, i) => challenge(item, i, t)).join("")}</ul></article>
  <article class="row flip-row watch"><div class="row-copy">${title(t.ranking.title)}<p>${esc(t.ranking.lead)}</p></div><ul class="panel podium">${podium(t)}</ul></article>
  <article class="row watch"><div class="row-copy">${title(t.friends.title)}<p>${esc(t.friends.lead)}</p></div><div class="panel map" role="img" aria-label="${esc(t.friends.map)}">${MAP}${ZONES.map(([initial, name, rarity, x, y], i) => `<span class="zone r-${rarity}" style="--x:${x}%;--y:${y}%;--n:${i}"><i></i><b>${initial}</b><small>${name}</small></span>`).join("")}</div></article>
</section>

<section class="price" id="${lang === "es" ? "precio" : "price"}"><header class="head">${title(t.price.title)}</header><div class="plans">${price(t.price.free)}${price(t.price.scanner, "main")}</div><p class="fine">${esc(t.price.note)}</p></section>

<section class="faq" id="${lang === "es" ? "preguntas" : "questions"}"><header class="head left">${title(t.faq.title)}</header><div>${t.faq.items.map(([question, answer]) => `<details><summary>${esc(question)}${icon("chevron")}</summary><p>${esc(answer)}</p></details>`).join("")}</div></section>

<section class="end">${logoFan(t, lang)}${title(t.end)}${storeButtons(t, stores)}</section>
<script src="/assets/home.js" defer></script>`;
}
