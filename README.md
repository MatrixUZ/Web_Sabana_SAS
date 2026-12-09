# Centro Veterinario La Sabana

Sitio web de [centroveterinariolasabana.com](https://centroveterinariolasabana.com) — Saravena, Arauca.

Sitio estático (HTML, CSS y JavaScript, sin dependencias) listo para desplegar en Vercel.

## Estructura

- `index.html` — contenido de la página (textos, dirección, horario, redes).
- `styles.css` — diseño y colores (variables al inicio del archivo).
- `script.js` — lista de servicios (`SERVICIOS`), festivos de Colombia y estado "Abierto/Cerrado".
- `assets/img/` — logo, emblema, íconos y la imagen para compartir en redes.

## Cambios frecuentes

- **Servicios:** edita la lista `SERVICIOS` en `script.js`.
- **Horario:** actualiza la tabla en `index.html` y el objeto `HORARIO` en `script.js`.
- **Festivos:** agrega las fechas de cada año nuevo en `FESTIVOS` (`script.js`).
- **Fotos:** guárdalas en `assets/img/` y referencia la ruta en `index.html`.

## Despliegue

Cada cambio que se sube a la rama `main` se publica automáticamente en Vercel.
