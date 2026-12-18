# Felicitación de Navidad 2026

Esta tarjeta navideña interactiva reúne en una sola página un saludo, una cuenta atrás para Navidad y tres fotografías que puedes ampliar. Al final, el botón **Mostrar felicitación** descubre un mensaje de buenos deseos para 2027. Si vuelves a pulsarlo, el mensaje se oculta.

## Cómo ejecutar el proyecto

Necesitas Git, Node.js 22.23.4 o superior y npm 9.6.5 o superior. Las fotos se cargan desde Unsplash, así que necesitas conexión a internet para verlas.

Si ya tienes el proyecto, abre una terminal en su carpeta. Si vas a descargarlo por primera vez, usa una cuenta con acceso al repositorio privado y ejecuta estos comandos.

```bash
git clone https://github.com/davidgimeno25/felicitacion-navidad-dgc.git
cd felicitacion-navidad-dgc
```

Instala las dependencias con las versiones guardadas en `package-lock.json` y arranca el servidor de desarrollo en segundo plano.

```bash
npm ci
npm run dev -- --background
```

Abre [http://localhost:4321](http://localhost:4321) en el navegador. Si ese puerto está ocupado, usa la dirección que indique Astro en la terminal.

| Comando | Para qué sirve |
| --- | --- |
| `npm run astro -- dev status` | Comprueba si el servidor sigue activo. |
| `npm run astro -- dev logs` | Muestra los registros del servidor. |
| `npm run astro -- dev stop` | Detiene el servidor de desarrollo. |
| `npm run build` | Genera la web estática en la carpeta `dist/`. |
| `npm run preview` | Permite revisar en el navegador la última versión generada con `build`. |

## Cómo está hecha la felicitación

La página principal, [index.astro](src/pages/index.astro), reúne cuatro componentes y carga los [estilos generales](src/styles/styles.css).

- [Cabecera.astro](src/components/Cabecera.astro) recibe el título y lo muestra junto a un árbol de Navidad y un saludo.
- [Contador.jsx](src/components/Contador.jsx) calcula al abrir la página cuántos días y horas completas faltan para el 25 de diciembre de 2026 a medianoche, según la hora local del visitante. El cálculo se actualiza al recargar la página. Una vez pasada la fecha, marca cero.
- [Galeria.astro](src/components/Galeria.astro) muestra tres miniaturas. Al pulsar una foto, se abre un visor que permite ampliarla y pasar a las demás.
- [Felicitacion.astro](src/components/Felicitacion.astro) muestra el título «¡Feliz 2027!» y usa JavaScript para mostrar u ocultar el mensaje. El botón cambia de texto e indica a los lectores de pantalla si el mensaje está visible.

Para adaptar la tarjeta a otro año, cambia el valor de `anio` en `index.astro` y el año del saludo en `Felicitacion.astro`. También puedes editar el título y el mensaje en `index.astro`, y las direcciones y descripciones de las fotos en `Galeria.astro`.

## Tecnologías y bibliotecas

- **Astro** organiza los componentes y genera la página HTML.
- **React y React DOM** permiten calcular y mostrar la cuenta atrás en el navegador. La integración `@astrojs/react` conecta React con Astro y la directiva `client:load` activa el contador al cargar la página.
- **PhotoSwipe** proporciona el visor de fotos, el zoom y los controles de navegación.
- **Astro Icon** usa la colección **Tabler** (`@iconify-json/tabler`) para insertar el árbol de Navidad como icono SVG.
- **Fontsource** incluye la tipografía Montserrat en los pesos 400 y 600 para servirla desde la propia web.
- **@types/react y @types/react-dom** aportan definiciones de tipos que ayudan al editor a sugerir código y detectar errores durante el desarrollo.
