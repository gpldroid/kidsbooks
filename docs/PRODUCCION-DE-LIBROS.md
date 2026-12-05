# Flujo estándar de producción de libros

Las reglas editoriales, técnicas, de impresión, paginación, nombres de archivo y control de calidad están definidas en el [Estándar editorial y técnico para libros para colorear](./ESTANDAR-PRODUCCION-LIBROS.md).

## Proceso operativo

1. Duplica templates/book-production-brief.md y completa el mapa de todas las páginas.
2. Define tema, edad, idioma, número de ilustraciones y secuencia antes de generar imágenes.
3. Genera una ilustración individual por página y revisa cada una.
4. Diseña portada, bienvenida, interiores y contraportada siguiendo el estándar.
5. Exporta el PDF para impresión y una portada independiente.
6. Revisa el PDF exportado página por página; confirma número de páginas, dimensiones, orientación y páginas blancas.
7. Guarda los archivos usando el mismo slug en las rutas indicadas por el estándar.
8. Crea la ficha desde templates/book-template.md y mantén draft: true.
9. Ejecuta todas las comprobaciones:

~~~bash
npm install
npm test
npm run validate
npm run check
npm run build
npm run preview
~~~

10. Cambia a draft: false solo después de aprobar el PDF y todos los checks.
11. Publica mediante GitHub Actions y verifica la ficha y el enlace de descarga.

## Regla de publicación

Un libro no está terminado por haber generado sus imágenes o exportado un PDF. Está listo solo cuando el PDF final se ha inspeccionado, sus metadatos coinciden, las validaciones pasan y el archivo publicado se puede descargar.


## Nueva entrega — música, ingeniería y geografía

Se incorporan tres libros españoles adicionales sin repetir los temas de transporte, espacio y sostenibilidad de la entrega anterior:

| Título | Edad | Tema | Slug | Páginas |
|---|---:|---|---|---:|
| Ritmos y sonidos | 4–6 | Música | ritmos-y-sonidos | 27 |
| Puentes y grandes construcciones | 6–8 | Ingeniería | puentes-y-grandes-construcciones | 27 |
| Atlas de la Tierra y los mapas | 8–10 | Geografía | atlas-de-tierra-y-mapas | 27 |

Cada libro contiene 12 escenas vectoriales SVG originales, portada, bienvenida, 12 reversos protectores y contraportada. `scripts/generate-discovery-books.mjs` produce las fichas, briefs, ilustraciones, portadas y manifiesto PDF; el generador está integrado en `npm run generate:books`. La publicación requiere que CI valide cada nuevo PDF con veraPDF PDF/UA-1 y que GitHub Pages compruebe las seis nuevas rutas de ficha y descarga.


## Nueva entrega — personajes originales para distintas edades

| Título | Edad | Tema | Slug | Páginas |
|---|---:|---|---|---:|
| La pandilla del bosque: amigos para colorear | 3–5 | Animales originales | pandilla-del-bosque-para-colorear | 27 |
| Superhéroes del barrio: colorea y ayuda | 6–8 | Héroes cotidianos originales | superheroes-de-barrio-para-colorear | 27 |
| Reinos mágicos: dragones, hadas y aventuras | 9–12 | Fantasía original | reinos-magicos-personajes-para-colorear | 27 |
| Personajes fantásticos: colección de arte para colorear | 12+ y adultos | Fantasía ornamental | personajes-fantasticos-detalle-para-colorear | 27 |

Cada título incluye doce personajes o escenas vectoriales originales, portada, bienvenida, doce páginas protectoras en blanco y contraportada. Los trazos y la densidad de detalle se gradúan desde formas grandes para preescolar hasta patrones ornamentales para adolescentes y adultos. No se reproducen personajes, logotipos ni elementos protegidos de franquicias existentes.


## Control de títulos largos en PDF

La validación del texto extraído debe normalizar espacios y saltos de línea antes de comparar títulos, encabezados de bienvenida y contraportadas. Los motores de PDF pueden ajustar títulos largos en varias líneas; ese ajuste tipográfico no equivale a contenido ausente. La corrección no elimina las comprobaciones de página: la portada sigue verificándose en la página 1, la bienvenida en la 2 y la contraportada en la 27.
