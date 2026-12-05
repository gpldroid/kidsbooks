# Plan editorial — nueva colección española por edades

Fecha: 2026-12-05  
Rama de trabajo: `feat/spanish-age-diverse-books`

## Auditoría de catálogo y prevención de duplicados
Se revisaron las fichas Markdown existentes y el árbol de archivos. El catálogo ya cubre frutas, fantasía/unicornios, naturaleza/bosque, animales de ejemplo y océano en inglés. La nueva colección evita esos temas y reserva tres territorios diferenciados: transporte cotidiano (3–4), exploración espacial (6–8) y diseño sostenible (8–10). Los tres títulos, slugs y escenas son únicos dentro del lote.

## Matriz de producción
| Título | Edad | Categoría | Slug | Páginas | Diferenciación |
|---|---:|---|---|---:|---|
| Mis primeros vehículos | 3–4 | Transporte | mis-primeros-vehiculos | 27 | Siluetas grandes, una máquina por página, casi sin detalles interiores |
| Aventura entre planetas | 6–8 | Espacio | aventura-entre-planetas | 27 | Exploración espacial con detalles medianos y escenas contextualizadas |
| Pequeñas ideas para un planeta verde | 8–10 | Ciencia y sostenibilidad | pequenas-ideas-planeta-verde | 27 | Sistemas, infraestructura y soluciones ambientales con mayor densidad visual |

## Regla de paginación
Cada título usa la secuencia estándar: portada, bienvenida, 12 ilustraciones cada una seguida de un reverso blanco, contraportada. Total: 27 páginas A4 verticales por libro. La ficha se añade como borrador y no declara un PDF inexistente ni Tagged PDF no verificado.

## Estado por etapa
- Etapa 1: auditoría de catálogo y selección de tres títulos completadas.
- Etapa 2: briefs con mapa explícito de las 27 páginas por título preparados.
- Etapa 3: tres portadas SVG originales y 36 ilustraciones interiores SVG generadas; el generador utiliza contornos de 10, 6.2 y 4.8 unidades para diferenciar la complejidad visual de 3–4, 6–8 y 8–10 años. No se incorporan recursos de terceros.
- Etapa 4: tres PDF generados mediante LibreOffice/ODF, con 27 páginas A4 cada uno, 12 ilustraciones y reversos protectores. Se incorporaron las rutas PDF y el indicador de etiquetado en las fichas. El generador comprueba además que portada, bienvenida, reversos vacíos y contraportada estén en las páginas 1, 2, 4–26 y 27 según corresponda.
- Etapa 5: `npm run validate`, `npm test`, `npm run check` y `npm run build` completados correctamente en GitHub Actions. Los cinco libros de la colección superaron veraPDF PDF/UA-1. Se generaron y revisaron hojas de contacto de las 27 páginas de cada título; se confirmó la secuencia, las páginas protectoras vacías, la legibilidad general de las portadas y la diferenciación visual por edad. La inspección ampliada de cada dibujo, una prueba de impresión física y la prueba manual con lector de pantalla siguen siendo controles editoriales externos pendientes.

## Criterio de promoción
No cambiar `draft: true` ni añadir una ruta `pdf` hasta que exista un PDF válido de 27 páginas A4, reversos protectores vacíos, revisión de portada e interiores, validación técnica y comprobación de derechos. La etiqueta de accesibilidad solo se activa tras verificar la estructura real del Tagged PDF.

## Nota de consistencia técnica
El README describe ya un flujo Tagged PDF para los dos títulos bilingües recientes, mientras que una sección antigua de `docs/ESTANDAR-PRODUCCION-LIBROS.md` aún menciona el generador anterior basado en pdf-lib como no etiquetado. Esa documentación necesita reconciliación en una actualización posterior, sin alterar la validación ya existente.
