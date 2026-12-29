// Builds the Carlector website (legal pages, support and a home page) into docs/, which GitHub
// Pages serves at carlector.app. No dependencies: the texts are plain Markdown in
// src/content/<lang>/ and use only headings, paragraphs, lists, tables, bold and links.
// Run with: node src/build.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import en from "./content/en/home.mjs";
import es from "./content/es/home.mjs";
import { logoFan, renderHome, storeButtons } from "./home.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "docs");
const DOMAIN = "carlector.app";
const HOME = { es, en };

/** Launch day: set to true and build, and "coming soon" becomes the two store buttons. */
const LAUNCHED = true;
const STORES = LAUNCHED
  ? { play: "https://play.google.com/store/apps/details?id=com.mercorentsolutions.carcollector", apple: "https://apps.apple.com/app/id6794876379" }
  : null;

/** The date shown as each document's version. Change it whenever a text changes. */
const VERSION = { es: "28 de diciembre de 2026", en: "28 December 2026" };

const LANGS = {
  es: {
    prefix: "",
    other: "en",
    switchLabel: "English",
    nav: { privacy: "Privacidad", terms: "Términos", "community-guidelines": "Normas", "delete-account": "Borrar cuenta", support: "Soporte" },
    version: "Versión",
    translationNote: "",
    homeTitle: "Carlector · Caza coches especiales",
    homeDescription: "Caza coches especiales por la calle y colecciona la carta de cada modelo.",
    inviteTitle: "Te han invitado a Carlector",
    rights: "Mercorent Solutions SL",
  },
  en: {
    prefix: "/en",
    other: "es",
    switchLabel: "Español",
    nav: { privacy: "Privacy", terms: "Terms", "community-guidelines": "Guidelines", "delete-account": "Delete account", support: "Support" },
    version: "Version",
    translationNote: "This is a translation of the Spanish text. If they differ, the Spanish version prevails.",
    homeTitle: "Carlector · Spot special cars",
    homeDescription: "Spot special cars on the street and collect a card for every model.",
    inviteTitle: "You're invited to Carlector",
    rights: "Mercorent Solutions SL",
  },
};

/** Each page: its Markdown source and where it is published (the app already links to these paths). */
const PAGES = [
  { id: "privacy", path: "/legal/privacy/" },
  { id: "terms", path: "/legal/terms/" },
  { id: "community-guidelines", path: "/legal/community-guidelines/" },
  { id: "delete-account", path: "/legal/delete-account/" },
  { id: "support", path: "/support/" },
];

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inline(text) {
  let html = escapeHtml(text);
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, href) => {
    const external = /^https?:\/\//.test(href);
    return `<a href="${href}"${external ? ' rel="noopener"' : ""}>${label}</a>`;
  });
  return html;
}

/** A small Markdown renderer for the syntax these texts use. */
function markdown(source) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }
    const heading = /^(#{1,3}) (.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      i += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));
        i += 1;
      }
      const [head, , ...body] = rows;
      html.push(
        `<div class="table"><table><thead><tr>${head.map((cell) => `<th>${inline(cell)}</th>`).join("")}</tr></thead><tbody>` +
          body.map((row) => `<tr>${row.map((cell, index) => `<td data-label="${escapeHtml(head[index] ?? "")}">${inline(cell)}</td>`).join("")}</tr>`).join("") +
          "</tbody></table></div>",
      );
      continue;
    }
    const listKind = /^- /.test(line) ? "ul" : /^\d+\. /.test(line) ? "ol" : null;
    if (listKind) {
      const items = [];
      const pattern = listKind === "ul" ? /^- (.*)$/ : /^\d+\. (.*)$/;
      while (i < lines.length && pattern.test(lines[i])) {
        items.push(`<li>${inline(pattern.exec(lines[i])[1])}</li>`);
        i += 1;
      }
      html.push(`<${listKind}>${items.join("")}</${listKind}>`);
      continue;
    }
    const paragraph = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3} |\||- |\d+\. )/.test(lines[i])) {
      paragraph.push(lines[i].trim());
      i += 1;
    }
    html.push(`<p>${inline(paragraph.join(" "))}</p>`);
  }
  return html.join("\n");
}

/** The home page's shortcuts to its own sections. */
function sections(lang) {
  const { nav } = HOME[lang];
  const ids = lang === "es" ? ["rarezas", "albumes", "precio", "preguntas"] : ["rarities", "albums", "price", "questions"];
  return `<nav class="nav">${[nav.rarities, nav.album, nav.price, nav.faq].map((label, index) => `<a href="#${ids[index]}">${label}</a>`).join("")}</nav>`;
}

