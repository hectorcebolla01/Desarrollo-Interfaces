# I Rally & Concentración Histórica Classic Motor

Plataforma web oficial del **I Rally & Concentración Histórica Classic Motor**, organizado por Classic Motor Club.
Trabajo evaluable **DIW-T1** · Desarrollo de Interfaces Web · Joyfe DAW 2026/2027.

## Enlaces

- **Repositorio público:** https://github.com/hectorcebolla01/Desarrollo-Interfaces/tree/classic-motor
- **Aplicación desplegada (Vercel):** https://classic-motor-gamma.vercel.app/

## Secciones

| Ruta | Contenido |
|---|---|
| `/` | Inicio: banner del evento, vehículos destacados y mapa del punto de encuentro |
| `/catalogo` | Catálogo filtrable por categoría y búsqueda (Signals) |
| `/catalogo/:id` | Ficha técnica del vehículo (año, categoría, potencia, país, historial) |
| `/itinerario` | Cronograma de la jornada y mapa SVG de las etapas |
| `/inscripcion` | Formulario reactivo de inscripción con validación |
| `/guia-estilo` | Guía de estilo interactiva: paleta, tipografía, espaciados, botones y componentes |
| `/login` · `/panel` | Acceso de la organización y panel protegido con guard |

## Tecnologías y decisiones técnicas

- **Angular 22** con **Standalone Components** (sin `NgModule`).
- Enrutado con `provideRouter`, lazy loading (`loadComponent` / `loadChildren`) y `authGuard`.
- Estado reactivo con **Signals** (`signal`, `computed`, `toSignal`).
- Datos desde **JSON local** (`public/data/vehiculos.json`, `public/data/itinerario.json`) mediante servicios con `HttpClient`.
- **SCSS modular** propio, sin frameworks CSS: tokens en `src/styles/_variables.scss` y mixins de media queries en `_mixins.scss`.
- Metodología **BEM** con un máximo de 3 niveles de anidamiento.
- **Mobile-first** con puntos de ruptura en 375 px, 768 px y 1440 px.
- Accesibilidad: HTML5 semántico, `lang="es"`, `alt` descriptivo, `:focus-visible`, enlace «Saltar al contenido» y atributos ARIA en formularios y filtros.

## Ejecución en local

```bash
npm install
ng serve
```

Abrir `http://localhost:4200/`. Para generar la versión de producción: `ng build`.

Credenciales de demostración del panel: usuario `organizacion` · contraseña `classic2027`.

## Declaración del uso de herramientas de apoyo e Inteligencia Artificial

**Herramientas consultadas:** Claude (Anthropic) como asistente de apoyo durante el desarrollo, junto con la documentación oficial de Angular (angular.dev) y de Sass.

**Áreas en las que prestó asistencia:**

- Planificación inicial del proyecto y estructura base de carpetas y componentes.
- Explicación de conceptos de Angular: Standalone Components, Signals (`signal`, `computed`, `toSignal`), enrutado con lazy loading, guards y formularios reactivos.
- Apoyo en la organización del SCSS (tokens en `_variables.scss`, mixins mobile-first) y en la aplicación de la metodología BEM.
- Sugerencias de accesibilidad (atributos ARIA, foco visible, contraste) y resolución de errores.

**Validaciones realizadas:**

- El código se ha revisado y comprendido paso a paso antes de incorporarlo al proyecto.
- Comprobación manual de la web a 375 px, 768 px y 1440 px con las herramientas de desarrollo del navegador.
- Navegación completa por teclado para verificar el foco visible.
- Prueba de la validación del formulario con datos correctos e incorrectos.
- Compilación de producción (`ng build`) sin errores y verificación del despliegue en Vercel.

## Cláusula de autoría

«El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
