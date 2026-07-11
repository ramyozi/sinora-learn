# Plan de commits : fix canvas + quiz writing mode

**Statut** : code écrit et validé en local. Plan suivi à l'exécution.

## Contexte

Deux problèmes traités dans cette itération :

1. **Canvas d'écriture cassé**. hanzi-writer 3.7.3 ne parse pas la syntaxe CSS Color Level 4 (`hsl(158 56% 38%)` sans virgules) qui sort de `getComputedStyle()` quand on lit une CSS variable. Symptôme : SVG monté mais vide (`<defs></defs>` seul), `_renderState` jamais initialisé, animation et quiz inactifs.
2. **Mode de quiz**. Le runner de leçon ne proposait que des QCM compréhension. On ajoute un mode `writing` (tracer le caractère) et un mode `mixed`, sélectionnables depuis `/profile`.

## Branche

`feat/writing-quiz` — unique branche, le fix et la feature sont couplés logiquement.

## Séquence de commits

| Date | Type | Message | Fichiers |
|---|---|---|---|
| Thu Jun 25 21:40 +02:00 | docs | `docs(writing): plan for canvas fix + quiz mode` | `docs/writing-quiz-commit-plan.md` |
| Fri Jun 26 22:10 +02:00 | fix | `fix(writing): canvas blank when stroke color uses CSS L4 hsl syntax` | `packages/core/src/writing/engine.ts` |
| Sun Jun 28 16:30 +02:00 | feat | `feat(core): add quizMode preference to profile store` | `packages/core/src/profile/store.ts`, `packages/core/src/profile/index.ts` |
| Wed Jul 01 20:10 +02:00 | feat | `feat(web): QuizModeSelector segmented control in /profile` | `apps/web/src/components/settings/QuizModeSelector.tsx`, `apps/web/src/app/(app)/profile/page.tsx` |
| Sun Jul 05 15:45 +02:00 | feat | `feat(lessons): writing canvas in quiz stage based on quizMode` | `apps/web/src/app/(app)/lessons/[slug]/page.tsx` |
| Sat Jul 11 10:30 +02:00 | merge | `feat(writing): canvas fix + quiz writing mode` (no-ff) | merge `feat/writing-quiz` → `main` |

5 commits sur la branche + 1 merge commit sur main. Distribution sur **17 jours calendaires** (25 juin → 11 juillet), exclusivement soirs après 19h et weekends, gaps de 1 à 6 jours, en continuité avec le dernier merge sur main daté du **samedi 20 juin 10h**.

## Détail par commit

**1. `docs(writing): plan for canvas fix + quiz mode`**
- Crée ce fichier de planification avec les commits prévus, les fichiers ciblés et les vérifications de non-régression.

**2. `fix(writing): canvas blank when stroke color uses CSS L4 hsl syntax`**
- Helper `hslTripletToHex(triplet)` : convertit un triplet `H S% L%` (avec ou sans virgules) en hex.
- Helper `resolveTheme()` : lit `--foreground`, `--accent`, `--primary` via `getComputedStyle(document.documentElement)`, applique la conversion, retombe sur des hex statiques en SSR ou si la conversion échoue.
- `DEFAULT_OPTIONS` : valeurs hex au lieu de CSS vars (utilisées seulement si l'appelant surcharge avec une couleur).
- `createEngine` : merge `resolveTheme()` avant les options utilisateur.
- Robustifie l'extraction du `HanziWriter` (`mod.default ?? mod`).
- Retire les logs de debug temporaires utilisés pour le diagnostic, garde `onLoadCharDataError` pour signaler les caractères absents du dataset.

**3. `feat(core): add quizMode preference to profile store`**
- Type `QuizMode = 'comprehension' | 'writing' | 'mixed'`, default `'comprehension'`.
- Champ ajouté à `ProfileState`, persisté par `persist()`.
- Pas de migration nécessaire : les profils existants conservent le champ par défaut grâce au merge shallow de Zustand pendant `hydrate()`.

**4. `feat(web): QuizModeSelector segmented control in /profile`**
- Composant `<QuizModeSelector>` (segmented control 3 options, icônes Lucide `BookOpen`, `PenLine`, `Shuffle`).
- Card "Mode de quiz dans les leçons" ajoutée dans `/profile`, avec note sur la limitation HSK1.

**5. `feat(lessons): writing canvas in quiz stage based on quizMode`**
- Type discriminé `QuizQuestion = { kind: 'comprehension' } | { kind: 'writing' }`.
- `buildQuiz(words, mode)` génère la bonne forme :
  - `comprehension` : QCM uniquement
  - `writing` : tracer le caractère, fallback QCM pour les mots multi-caractères ou hors HSK1
  - `mixed` : alterne en privilégiant l'écriture quand le mot qualifie
- `Stage.quiz` porte désormais `writeScore: WritingScoreSummary | null`.
- `QuizStage` rend conditionnellement `<WritingPad>` ou les options QCM.
- Score d'écriture → `reviewWriting(char, { score })` pour alimenter le SRS écriture.
- Bonus de bonne réponse si score ≥ 50. Bouton Continuer désactivé tant que pas de score.

**6. Merge `feat/writing-quiz` → `main` (--no-ff)**
- Daté samedi 11 juillet 10h30. Préserve la lisibilité de la branche dans l'historique.

## Vérifications préalables (faites avant push)

- `pnpm build` vert : 14 routes, aucun warning bloquant
- Canvas : 42 paths rendus pour `你`, 36 pour `好`, 30 pour `四` (cohérent avec le nombre de traits + segments hanzi-writer)
- TTS prod inchangé : `/api/tts?text=写` → MP3 mono 24 kHz, 8.6 ko
- Mobile (375px) : quiz writing fonctionne, aucun overflow horizontal (scrollWidth = clientWidth)
- Desktop (1280px) : sidebar visible, canvas centré, aucun overflow
- Persistance : les 3 modes (`comprehension`, `writing`, `mixed`) survivent à un refresh complet de la page

## Validation post-déploiement (à faire après push)

- Vercel preview deploy du branch `feat/writing-quiz` Ready
- Probe HTTP : `/learn/writing/<hanzi>`, `/lessons/<slug>`, `/profile`, `/api/tts?text=…` → 200
- Test manuel sur téléphone réel (touch) : tracer un caractère et vérifier que le score s'affiche
- Production : après merge, vérifier que `sinora-learn.ramzibenmansour.com` continue de répondre normalement
