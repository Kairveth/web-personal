# Diseño de la web personal

Referencia de la interfaz actual, no un rediseño. Los valores canónicos están en [styles.css](../public/styles.css): papel cálido (`--paper`), tinta grafito (`--ink`) y acento verde (`--accent`), con equivalentes oscuros. Schibsted Grotesk para la interfaz, IBM Plex Mono para código y registros, Newsreader en cursiva para la voz editorial. No copiar esta paleta a otro proyecto.

Reutiliza la navegación clara, botones de acción principal/secundaria, tarjetas de casos y paneles de registro. Cada bloque tiene una acción dominante; lo que se mueve debe aclarar un cambio de estado, no competir por atención. Mantener foco visible, contraste, lector de pantalla y reducción de movimiento. Revisar cualquier ajuste en móvil y escritorio, en claro y oscuro.

La navegación interna usa un fundido de 220 ms cuando el navegador admite tipos de transición entre páginas. Se conserva el enlace visual del título de Candidaturas entre portada y caso. No se interceptan enlaces ni se animan con este ajuste los cambios de tema o filtros. Sin soporte para el ajuste se conserva el comportamiento nativo; con movimiento reducido se desactivan las transiciones.
