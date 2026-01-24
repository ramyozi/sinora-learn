# Architecture

## Vue d'ensemble

Sinora Learn est un monorepo pnpm composé d'une application Next.js et de trois packages internes. Pas de backend, pas de base de données serveur : la progression vit dans IndexedDB sur l'appareil de l'utilisateur.

```
┌────────────────────────────────────────────┐
│  apps/web  (Next.js 15, App Router)        │
│                                            │
│   ┌────────────┐  ┌────────────────────┐   │
│   │ onboarding │  │  (app)             │   │
│   │            │  │   home             │   │
│   │            │  │   lessons          │   │
│   │            │  │   dialogues        │   │
│   │            │  │   culture          │   │
│   │            │  │   profile          │   │
│   │            │  │   review           │   │
│   │            │  │   write/[hanzi]    │   │
│   └────────────┘  └────────────────────┘   │
└─────────┬────────────┬─────────────┬───────┘
          │            │             │
          ▼            ▼             ▼
   @sinora-learn/  @sinora-learn/  @sinora-learn/
        ui            core           content
```

## Packages

### `@sinora-learn/ui`

Design system. Tokens (couleurs, radius, shadows), primitives (`Button`, `Card`, `Screen`, `Stack`, `Pill`, `ProgressBar`), mascotte. Aucun couplage métier.

### `@sinora-learn/core`

Moteurs et états :

- **storage** — wrapper IndexedDB avec fallback `localStorage`, export/import JSON
- **srs** — répétition espacée FSRS-4.5 via `ts-fsrs`
- **progression** — XP, niveau, streak, leçons complétées (Zustand + IndexedDB)
- **profile** — préférences capturées à l'onboarding (Zustand + IndexedDB)
- **audio** — synthèse vocale `zh-CN`
- **pinyin** — helpers `pinyin-pro`

### `@sinora-learn/content`

Données statiques typées : vocabulaire de survie, leçons, scénarios de dialogue, cartes culturelles. Le format est JSON-comme en TypeScript pour pouvoir évoluer sans rupture côté lecteurs.

## Flux de données

- L'utilisateur ouvre l'app → `app/page.tsx` lit `useProfile`, hydrate depuis IndexedDB, redirige vers `/onboarding` ou `/home`.
- L'onboarding écrit petit à petit dans `useProfile` (chaque step appelle `setField`). À la fin, `completeOnboarding()` flag le profil.
- Le layout du groupe `(app)` re-hydrate profile et progression. S'il n'y a pas d'onboarding complet, redirection.
- Pendant une leçon, chaque carte vue appelle `srs.review(wordId, grade)` qui persiste l'état FSRS. La fin de leçon appelle `progression.markLessonDone(id, xp)`.
- Les révisions (`/review`) interrogent `srs.dueCards()` et fonctionnent sur le même backend.

## Choix d'architecture clés

| Choix | Pourquoi |
| --- | --- |
| Pas de backend | Pas de compte, pas de friction. La V1 doit pouvoir vivre 100% offline. |
| IndexedDB d'abord, `localStorage` en fallback | IndexedDB scale bien pour les centaines de cartes SRS. `localStorage` suffit en V1 si IndexedDB échoue (Safari privé, vieux WebView). |
| Zustand plutôt que Redux/Context | Trois stores simples, pas besoin de la cérémonie d'un store global. Persistance manuelle via le wrapper IndexedDB. |
| `ts-fsrs` plutôt qu'algorithme maison | Algorithme à jour, bien testé, exactement le bon niveau d'abstraction. |
| `hanzi-writer` chargé dynamiquement | C'est un module client lourd qui dépend du DOM. On le `dynamic import()` dans la page tracing. |
| Voix navigateur (`SpeechSynthesis`) | Suffisant en V1. Voix premium pré-enregistrées prévu en V2. |
| Inkjs prévu, mais non utilisé en V1 | Le format JSON maison `Story / StoryNode` couvre les besoins V1. On passera à inkjs quand on aura besoin de variables et conditions. |

## Patterns

- **Composants `'use client'`** par défaut quand ils touchent au state, au DOM ou à des animations. Le reste reste server-component.
- **Hydratation contrôlée** : chaque store expose `hydrate()` ; le layout du groupe `(app)` l'appelle avant d'afficher. Évite les flickers et les divergences SSR/CSR.
- **Persistance optimiste** : tout mutate-then-persist. La persistance échoue silencieusement (best effort) ; la prochaine session re-hydrate ce qui est en base.
