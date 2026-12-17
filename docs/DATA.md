# Datos y seguridad

No hay base de datos de aplicación ni cuentas de visitantes. La navegación, el catálogo público y los textos se sirven como HTML y activos estáticos, incluido [servicios.json](../public/servicios.json). El navegador puede recordar la elección de tema; no es una cuenta ni identifica al visitante. El formulario no existe: los enlaces de contacto abren el cliente de correo y la web no guarda esos mensajes.

Cualquier visitante puede leer y descargar lo que hay en `public/`; no colocar allí datos de clientes, material privado ni claves. Solo un mantenedor autorizado puede aprobar cambios de publicación mediante GitHub/Cloudflare. Un cambio de audiencia o acceso no se implementa ocultando un enlace.

Las [cabeceras versionadas](../public/_headers) son la referencia en código. No permitir JavaScript o estilos en línea en las páginas. La excepción de estilo del SVG no permite scripts; la excepción para Cloudflare Web Analytics no implica permiso para otros terceros. Comprobar cabeceras servidas en preview antes de afirmar que el perímetro las aplica. No añadir formularios, analítica, pagos ni persistencia de datos personales sin revisar la necesidad y la privacidad.
