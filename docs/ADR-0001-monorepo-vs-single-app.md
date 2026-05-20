# ADR 0001 — Monorepo pnpm plutôt qu'app unique

## Contexte

Sinora Learn démarre comme une seule application Next.js. La tentation est de tout mettre dans `src/`. Mais le scope prévu (V2 dialogues, V3 voix, V4 IA, possible déclinaison mobile native) demande une séparation claire entre l'app, le design system et le contenu.

## Décision

Monorepo pnpm avec trois packages :

- `apps/web` — l'app Next.js
- `packages/core` — moteurs (SRS, storage, progression, profile)
- `packages/ui` — design system
- `packages/content` — données statiques typées

## Conséquences

- ✅ On peut tester `core` et `content` sans démarrer Next.
- ✅ On peut, à terme, ajouter `apps/marketing` (site vitrine) ou `apps/mobile` (React Native) sans réorganisation.
- ✅ Les bordures forcent à ne pas mélanger logique métier et UI.
- ⚠️ Léger overhead de setup (tsconfig.base, `transpilePackages` Next, paths). Acceptable.
- ⚠️ Pas de build séparé en V1 (`main: src/index.ts` directement). Si on publie un jour, il faudra ajouter un build tsc/tsup.

## Alternatives écartées

- **Tout dans `src/` du Next** : trop simple à terme, mélange UI/logique/contenu.
- **Turborepo** : surdimensionné pour quatre packages. À reconsidérer si on multiplie les apps.
