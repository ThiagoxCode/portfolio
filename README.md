# Santiago Pino Quiroz - Portfolio

Un portafolio personal moderno y responsivo construido con Astro, TypeScript y animaciones suaves. Muestra información sobre mí, mis habilidades, proyectos actuales y formas de contacto.

## 🚀 Características

- **Diseño responsivo**: Optimizado para dispositivos móviles, tabletas y escritorio.
- **Animaciones fluidas**: Usando GSAP y Motion para transiciones y efectos interactivos.
- **Tema oscuro**: Estilo moderno con colores personalizados usando UnoCSS.
- **Zona horaria en tiempo real**: Muestra la hora actual en Colombia (COT).
- **Componentes reutilizables**: Arquitectura modular con componentes Astro.
- **Rendimiento**: Construido con Astro para tiempos de carga rápidos.

## 🛠️ Tecnologías

- **Framework**: [Astro](https://astro.build/) - Generador de sitios estáticos con componentes.
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/) - Tipado estático.
- **Estilos**: [UnoCSS](https://unocss.dev/) - Motor de CSS atómico.
- **Animaciones**: [GSAP](https://greensock.com/gsap/) y [Motion](https://motion.dev/) - Librerías de animación.
- **Iconos**: [Astro Icon](https://github.com/natemoo-re/astro-icon) con [Remix Icon](https://remixicon.com/).
- **Build**: Vite (integrado en Astro).
- **Linting**: ESLint con configuración para Astro.

## 📦 Instalación

1. **Clona el repositorio**:
   ```bash
   git clone https://github.com/ThiagoxCode/portfolio.git
   cd portfolio
   ```

2. **Instala dependencias**:
   ```bash
   pnpm install
   ```

3. **Ejecuta en modo desarrollo**:
   ```bash
   pnpm run dev
   ```

4. Abre [http://localhost:4321](http://localhost:4321) en tu navegador.

## 📜 Scripts Disponibles

- `pnpm dev` - Inicia el servidor de desarrollo.
- `pnpm start` - Alias para `pnpm dev`.
- `pnpm build` - Construye el sitio para producción.
- `pnpm preview` - Previsualiza el build de producción.
- `pnpm astro` - Ejecuta comandos de Astro.
- `pnpm eslint` - Ejecuta ESLint en archivos fuente.
- `pnpm check` - Verifica tipos con Astro.

## 🏗️ Estructura del Proyecto

```
portfolio/
├── public/
│   ├── favicon.ico
│   └── fonts/
│       ├── CabinetGrotesk-Variable.ttf
│       └── Satoshi-Variable.ttf
├── src/
│   ├── assets/
│   │   └── me.webp
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.astro
│   │   │   └── card.astro
│   │   ├── AboutMe.astro
│   │   ├── contact.astro
│   │   ├── intro.astro
│   │   ├── now.astro
│   │   ├── Pulse.astro
│   │   └── time-zone.astro
│   ├── layouts/
│   │   ├── BasicLayout.astro
│   │   └── Layout.astro
│   ├── lib/
│   │   ├── constants.ts
│   │   └── helpers.ts
│   └── pages/
│       └── index.astro
├── astro.config.mjs
├── uno.config.ts
├── package.json
├── tsconfig.json
└── README.md
```