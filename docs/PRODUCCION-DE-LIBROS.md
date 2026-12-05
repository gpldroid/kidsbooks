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
