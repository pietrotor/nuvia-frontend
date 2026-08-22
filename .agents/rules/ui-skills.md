---
description: Obligatorio — ruteá y seguí los skills de UI antes de escribir o revisar interfaz
activation: paths
paths:
  - "src/**/*.tsx"
  - "src/**/*.css"
---

# Skills de UI (obligatorio)

Los skills no se disparan solos. Antes de diseñar, implementar o revisar UI, leé el
`SKILL.md` que toca (tabla en `AGENTS.md`). No cargues todos.

Ruteo:

- Siempre: [../skills/ui-ux-pro-max/SKILL.md](../skills/ui-ux-pro-max/SKILL.md) y su `search.py`
- Panel / producto: [../skills/interface-design/SKILL.md](../skills/interface-design/SKILL.md)
- Anti-slop rápido: [../skills/baseline-ui/SKILL.md](../skills/baseline-ui/SKILL.md)
- Booking / landing: [../skills/design-taste-frontend/SKILL.md](../skills/design-taste-frontend/SKILL.md) + [../skills/frontend-design/SKILL.md](../skills/frontend-design/SKILL.md)

```bash
# cwd: nuvia-frontend
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system -p "Nuvi"
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<keyword>" --domain ux
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<keyword>" --stack react
```

`design-system-eduno` y `ui-styling` / `ui-patterns` mandan sobre componentes y tokens.
