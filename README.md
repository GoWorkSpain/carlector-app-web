# Web de Carlector

Páginas públicas de Carlector en https://carlector.app: portada, política de privacidad, términos de uso, normas de la comunidad, borrar la cuenta y soporte, en español y en inglés. La app enlaza a `/legal/privacy`, `/legal/terms` y `/legal/community-guidelines`, y Google Play pide `/legal/delete-account`.

## Cómo cambiar un texto

1. Los textos de la portada están en `src/content/es/home.mjs` y `src/content/en/home.mjs`. Los de las demás páginas, en el Markdown o HTML de `src/content/es/` y `src/content/en/`.
2. Si cambia el contenido de un documento legal, cambia la fecha de `VERSION` en `src/build.mjs` y sube `LEGAL_CURRENT_VERSION` en la API, para que todos acepten la versión nueva.
3. Genera la web con `node src/build.mjs`. No necesita instalar nada.
4. Haz commit y push. GitHub Pages publica la carpeta `docs/` de la rama `main`.

## El día del lanzamiento

Pon `LAUNCHED = true` en `src/build.mjs` y genera la web. El aviso «Muy pronto en Google Play y App Store» se cambia por los dos botones de las tiendas en la portada y en la página de invitación. Antes de publicar, comprueba que los dos enlaces abren la ficha.

## La portada

- `src/home.mjs` monta el HTML, `src/assets/home.css` y `src/assets/home.js` le dan estilo y movimiento, y `src/content/cards.mjs` tiene las 12 cartas de muestra y las siete rarezas con sus puntos. Son cartas reales del catálogo: si cambian allí la rareza, los datos o los puntos, cámbialos también aquí.
- Cada coche tiene cuatro imágenes en `src/assets/img/cars/`: `<coche>.webp` (720 px), `-s.webp` (400 px), `-o.webp` (silueta en línea) y `-f.webp` (silueta rellena). Salen del arte y la silueta de la app.
- Los colores son los de la app (`apps/mobile/src/theme/tokens.ts`), en claro y en oscuro según el sistema del visitante.
- Sin JavaScript, o con las animaciones reducidas en el sistema, la página enseña todo ya colocado.
- La frase «Más de 1.400 modelos» y el precio están en los textos de la portada: revísalos cuando cambien.

## Notas

- `docs/CNAME` fija el dominio `carlector.app`. El DNS está en Cloudflare y apunta a GitHub Pages sin proxy. La dirección antigua, `carlector.goworkspain.com`, tiene que seguir redirigiendo: la app 1.0.6 y las invitaciones ya enviadas la usan.
- Las fuentes Orbitron y Barlow van incluidas con su licencia (SIL Open Font License) en `src/assets/fonts/`. La web no carga nada de terceros: ni fuentes de Google, ni analítica, ni cookies.
- Los textos legales vienen del documento «Borradores legales de Carlector». Si se cambian aquí, hay que cambiarlos también allí.
