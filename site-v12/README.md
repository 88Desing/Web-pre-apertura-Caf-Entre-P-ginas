# Café Entre Páginas — base visual V12

Borrador estático para revisar estructura y estilo antes de publicarlo. Está construido con HTML, CSS y JavaScript sin frameworks, base de datos ni proceso de compilación. Site.es podrá servirlo como archivos estáticos.

## Archivos

- `index.html`: contenido y estructura.
- `styles.css`: diseño adaptable a móvil y escritorio.
- `main.js`: menú móvil y año automático del pie.
- Las zonas de fotografía son marcadores CSS; no necesitan imágenes para mostrar la maqueta.

## Revisión antes de producción

La imagen de referencia orienta el diseño, pero confirma con CEP qué servicios estarán disponibles antes de publicar: talleres, eventos privados, merchandising y pedidos en Square. Verifica también carta, horarios, dirección, teléfono, redes, textos, enlaces y datos SEO. Los enlaces a Square, Instagram y los datos de contacto reutilizan los que ya figuran en la versión publicada V11.2; confírmalos antes de producción.

## Subida más adelante a Site.es

No se debe subir esta carpeta encima de la web actual mientras siga en revisión. Cuando se apruebe, prepara una copia de seguridad de `public_html`, y sube **el contenido de esta carpeta** (index.html, styles.css, main.js y las imágenes definitivas) al espacio de prueba o al destino acordado. La portada debe quedar directamente en el nivel raíz del sitio, como `public_html/index.html`. La carpeta `site-v12` en GitHub no forma parte del sitio publicado; solo agrupa el borrador para revisión.
