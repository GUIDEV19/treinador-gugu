# Treinador Gugu

Next.js com shadcn/ui e arquitetura por features.

## Estrutura

- `src/app` — rotas. Cada página só compõe a API pública de uma feature.
- `src/features/<feature>` — código da feature (`components`, `hooks`, `lib`, `types`), exportado por `index.ts`.
- `src/components/ui` — primitivos do shadcn. UI de produto fica na feature.
- `src/components`, `src/lib` e `src/hooks` — código compartilhado entre features.

Uma feature importa outra só pelo `index.ts` dela.

## Componentes

```bash
npx shadcn@latest add button
```

```tsx
import { Button } from "@/components/ui/button"
```

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
```
