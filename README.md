# Felicitación de Navidad 2026

La página te da la bienvenida con un saludo y te dice cuántos días y horas faltan para Navidad. Puedes ampliar las tres fotos y pulsar un botón para descubrir el mensaje de Año Nuevo.

## Componentes

En [index.astro](src/pages/index.astro) junté los seis componentes y añadí los [estilos de la página](src/styles/styles.css).

- [Cabecera.astro](src/components/Cabecera.astro) muestra el título, el árbol y el saludo.
- [Nieve.astro](src/components/Nieve.astro) permite añadir o quitar la nieve que cae sobre la página.
- [Contador.jsx](src/components/Contador.jsx) calcula cuánto falta para Navidad cada vez que abres o recargas la página. Después de Navidad se queda en cero.
- [Galeria.astro](src/components/Galeria.astro) permite ampliar las fotos y pasar de una a otra.
- [Felicitacion.astro](src/components/Felicitacion.astro) muestra «¡Feliz 2027!» y un botón para ver u ocultar el mensaje.
- [Deseo.astro](src/components/Deseo.astro) permite escribir un deseo y verlo en la página hasta que la recargues.

Para usar la tarjeta otro año, cambia el año del contador en `index.astro` y el del saludo en `Felicitacion.astro`. También puedes cambiar el título y el mensaje en `index.astro` y las fotos en `Galeria.astro`.

## Tecnologías y bibliotecas

- Usé **Astro** para crear la página.
- Con **React** y **React DOM** hice el contador. **@astrojs/react** me permitió usarlo en Astro.
- Con **PhotoSwipe** añadí el zoom y las flechas para pasar de una foto a otra.
- Con **Astro Icon** añadí el árbol de Navidad de **Tabler**.
- Con **Fontsource** usé la letra Montserrat.
- **@types/react** y **@types/react-dom** ayudan al editor a avisarme de posibles errores al escribir el código.

## Cómo ejecutarla

[Ver la felicitación de Navidad](https://davidgimeno25.github.io/felicitacion-navidad-dgc/)
