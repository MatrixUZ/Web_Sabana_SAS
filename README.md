# Centro Veterinario La Sabana

Sitio web de [centroveterinariolasabana.com](https://centroveterinariolasabana.com) — Saravena, Arauca.

Sitio estático (HTML, CSS y JavaScript, sin dependencias) listo para desplegar en Vercel.

## Estructura

- `index.html` — contenido de la página (textos, dirección, horario, redes).
- `styles.css` — diseño y colores (variables al inicio del archivo).
- `script.js` — festivos de Colombia, estado "Abierto/Cerrado", menú móvil y botón flotante de WhatsApp.
- `assets/img/` — logo, emblema, íconos y la imagen para compartir en redes.

## Cambios frecuentes

- **Servicios:** edita los bloques `<details class="acc__item">` de la sección Servicios en `index.html` (y la lista de `llms.txt`).
- **Horario:** actualiza la tabla en `index.html` y el objeto `HORARIO` en `script.js`.
- **Festivos:** agrega las fechas de cada año nuevo en `FESTIVOS` (`script.js`).
- **Fotos:** guárdalas en `assets/img/` y referencia la ruta en `index.html`.

## Buscadores

- `robots.txt` — permite revisar toda la web e indica dónde está el mapa del sitio.
- `sitemap.xml` — lista de páginas para Google. Actualiza `<lastmod>` cuando cambies contenido importante.
- `llms.txt` — resumen del centro para asistentes de IA.

## Despliegue

Cada cambio que se sube a la rama `main` se publica automáticamente en Vercel.
