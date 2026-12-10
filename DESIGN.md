# DESIGN.md · Pedro Romero

## Dirección: estudio editorial técnico

Papel cálido en lugar de blanco frío, tinta verde sobria, fotografía real y registros oscuros donde aportan prueba técnica. Una web personal para dos públicos: equipos que necesitan incorporar a alguien y clientes con un proyecto Salesforce. Mantener el acceso a CV, casos y contacto, sin obligar a elegir una modalidad.

- **Tipografía:** Schibsted Grotesk para navegación, cuerpo y títulos, Newsreader en cursiva para una sola frase de voz de marca e IBM Plex Mono para etiquetas y registros. Fuentes locales.
- **Claro:** papel `#F8F6F0`, tarjetas `#FFFEFA`, tinta `#192D25`, acento `#1E4535`. **Oscuro:** base `#151C19`, tarjetas `#202B25`, tinta `#EFF5EB`, acento `#D8EFCF`. Los registros mantienen colores con significado por estado.
- **Entrada:** propuesta + dos acciones (contacto y CV), casos visibles y retrato de Pedro. El caso comprobable va antes que los servicios y la simulación vive junto a los cobros, no compite con la portada. Las páginas de servicios conservan rutas, contenido y patrones de enlace.
- **Motivo visual:** líneas finas de plano técnico en la pieza del retrato, nunca encima del texto. No sustituir fotos, añadir testimonios ni identificar clientes que el caso haya anonimizado.
- **Movimiento:** pocos efectos, sin esconder texto ni secuestrar el scroll. Mantener la alternativa sin movimiento. CSS/JS propio, sin importaciones ni nuevo rastreo. No relajar CSP.
- **Accesibilidad y continuidad:** comprobar teclado y foco, navegación móvil, descarga del CV, caso destacado, simulador de pagos/reintentos, filtros, tema y contacto. Mantener anchors, metadatos/JSON-LD y sitemap.

## Referencias y decisiones

[GetDesign](https://getdesign.md/) para la estructura de reglas, [Motion Primitives](https://github.com/ibelick/motion-primitives) y [Skiper UI](https://skiper-ui.com/) para pequeños estados e interacciones, [MotionSites](https://motionsites.ai/) para el encuadre editorial y [Backgrounds Supply](https://backgrounds.supply/) como referencia de textura. Se implementa con CSS nativo, no se importan componentes, fuentes ni plantillas de esos servicios.

[Ultramock](https://www.ultramock.io/) y [Animos](https://animos.app/) quedan para una futura pieza visual exportada de un caso con datos sintéticos si ayuda a contarlo. No añadir [Unicorn Studio](https://www.unicorn.studio/) ni WebGL a la portada: el simulador ya es la prueba interactiva.
