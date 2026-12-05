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
- Etapa 3: tres portadas SVG originales añadidas como primeras maquetas; ilustraciones interiores aún no producidas. Adobe connector no está disponible en esta sesión; Canva está conectado pero no se ha usado para exportar recursos al repositorio. Los SVG son editables y no incorporan recursos de terceros.
- Etapa 4: fichas Markdown creadas como borradores. PDF no generado aún; no se ha establecido `accessibilityTagged: true`.
- Etapa 5: pendiente de producir interiores, exportar PDF, revisar visualmente las 27 páginas de cada título y ejecutar la suite completa.

## Criterio de promoción
No cambiar `draft: true` ni añadir una ruta `pdf` hasta que exista un PDF válido de 27 páginas A4, reversos protectores vacíos, revisión de portada e interiores, validación técnica y comprobación de derechos. La etiqueta de accesibilidad solo se activa tras verificar la estructura real del Tagged PDF.

## Nota de consistencia técnica
El README describe ya un flujo Tagged PDF para los dos títulos bilingües recientes, mientras que una sección antigua de `docs/ESTANDAR-PRODUCCION-LIBROS.md` aún menciona el generador anterior basado en pdf-lib como no etiquetado. Esa documentación necesita reconciliación en una actualización posterior, sin alterar la validación ya existente.
