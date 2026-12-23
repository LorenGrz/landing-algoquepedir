# landing-algoquepedir

Sitio estático de portfolio para [Algo Que Pedir](https://github.com/LorenGrz/AlgoQuePedir): una app de pedidos de
comida a locales cercanos, con la app del cliente en React, el panel del local en Svelte y una API REST en Kotlin
con Spring Boot. Es un proyecto académico grupal de la UNSAM.

No tiene servidor ni llamadas a una API propia. Las pantallas de la app que muestra son un rediseño hecho para esta
landing (`design/`, ADR 0002), con los datos y las reglas del repo de la app.

## Stack

- Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript
- Estilos: el kit del skill de diseño taste (`public/assets/`) y `public/site.css` (sin Tailwind)
- Pantallas: HTML/CSS en `design/screens/`, capturadas a WebP con `design/capture.sh` (Chrome headless + ImageMagick)

## Comandos

```bash
npm install
npm run dev              # http://localhost:3000
npm run build            # export estático en out/
bash design/capture.sh   # regenera public/screens/ desde design/screens/
```

## Build y deploy

Deploy automático a GitHub Pages con GitHub Actions en cada push a `master` (`.github/workflows/deploy.yml`).

**URL en vivo:** https://lorengrz.github.io/landing-algoquepedir/

## Decisiones

- Pantallas rediseñadas en lugar de capturas reales: [ADR 0002](docs/decisions/0002-pantallas-redisenadas.md).

## Proyecto relacionado

- App: [LorenGrz/AlgoQuePedir](https://github.com/LorenGrz/AlgoQuePedir)
