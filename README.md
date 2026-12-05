# KidsBooks

Biblioteca estática y gratuita de libros infantiles para colorear, descargar e imprimir en español. Construida con **Astro 5, TypeScript, Tailwind CSS 4 y Astro Content Collections**.

**Sitios publicados**
- GitHub Pages: https://gpldroid.github.io/kidsbooks/
- Vercel: https://kidsbooks-nativeapp.vercel.app/

## Estado de la publicación

El proyecto está configurado para publicar desde el mismo repositorio en GitHub Pages y Vercel, con rutas base independientes.

- **GitHub Pages:** despliegue del 5 de diciembre de 2026 completado correctamente bajo `/kidsbooks/` (workflow run 193).
- **PDF bilingües:** ambos archivos publicados son Tagged PDF, tienen 27 páginas A4 y superaron la validación automatizada veraPDF PDF/UA-1.
- **Validaciones:** generación y validación de libros, veraPDF, pruebas Node.js, Astro/TypeScript, build, carga del artefacto y verificación HTTP posterior al despliegue completados correctamente.
- **Vercel:** la URL está configurada como destino adicional; su estado no forma parte de la verificación de este despliegue de GitHub Pages.

Consulta [el historial de GitHub Actions](https://github.com/gpldroid/kidsbooks/actions) y el [proyecto de Vercel](https://vercel.com/nativeapp/kidsbooks) para revisar ejecuciones posteriores.

## Funcionalidades

- Inicio con presentación de personajes, categorías y filtros por edad.
- Catálogo público, páginas estáticas de categorías y fichas individuales de cada libro publicado.
- Taxonomía centralizada, breadcrumbs y enlaces entre categorías, libros y títulos relacionados.
- Palabras clave y frases de búsqueda en metadatos, búsqueda del catálogo y datos estructurados.
- Contenido administrado mediante Markdown y validado con Zod.
- Portadas SVG originales y archivos PDF vectoriales servidos desde public/.
- Fichas multilingües en español e inglés mediante el campo language (es / en).
- Generación reproducible de PDFs nuevos mediante npm run generate:books; la validación regenera los archivos antes de comprobar su paginación y tamaño A4.
- Navegación compartida: menú de escritorio y barra inferior móvil.
- Tarjetas de libros con efectos CSS 2D/3D, sombras y estados accesibles.
- Diseño responsive, iconos SVG, foco visible y soporte para `prefers-reduced-motion`.
- Enlaces para compartir y controles de desplazamiento.
- Sitemap XML y robots.txt.
- Generación de PDF etiquetados mediante LibreOffice/ODF, con idioma documental y textos alternativos de las 13 figuras (portada y 12 escenas).
- Validación automatizada de estructura Tagged PDF, metadatos, rutas seguras, recursos, número de páginas y dimensiones A4; veraPDF ejecuta el perfil PDF/UA-1 en CI.
- Pruebas automatizadas con el test runner integrado de Node.js.
- GitHub Actions valida, comprueba, construye y despliega el sitio.

El proyecto no incluye backend, base de datos, autenticación, panel de administración, pagos ni analítica.

## Requisitos

- Node.js 22 o superior.
- npm 10 o superior.
- Git.

## Instalación local

```bash
git clone https://github.com/gpldroid/kidsbooks.git
cd kidsbooks
npm install
npm run dev
```

En desarrollo local, Astro utiliza normalmente `http://localhost:4321/`. El prefijo `/kidsbooks/` se aplica únicamente al build de GitHub Pages.

## Comandos

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia Astro en modo desarrollo |
| `npm run start` | Alias de npm run dev |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve localmente el último build |
| `npm run check` | Comprueba Astro y TypeScript |
| `npm run validate` | Genera y valida metadatos, rutas, archivos y PDF |
| `npm test` | Ejecuta las pruebas automatizadas |

Antes de integrar cambios, ejecuta:

```bash
npm test
npm run validate
npm run check
npm run build
npm run preview
```

## Arquitectura

```text
src/
  components/
  content/books/
  layouts/
  pages/
  styles/
  content.config.ts
public/
  books/
  images/
  favicon.svg
  robots.txt
  .nojekyll
scripts/
  book-validation.mjs
  book-validation.test.mjs
  generate-bilingual-books.mjs
  generate-age-books.mjs
  build-accessible-pdfs.py
  validate-books.mjs
docs/
templates/
```

Todas las páginas utilizan `Header.astro` y `SiteFooter.astro`. `BookCard.astro` se reutiliza en el inicio y el catálogo para evitar componentes duplicados.

## Añadir un libro

1. Duplica `templates/book-production-brief.md` y define tema, edad, dibujos y mapa de todas las páginas.
2. Sigue el [estándar editorial y técnico](docs/ESTANDAR-PRODUCCION-LIBROS.md) y el [flujo de producción](docs/PRODUCCION-DE-LIBROS.md).
3. Guarda la portada en `public/images/covers/`.
4. Guarda el PDF final en `public/books/`.
5. Crea `src/content/books/<slug>.md` usando `templates/book-template.md`.
6. Mantén `draft: true` hasta que portada y PDF estén listos y revisados.
7. Cambia a `draft: false` y ejecuta todas las comprobaciones.

El esquema de contenido está definido en `src/content.config.ts`:

| Campo | Regla |
|---|---|
| `title` | Texto, 3–90 caracteres |
| `slug` | Minúsculas, números y guiones |
| `description` | Texto, 20–220 caracteres |
| `age` | Rango en texto, por ejemplo `3-6` |
| `pages` | Entero positivo, máximo 200 |
| `category` | Texto, 2–40 caracteres; genera la ruta de categoría |
| `keywords` | Lista opcional de frases de búsqueda específicas, sin duplicados |
| `characters` | Lista opcional: fruits, animals, princesses, heroes, Naturaleza |
| `cover` | Ruta local que empieza por `/` |
| `pdf` | Ruta local opcional en borradores; obligatoria en libros publicados |
| `featured` | Booleano |
| `draft` | Booleano |
| `publishedAt` | Fecha |

No agregues campos al Markdown sin actualizar primero el esquema y el validador correspondiente.

## Colección disponible y libros por edades

- **Pequeños Guardianes del Bosque** — español, edades 4–8, 12 escenas originales, 27 páginas A4.
- **Little Ocean Explorers** — inglés, ages 4–8, 12 original scenes, 27 A4 pages.
- **Mis primeros vehículos** — español, edades 3–4, transporte, 12 escenas, 27 páginas A4.
- **Aventura entre planetas** — español, edades 6–8, espacio, 12 escenas, 27 páginas A4.
- **Pequeñas ideas para un planeta verde** — español, edades 8–10, ciencia y sostenibilidad, 12 escenas, 27 páginas A4.
- **Ritmos y sonidos** — español, edades 4–6, música, 12 escenas, 27 páginas A4.
- **Puentes y grandes construcciones** — español, edades 6–8, ingeniería, 12 escenas, 27 páginas A4.
- **Atlas de la Tierra y los mapas** — español, edades 8–10, geografía, 12 escenas, 27 páginas A4.
- **Mi cuerpo y mis cinco sentidos** — español, edades 3–4, cuerpo humano y sentidos, 12 escenas, 27 páginas A4.
- **Aventura en el océano** — español, edades 4–6, animales y hábitats marinos, 12 escenas, 27 páginas A4.
- **Números, formas y patrones** — español, edades 6–8, matemáticas visuales, 12 escenas, 27 páginas A4.
- **Pequeños inventores: robots y tecnología** — español, edades 8–10, robótica y pensamiento computacional, 12 escenas, 27 páginas A4.

Los doce títulos de las series publicadas y las nuevas entregas incluyen ilustraciones vectoriales SVG originales, generadas de forma reproducible por los scripts del proyecto. Su producción diferencia el grosor de línea y la densidad de detalles por edad. Los briefs editoriales están en docs/briefs/. Los PDFs se generan de forma reproducible mediante `npm run generate:books`, que ejecuta los generadores bilingüe y por edades.

## Accesibilidad de los PDF

Los libros de la colección actual se generan como Tagged PDF mediante LibreOffice a partir de documentos ODF estructurados. Incluyen título e idioma documental (`es-ES` o `en-US`) y textos alternativos en los elementos `Figure` para la portada y las doce ilustraciones.

**Validación automatizada completada:** los cinco PDF superaron veraPDF con el perfil PDF/UA-1 en GitHub Actions. Los cinco archivos informan `Tagged: yes`, contienen 27 páginas A4 en los títulos de la serie por edades y mantienen metadatos de título e idioma. La validación de la biblioteca también contrastó el número real de páginas con cada ficha.

**Límite de la verificación:** la validación automática no sustituye una revisión humana del orden de lectura ni una prueba real con lector de pantalla. No se declara completada esa prueba manual hasta ejecutarla.

El workflow de GitHub Pages comprueba después del despliegue que la página principal, las dos fichas bilingües y los PDF respondan correctamente mediante HTTP.

## Libro publicado de referencia

**Frutas Divertidas y Felices** contiene 53 páginas A4 verticales. Su PDF y portada están integrados en `public/books/` y `public/images/covers/`. La ficha está en `src/content/books/frutas-divertidas-y-felices.md`. Consulta [docs/LIBRO-FRUTAS-DIVERTIDAS.md](docs/LIBRO-FRUTAS-DIVERTIDAS.md) para los detalles editoriales.

## Despliegue en varias plataformas

El mismo repositorio admite GitHub Pages y Vercel sin cambiar manualmente las rutas:

- **GitHub Pages:** el workflow configura `GITHUB_PAGES=true`, `ASTRO_SITE=https://gpldroid.github.io` y `ASTRO_BASE_PATH=/kidsbooks`.
- **Vercel:** usa la raíz del dominio (`/`) y detecta automáticamente `VERCEL_PROJECT_PRODUCTION_URL` o `VERCEL_URL`.
- **Netlify:** detecta la URL pública mediante `URL` y publica desde la raíz.
- **Cloudflare Pages / Render:** detecta las URL de plataforma disponibles y publica desde la raíz.

Variables opcionales para ajustes manuales:

| Variable | Uso |
|---|---|
| `ASTRO_SITE` | URL canónica absoluta del sitio |
| `ASTRO_BASE_PATH` | Prefijo de rutas, por ejemplo `/kidsbooks` o `/` |
| `GITHUB_PAGES=true` | Activa el prefijo de GitHub Pages cuando no se define `ASTRO_BASE_PATH` |

No configures `/kidsbooks` como base global en Vercel: allí el sitio se sirve desde la raíz.

### إعدادات Vercel

- Framework preset: Astro.
- Root directory: repository root.
- Build command: `npm run build`.
- Install command: `npm install --no-audit --no-fund`.
- Output directory: `dist`.
- Node.js: 22.x.
- Production URL: https://kidsbooks-nativeapp.vercel.app/

No añadas `GITHUB_PAGES=true` a las variables de Vercel; esta variable es exclusiva de GitHub Pages.

## GitHub Pages

La configuración del proyecto corresponde a:

- site: https://gpldroid.github.io
- base: `/kidsbooks`

En GitHub, configura **Settings → Pages → Build and deployment → GitHub Actions**. Cada push a `main` ejecuta `.github/workflows/deploy.yml`. Revisa Actions y confirma que Build y Deploy terminen correctamente.

Guía detallada: [docs/DEPLOY-GITHUB-PAGES.md](docs/DEPLOY-GITHUB-PAGES.md).

## Lista de comprobación antes de publicar

- [ ] El libro tiene portada y PDF finales.
- [ ] Los metadatos coinciden con el contenido real del PDF.
- [ ] `npm run validate`, `npm test`, `npm run check` y `npm run build` terminan correctamente.
- [ ] Se revisan la portada, la ficha, la categoría y la descarga PDF en GitHub Pages.
- [ ] Se revisan las mismas páginas y enlaces en Vercel.
- [ ] Se comprueban navegación móvil, enlaces internos y ausencia de errores 404.
- [ ] Se confirma que los dos despliegues terminaron correctamente en sus respectivos paneles.

## Documentación

- [Arquitectura SEO, taxonomía y enlazado interno](docs/ARQUITECTURA-SEO-Y-ENLAZADO-INTERNO.md)
- [Estándar editorial y técnico de libros](docs/ESTANDAR-PRODUCCION-LIBROS.md)
- [Flujo de producción de libros](docs/PRODUCCION-DE-LIBROS.md)
- [Brief de producción](templates/book-production-brief.md)
- [Plantilla de metadatos](templates/book-template.md)
- [Diseño e interfaz](docs/DISENO-Y-UI.md)
- [Libro Frutas Divertidas y Felices](docs/LIBRO-FRUTAS-DIVERTIDAS.md)
- [Prompts de ChatGPT](docs/PROMPTS-CHATGPT.md)
- [Guía de Canva](docs/GUIA-CANVA.md)
- [Publicación en GitHub Pages](docs/DEPLOY-GITHUB-PAGES.md)
- [Licencias y derechos](docs/LICENCIAS-Y-DERECHOS.md)
- [Contribuir](CONTRIBUTING.md)

## Licencias y uso responsable

Publica únicamente ilustraciones originales o recursos cuyos derechos permitan su uso y distribución. Conserva el registro de licencias y revisa las condiciones de las herramientas utilizadas.


## SEO y descubrimiento orgánico

La revisión SEO de diciembre de 2026 aplica Search Essentials y SEO Starter Guide de Google: contenido original y útil, títulos y descripciones únicos, URLs descriptivas estables, canonical, enlaces rastreables, texto alternativo contextual, sitemap y robots.txt correctos, renderizado HTML estático y datos estructurados `Book` y `BreadcrumbList` coherentes con el contenido visible. Consulta [la arquitectura SEO](docs/ARQUITECTURA-SEO-Y-ENLAZADO-INTERNO.md). No se prometen posiciones ni indexación automática; deben monitorizarse en Search Console.


## Entrega de libros de personajes — diciembre de 2026

Se integró PR [#15](https://github.com/gpldroid/kidsbooks/pull/15) en `main` (merge commit `97eae883e931e063c46b83b6c56068c3978083d9`). La entrega incorpora cuatro libros originales para 3–5, 6–8, 9–12 años y adolescentes/adultos, con 12 escenas por libro.

**Estado de publicación:** el merge está confirmado, pero el despliegue de esta entrega todavía no está aprobado. Los workflows posteriores al merge #201 (GitHub Pages) y #110 (validación) fallaron durante `npm run validate`: la extracción de texto de PDF separó el título largo de la portada en varias líneas y el validador lo interpretó como ausente. Se corrigió la comparación para normalizar espacios y saltos de línea; es necesario que los nuevos workflows pasen, que veraPDF PDF/UA-1 termine y que las 8 URLs públicas (4 fichas y 4 PDF) respondan correctamente antes de marcar los libros como publicados.

Consulta [GitHub Actions](https://github.com/gpldroid/kidsbooks/actions) para el resultado vigente. No se debe interpretar la generación parcial de tres PDF como publicación completa.
