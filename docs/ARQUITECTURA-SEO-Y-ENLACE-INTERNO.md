# Taxonomía, rutas y SEO interno

## Estructura de rutas

- `/libros/`: catálogo de todos los libros publicados.
- `/libros/<slug>/`: ficha individual de cada libro.
- `/categorias/`: índice de categorías disponibles.
- `/categorias/<slug-de-categoria>/`: página temática con los libros de esa categoría.

Las rutas de categoría se generan automáticamente a partir de `category` y se normalizan mediante `src/utils/taxonomy.ts`. El índice, las tarjetas de inicio, las migas de pan y las fichas usan la misma función para evitar enlaces inconsistentes.

## Metadatos editoriales

Cada libro mantiene en su frontmatter:

- `category`: categoría principal única; determina su página temática.
- `keywords`: lista de frases específicas de búsqueda, no una lista de palabras repetidas.
- `description`: resumen visible y descripción SEO.
- `slug`: identificador estable de la ficha.
- `age`: rango usado por el filtro de edad.

Ejemplos de frases: `libro para colorear unicornios`, `dibujos de frutas para niños`, `libro de naturaleza para colorear`.

## Enlaces internos

1. Inicio enlaza a cada página de categoría.
2. El índice de categorías enlaza a todas las categorías con libros publicados.
3. Cada ficha enlaza a su categoría mediante migas de pan y etiqueta temática.
4. Las fichas muestran libros relacionados por categoría y coincidencia de palabras clave.
5. Las páginas de categoría enlazan al catálogo general y al índice de categorías.
6. El catálogo permite buscar por título, categoría, descripción y palabras clave.

## Reglas editoriales

- Usa una sola categoría principal por libro.
- Añade entre 4 y 8 frases precisas, naturales y diferentes por título.
- Evita repetir la misma frase con pequeñas variaciones.
- No crees categorías vacías: las páginas se generan a partir de libros publicados.
- Conserva slugs existentes una vez que una ficha esté publicada.
- Los enlaces internos deben usar rutas locales compatibles con la base `/kidsbooks/`.

## Nota SEO

El campo HTML `meta keywords` se conserva como metadato complementario, pero no es una señal principal de posicionamiento en Google. La prioridad es la coherencia temática entre títulos, descripciones, contenido visible, categorías, datos estructurados y enlaces internos.


## SEO técnico y editorial — revisión 2026

La implementación sigue las recomendaciones vigentes de Google Search Central; no existe una fórmula ni un marcado que garantice posiciones. La prioridad es contenido útil para personas, rastreo fiable, páginas accesibles y metadatos descriptivos.

### Requisitos aplicados y controles

- Cada ficha conserva una URL estable, descriptiva y con barra final; no se cambian slugs ya publicados.
- Cada página tiene título y descripción únicos, encabezado H1 descriptivo, canonical absoluto y etiquetas Open Graph/Twitter coherentes.
- Las fichas de libros incluyen datos estructurados `Book` con nombre, descripción, portada, idioma, páginas, audiencia por edad, fecha, URL y enlace al PDF; las migas de pan se representan con `BreadcrumbList`.
- Los datos estructurados describen contenido visible y no añaden valoraciones, autorías, ISBN ni ofertas que no estén acreditadas.
- Las portadas y las ilustraciones tienen nombres de archivo descriptivos, texto alternativo y contexto textual cercano.
- Las páginas enlazan a categorías, catálogo y libros relacionados con texto de enlace comprensible.
- Sitemap XML y robots.txt se publican bajo el prefijo correcto de GitHub Pages; las páginas públicas no llevan `noindex`.
- Las descargas PDF son enlaces directos y comprobables; la ficha describe edad, tema y número de páginas antes de la descarga.
- Se conserva el renderizado estático de Astro para facilitar descubrimiento, lectura y rastreo sin depender de JavaScript para el contenido principal.

### Checklist previo al release

1. Ejecutar generación de libros, validación de contenido y PDFs, pruebas, Astro/TypeScript y build.
2. Validar los JSON-LD con Rich Results Test / Schema Markup Validator; la presencia de `Book` o `BreadcrumbList` no garantiza rich results.
3. Revisar sitemap, robots.txt, canonical, enlaces internos, alt text y respuestas HTTP de las páginas y PDFs.
4. Comprobar Core Web Vitals en datos de campo cuando haya suficientes visitas; no sustituir los datos de campo por puntuaciones aisladas de Lighthouse.
5. En Search Console, inspeccionar URLs representativas, إرسال sitemap، ومراقبة الفهرسة وتقارير الأداء بعد النشر.

La indexación y el orden de los resultados dependen de Google; no pueden garantizarse mediante cambios de código.
