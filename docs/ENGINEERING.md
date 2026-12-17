# Guía de cambios

## Estilo de código

- HTML semántico, contenido en castellano y enlaces de navegación reconocibles. Usa botones para acciones, enlaces para destinos y encabezados ordenados.
- Reutiliza variables y componentes de CSS antes de introducir otros. CSS y JavaScript en archivos externos, sin excepciones nuevas a la política de contenido.
- Conserva el sitio sin framework y sin compilación. Separa interacciones de tema y comportamiento general; no añadas paquetes para resolver un cambio pequeño.
- Al añadir una página, revisa enlaces internos, título, descripción, URL canónica y mapa del sitio. No pongas datos reales de terceros en ejemplos.

## Pruebas que no se pueden omitir

1. Cargar Home → CV/Contacto, Home → Servicios y Home → Casos en preview; verificar destinos y texto de los botones.
2. Verificar móvil estrecho (320 px) y escritorio, claro/oscuro, teclado, foco visible y pantalla sin saltos ni desbordes. Probar movimiento reducido si hay animación.
3. Revisar 404, rutas, descargas y enlaces de correo; no enviar mensajes durante la prueba. Si cambian casos o diagramas, comprobar alternativa textual y lectura en móvil.
4. Si cambian cabeceras, comprobar CSP, HSTS y ausencia de errores de consola en las rutas tocadas. Si cambia un material, confirmar que no aparece un checkout ni un formulario sin aprobación.

Anotar resultado y navegador en la PR. No confundir vista local con validación del Worker.
