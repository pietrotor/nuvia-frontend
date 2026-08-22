# nuvia-frontend

Panel web de Nuvi y superficies web del producto. React 19 + TypeScript + Vite, React Router v7,
TanStack Query, Zustand, Tailwind 3 y el design system `design-system-eduno`. Package manager: **pnpm**.

```bash
pnpm install
pnpm dev            # http://localhost:5173
pnpm build          # tsc -b && vite build
pnpm lint
```

La API del backend se configura con `VITE_API_URL` (default `http://localhost:3000/api/v1`).
En producción (Vercel) usá `https://api.nuvi.lat/api/v1` — ver `.env.example`.

## Dónde está la documentación

Este README no describe convenciones: se desactualiza y termina contradiciendo a las reglas. Las
convenciones vivas están en:

| Documento | Qué define |
|---|---|
| [AGENTS.md](AGENTS.md) | Cómo trabajar en este proyecto, comandos y decisiones fijas |
| [.agents/rules/](.agents/rules/) | Arquitectura, routing, data fetching, estado, forms, estilos y strings |
| [../docs/frontend-panel-v1.md](../docs/frontend-panel-v1.md) | Plan del panel: fases, diseño de la agenda y seguridad |
| [../docs/prd-nuvi-v1.md](../docs/prd-nuvi-v1.md) | Producto: qué construimos y por qué |
