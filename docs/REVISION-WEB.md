# Revisión de preparación de la web

Referencia: checklist del [reel de Fran Pradas](https://www.instagram.com/reel/DhIaNvhthiZ/). Se contrasta con un escaparate estático, sin cuentas, formularios propios ni compra.

| # | Comprobación | Resultado |
| --- | --- | --- |
| 1 | Ruta desconocida | 404 propia y respuesta HTTP 404 verificada en producción. |
| 2 | Acción principal en portada | Se conservan el acceso a los recorridos y al CV dentro de la cabecera de portada. |
| 3 | Títulos de página | Las 18 páginas HTML tienen título. |
| 4 | Descripciones | Se añade la que faltaba en 404; sigue marcada como no indexable. |
| 5 | Vista previa al compartir | Se completan las seis fichas sin Open Graph y el texto alternativo de la tarjeta existente. |
| 6 | Iconos de sitio | SVG escalable, ICO 16/32/48 y PNG de 180 px para pantalla de inicio. |
| 7 | Reglas de rastreo | Se conserva robots.txt. |
| 8 | Mapa de URLs | Se conserva sitemap.xml; no se añaden rutas. |
| 9 | Alternativas de imágenes | Todos los img tienen atributo alt; vacío solo en imágenes tratadas como decorativas. |
| 10 | Móvil | Se conserva el diseño adaptable de la web. |
| 11 | Contacto persistente | En móvil se añade un enlace en la cabecera fija de portada, sin barra flotante sobre el contenido. |
| 12 | Carga | No hay un envío o pago asíncrono propio para el que mostrar un estado; el vídeo conserva sus controles nativos. |
| 13 | Errores de envío | No aplica: se abre el correo del visitante, no se envía un formulario. |
| 14 | Confirmación | No aplica: la web no sabe si se envió el correo. Cal.com confirma sus propias citas. |
| 15 | Privacidad | Pendiente validar y publicar un aviso fiel a las prácticas reales de contacto y calendario. |
| 16 | Condiciones | No hay compra ni contratación en la web. Revisar aviso del titular antes de publicar datos legales; preparar condiciones de venta solo al habilitar la compra. |
| 17 | Consentimiento de almacenamiento | No se añade banner de plantilla. El código recuerda el tema; verificar los servicios realmente activados y los requisitos aplicables antes de introducir otros usos. |
| 18 | Medición | Hay una regla que permite Cloudflare Web Analytics, pero no se observó su etiqueta en el HTML público comprobado. No se activa un proveedor ni se presupone que el panel mida visitas. |
| 19 | Contacto | Se conserva el correo profesional publicado y el enlace voluntario al calendario. No se publica un domicilio particular. |
| 20 | Dominio y transporte | Dominio propio con HTTPS y cabecera HSTS verificados en producción. |

Antes de publicar información legal, verificar titular y datos que corresponda hacer públicos, finalidad y base de las consultas y aviso del kit, plazos de conservación, proveedores, destinatarios o transferencias si aplican y canal para derechos. Cal.com se abre como sitio externo; revisar su papel real, no asumir que la web recibe datos de todas las citas. Referencias: [LSSI](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758) y [AEPD: medición de audiencia](https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf). Esta revisión técnica no es una validación de cumplimiento.
