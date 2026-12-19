# UI Tools

Mesa de trabajo visual para crear páginas web sin empezar por el código. Destino: **uitools.pod.do**.

## Qué incluye

- **Fondos:** 100 opciones SVG originales (20 familias recurrentes, 5 versiones de cada una), más fondo liso. Búsqueda, tamaño, intensidad y descarga del azulejo repetible.
- **Colores:** paletas, edición por tema y contraste de texto sobre la superficie de lectura.
- **Tipografía:** tres pilas locales y control de tamaños.
- **Componentes:** botón, tarjeta y campo de correo; se pueden copiar como HTML.
- **Animación y composición:** movimiento opcional del botón con respeto a la reducción de movimiento; ancho de lectura y simulación de pantalla angosta.
- Todos los módulos usan el mismo lienzo. El CSS exportado incluye los dos temas. Para copiar un componente, úsalo junto al CSS exportado; aplica `.ui-page` al contenedor y `.ui-panel` al bloque de lectura.

## Abrir y desplegar

Sin dependencias ni build. Sirve `public/` con HTTP, por ejemplo `python -m http.server 8080 --directory public`. Prueba el motor con `node --test test/engine.test.mjs`.

En Cloudflare Workers se puede conectar el repositorio y desplegar con `npx wrangler deploy` (sin comando de build). La configuración sirve `public/`. Añade el dominio personalizado `uitools.pod.do` en el Worker cuando toque publicar; el repositorio por sí solo no activa DNS ni despliegue.

## Referencias

[IT Tools](https://it-tools.tech/) para la organización; [Pattern Monster](https://pattern.monster/) para el flujo de fondos; [Hero Patterns](https://heropatterns.com/), [MagicPattern](https://www.magicpattern.design/tools/css-backgrounds), [Uiverse](https://uiverse.io/) y [CodePen](https://codepen.io/) como inspiración. El catálogo se dibuja con código propio, sin copiar ilustraciones de terceros ni cargar fuentes o librerías externas.

## Espacio de trabajo

Tres columnas: herramientas, editor y página de muestra. Se pueden ocultar el editor y la navegación. «Ver página completa» conserva los cambios mientras oculta los paneles. Las herramientas son enlazables, por ejemplo `?herramienta=componentes`. En Componentes puedes probar una pieza e insertarla o retirarla del lienzo. La edición vive en la pestaña actual.