function layout({ lang, path, title, description, body, bodyClass = "" }) {
  const isHome = bodyClass === "home";
  const t = LANGS[lang];
  const other = LANGS[t.other];
  const otherPath = `${other.prefix}${path}`;
  const nav = PAGES.map((page) => `<a href="${t.prefix}${page.path}"${page.path === path ? ' aria-current="page"' : ""}>${t.nav[page.id]}</a>`).join("");
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="https://${DOMAIN}${t.prefix}${path}">
<link rel="alternate" hreflang="es" href="https://${DOMAIN}${path}">
<link rel="alternate" hreflang="en" href="https://${DOMAIN}/en${path}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Carlector">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="https://${DOMAIN}${t.prefix}${path}">
<meta property="og:image" content="https://${DOMAIN}/assets/img/og-${lang}.jpg">
<meta property="og:image:width" content="1024">
<meta property="og:image:height" content="500">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#070a10">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#c8d1dc">
<link rel="preload" href="/assets/fonts/Orbitron_700Bold.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
${isHome ? `<link rel="stylesheet" href="/assets/home.css">
<script>document.documentElement.classList.add("js")</script>
` : ""}</head>
<body${bodyClass ? ` class="${bodyClass}"` : ""}>
${isHome ? '<div class="lights" aria-hidden="true"><i></i><i></i><i></i></div>\n' : ""}<header class="top">
  <a class="brand" href="${t.prefix}/" aria-label="Carlector"><img src="/assets/img/carlector-mark.svg" alt="" width="34" height="34"><span>CAR<b>LECTOR</b></span></a>
  ${isHome && path === "/" ? sections(lang) : ""}<a class="lang" href="${otherPath}" hreflang="${t.other}" lang="${t.other}">${t.switchLabel}</a>
</header>
<main>
${body}
</main>
<footer class="bottom">
  <nav>${nav}</nav>
  <p>© 2026 ${t.rights} · <a href="mailto:soporte@carlector.app">soporte@carlector.app</a></p>
</footer>
</body>
</html>
`;
}

function write(relativePath, html) {
  const file = join(out, relativePath, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, "src", "assets"), join(out, "assets"), { recursive: true });
// The icons live at the root too: browsers and link previews ask for /favicon.ico on their own.
cpSync(join(root, "src", "root"), out, { recursive: true });
writeFileSync(join(out, "CNAME"), `${DOMAIN}\n`);
writeFileSync(join(out, ".nojekyll"), "");

for (const lang of Object.keys(LANGS)) {
  const t = LANGS[lang];
  for (const page of PAGES) {
    const source = readFileSync(join(root, "src", "content", lang, `${page.id}.md`), "utf8").replaceAll("{{VERSION}}", VERSION[lang]);
    const title = /^# (.*)$/m.exec(source)?.[1] ?? "Carlector";
    const note = t.translationNote && page.id !== "support" ? `<p class="note">${t.translationNote}</p>` : "";
    write(`${t.prefix}${page.path}`, layout({ lang, path: page.path, title, description: t.homeDescription, body: `<article class="doc">${note}${markdown(source)}</article>` }));
  }
  write(`${t.prefix}/`, layout({ lang, path: "/", title: t.homeTitle, description: t.homeDescription, body: renderHome(HOME[lang], lang, STORES), bodyClass: "home" }));
  // Friend invitations shared from the app: /add/?u=<username> (assets/add.js fills in the name).
  const invite = readFileSync(join(root, "src", "content", lang, "add.html"), "utf8")
    .replace("{{FAN}}", logoFan(HOME[lang], lang))
    .replace("{{STORES}}", storeButtons(HOME[lang], STORES));
  write(`${t.prefix}/add/`, layout({ lang, path: "/add/", title: t.inviteTitle, description: t.homeDescription, body: invite, bodyClass: "home" }));
}

writeFileSync(
  join(out, "404.html"),
  layout({ lang: "es", path: "/", title: "Carlector", description: LANGS.es.homeDescription, body: '<article class="doc"><h1>Página no encontrada</h1><p>Esta página no existe. <a href="/">Ir al inicio</a> · <a href="/en/">Home</a></p></article>' }),
);
console.log("Built", PAGES.length * 2 + 5, "pages into docs/");
