# Sinora Learn V2 — Architecture

> Architecture cible pour la V2. Document vivant : à mettre à jour quand les décisions évoluent.
> Date : mai 2026.

Pré-requis lecture : [ARCHITECTURE.md](./ARCHITECTURE.md) (V1), [v2-research.md](./v2-research.md) (benchmark).

---

## 1. Principes directeurs

1. **Mobile-first absolu** — tout layout testé en 375px avant tout
2. **Offline-first** — IndexedDB + Service Worker (déjà en place) ; aucun nouveau besoin réseau bloquant
3. **Pas de backend en V2** — toute la logique reste client (cf. ADR-0002). Le contenu est statique versionné.
4. **Content as code** — datasets typés TypeScript dans `packages/content`, validation au build
5. **Pédagogie contextuelle** — un mot vit dans un scénario, pas dans une liste
6. **Calme par défaut, intensité optionnelle** — le user choisit son ton (sons, animations, fréquence de notifs)
7. **Composabilité du quiz engine** — un type de question = un composant React + un schéma de données ; combinables librement

---

## 2. Nouvelles entités

### 2.1 Vocabulaire enrichi

`packages/content/src/vocab/`

```ts
export type Word = {
  id: string;
  hanzi: string;
  pinyin: string;
  translation: string;
  literal?: string;
  category: WordCategory;
  difficulty: 'starter' | 'easy' | 'medium' | 'hard';
  // V2 additions
  hsk: 1 | 2 | 3 | null;            // HSK level (null = hors-HSK voyage)
  tonePattern: TonePattern;          // ex: [2, 3] pour 你好
  audio?: { native?: string; slow?: string };  // V2 : URLs assets pré-enregistrés
  example?: ExampleSentence;         // phrase contextuelle avec audio
  components?: string[];              // pour caractères composés (清 = 氵 + 青)
  similarTo?: string[];               // mots à confondre, utile pour tests piège
  appearsIn?: SceneId[];              // scénarios où le mot apparaît naturellement
  tags?: string[];                    // libres : 'business', 'familier', 'urgence'
  citySpecific?: City[];              // ex: '阿姨' à Shanghai vs autre régions
};

export type TonePattern = (1 | 2 | 3 | 4 | 5)[];  // 5 = neutre
```

**Catégories étendues V2** (16 contre 11 en V1) :
```ts
type WordCategory =
  | 'greetings' | 'numbers' | 'time'           // basiques
  | 'transport' | 'metro' | 'taxi' | 'train' | 'airport'  // mobilité
  | 'restaurant' | 'food' | 'drink'             // alimentation
  | 'hotel' | 'shopping' | 'negotiation'        // tourisme actif
  | 'payment' | 'wechat-alipay'                  // numérique chinois
  | 'directions' | 'emergency' | 'medical'      // survie
  | 'social' | 'family' | 'work'                 // relations
  | 'culture' | 'internet' | 'lifestyle';        // immersion
```

### 2.2 Phrase d'exemple

```ts
type ExampleSentence = {
  hanzi: string;
  pinyin: string;
  translation: string;
  audio?: string;
  speaker?: CharacterId;  // qui prononce, pour TTS voice / illustration
};
```

### 2.3 Personnages

`packages/content/src/characters/`

```ts
type Character = {
  id: CharacterId;
  name: { hanzi: string; pinyin: string; translation: string };
  role: 'mentor' | 'friend' | 'shopkeeper' | 'driver' | 'student' | 'guide' | 'child' | 'official';
  background: string;          // 1–2 paragraphes
  personality: string[];        // ['warm', 'formal', 'sarcastic']
  speakingStyle: SpeakingStyle; // formal | casual | regional
  region?: City;                // base géographique
  portraits: {
    neutral: AssetRef;          // SVG ou Rive
    happy?: AssetRef;
    surprised?: AssetRef;
    frustrated?: AssetRef;
    proud?: AssetRef;
  };
  voiceProfile?: VoiceProfile;  // pour TTS premium V2.5+
  appearsIn: SceneId[];
};

type AssetRef =
  | { kind: 'svg'; src: string }
  | { kind: 'rive'; src: string; stateMachine: string };
```

**Personnages cibles V2** (cf. v2-research.md §Immersion) : Mei, Yuán, Mme Liu, Wang Shifu, Anna, M. Chen, Xiaoming.

### 2.4 Dialogues étendus (Story V2)

Migration vers **inkjs** (déjà importé en V1, non utilisé).

Format source : fichiers `.ink` dans `packages/content/src/dialogues/stories/`.

Avantages vs format TS V1 :
- variables et conditions natives (`{name}`, `{if hasOrdered}`)
- choix dynamiques selon historique
- branches et fusions élégantes
- éditeur Inky disponible

Wrapper TS :

```ts
type Story = {
  id: SceneId;
  slug: string;
  title: string;
  category: SceneCategory;
  city?: City;
  characters: CharacterId[];      // qui joue
  difficulty: 1 | 2 | 3 | 4 | 5;
  estimatedMinutes: number;
  inkSource: string;              // contenu compilé inkjs
  background: BackgroundRef;
  vocabIds: string[];             // mots clés introduits / requis
  prerequisites?: SceneId[];      // dialogues à compléter avant
  rewardXp: number;
};
```

### 2.5 Quiz Engine V2

`packages/core/src/quiz/`

**Architecture découplée** :

```ts
type QuizQuestion = 
  | ComprehensionQ          // V1 existant
  | WritingQ                // V1 existant
  | ListeningChoiceQ        // V2 nouveau
  | ListeningTranscriptQ    // V2 nouveau
  | MatchingQ               // V2 nouveau
  | ReorderSentenceQ        // V2 nouveau
  | FillBlankQ              // V2 nouveau
  | SituationQ              // V2 nouveau
  | ToneIdQ                 // V2 nouveau (tons)
  | ToneProductionQ;        // V2.5 (reconnaissance vocale)

type QuizSession = {
  id: string;
  source: 'lesson' | 'review' | 'survival' | 'travel-mode';
  questions: QuizQuestion[];
  config: {
    allowSkip: boolean;
    showHints: boolean;
    feedbackMode: 'immediate' | 'end-of-session';
    livesEnabled: boolean;       // mode survival
  };
  state: QuizState;
};
```

**Chaque question type fournit** :

```ts
interface QuizModule<Q extends QuizQuestion> {
  // Génération à partir du vocabulaire/contenu
  generate(opts: GenerateOpts): Q[];
  
  // Composant React pour render
  Component: React.FC<{ question: Q; onAnswer: (a: Answer) => void }>;
  
  // Évaluation
  evaluate(question: Q, answer: Answer): EvalResult;
}
```

**Types détaillés** :

| Type | Input | Output | Skill ciblée |
|------|-------|--------|-------------|
| `ComprehensionQ` | mot/phrase + 3–4 options | choice | reconnaissance lecture |
| `WritingQ` | translation + canvas | stroke score 0-100 | écriture |
| `ListeningChoiceQ` | audio + 3–4 options visuelles | choice | écoute |
| `ListeningTranscriptQ` | audio + champ texte | pinyin/hanzi match | écoute fine |
| `MatchingQ` | 4–6 paires à connecter | paires complètes | association |
| `ReorderSentenceQ` | mots dispersés | ordre correct | grammaire implicite |
| `FillBlankQ` | phrase avec ___ + options | choice | contexte |
| `SituationQ` | scène + question + 3 options | choice | pragmatique |
| `ToneIdQ` | audio | choix 1/2/3/4/5 | tons |
| `ToneProductionQ` | hanzi cible + micro | score prononciation | production orale (V2.5) |

### 2.6 Survival Challenge

Un mode rapide, time-pressured, focalisé sur un contexte.

```ts
type SurvivalChallenge = {
  id: string;
  scenario: 'taxi' | 'restaurant' | 'station' | 'emergency' | 'shop' | 'hotel';
  durationSec: number;          // ex: 90s
  questionCount: number;
  lives: number;                 // ex: 3
  questionTypes: QuizQuestionKind[];
  passThreshold: number;        // %
  rewardXp: number;
  badge?: AchievementId;
};
```

### 2.7 Travel Mode

`packages/core/src/travel/`

```ts
type TravelPlan = {
  id: string;
  destination: City;
  durationDays: number;
  startDate?: string;
  intent: TravelIntent[];        // ['food', 'shopping', 'business', 'culture', 'nightlife']
  pace: 'relaxed' | 'standard' | 'intensive';
  
  // Généré côté client (deterministic) à partir du profil
  curriculum: {
    week: number;
    day: number;
    units: TravelUnit[];          // ce qu'il faut faire ce jour
  }[];
  
  prioritizedVocab: string[];     // word IDs ordonnés
  prioritizedScenes: SceneId[];   // dialogues en priorité
};

type TravelUnit =
  | { kind: 'lesson'; lessonId: string }
  | { kind: 'dialogue'; sceneId: SceneId }
  | { kind: 'survival'; challengeId: string }
  | { kind: 'culture'; cardId: string }
  | { kind: 'review'; targetCardCount: number };
```

Génération : algorithme déterministe, pas d'IA. Pondère vocab et scènes par `intent`, `durationDays`, `destination`. Pré-build d'un curriculum réaliste sur 2–4 semaines avant le voyage.

### 2.8 Gamification

`packages/core/src/gamification/`

```ts
type Achievement = {
  id: string;
  category: 'words' | 'streak' | 'writing' | 'tones' | 'dialogues' | 'travel' | 'meta';
  title: string;
  description: string;
  icon: string;
  tone: 'bronze' | 'silver' | 'gold' | 'jade' | 'cinnabar';
  condition: AchievementCondition;
  hidden?: boolean;             // surprise unlock
  xpReward: number;
};

type AchievementCondition =
  | { kind: 'wordsLearned'; threshold: number }
  | { kind: 'streakDays'; threshold: number }
  | { kind: 'charactersWritten'; threshold: number }
  | { kind: 'perfectLesson'; lessonId?: string }   // 100% sans erreur
  | { kind: 'scenarioCompleted'; sceneId: SceneId }
  | { kind: 'survivalCleared'; challengeId: string }
  | { kind: 'travelPackComplete'; pack: TravelPack }
  | { kind: 'combo'; conditions: AchievementCondition[] };

type DailyQuest = {
  id: string;
  date: string;                  // YYYY-MM-DD local
  title: string;
  description: string;
  target: number;
  progress: number;
  reward: { xp: number; achievementId?: string };
  expiresAt: string;
};
```

**Quêtes générées** : 3 par jour, déterministiquement à partir de l'état du user (progrès récent, faiblesses, scènes en cours).

### 2.9 Learning Path

`packages/content/src/paths/`

Une roadmap visuelle :

```ts
type LearningPath = {
  id: string;
  title: string;                   // "Survie voyageur" | "HSK 1 complet" | "Foodie en Chine"
  description: string;
  hero: string;                    // illustration / background
  estimatedHours: number;
  chapters: PathChapter[];
};

type PathChapter = {
  id: string;
  title: string;                   // "Aéroport et arrivée"
  icon: string;
  units: PathUnit[];               // suite ordonnée
};

type PathUnit =
  | { kind: 'lesson'; lessonId: string; required: boolean }
  | { kind: 'dialogue'; sceneId: SceneId; required: boolean }
  | { kind: 'survival'; challengeId: string; required: boolean }
  | { kind: 'milestone'; title: string; condition: AchievementCondition };
```

**Paths cibles V2** :

1. **Survie voyageur** (la default) : 8 chapitres × ~5 unités
2. **HSK 1 complet** : 12 chapitres alignés HSK officiel
3. **Foodie en Chine** : focus restaurant, marché, livraison, spécialités régionales
4. **Business trip** : présentations, cartes de visite, WeChat pro
5. **Étudiant en échange** : campus, colocation, sorties

### 2.10 Analytics & Insights

`packages/core/src/insights/`

Client-side only.

```ts
type LearningInsights = {
  heatmap: { date: string; minutesActive: number; xpEarned: number }[];  // 12 mois glissants
  weakWords: { wordId: string; failureRate: number; lastSeen: string }[];
  weakCharacters: { hanzi: string; avgScore: number; attempts: number }[];
  toneAccuracy: Record<1 | 2 | 3 | 4 | 5, { correct: number; total: number }>;
  hskProgress: { level: 1 | 2 | 3; learned: number; total: number };
  timeOfDay: Record<'morning' | 'afternoon' | 'evening' | 'night', number>;
  retentionForecast: { dueIn7d: number; dueIn30d: number };
};
```

Calculé à la demande à partir d'IndexedDB. Pas de stockage redondant.

---

## 3. Architecture technique

### 3.1 Évolution des packages

```
packages/
  content/                                 (existant, fortement étendu)
    src/
      vocab/                              centaines de mots, segmentés par fichier
        hsk1/                             (déjà partiel)
        hsk2/                             nouveau
        travel/                           nouveau, hors-HSK
        index.ts                          agrégateur typé
      dialogues/
        stories/*.ink                     nouveau format (compilé au build)
        compiled/*.json                   sortie compile-time inkjs
      characters/                         nouveau
      paths/                              nouveau
      culture/                            étendu (50+ cartes)
      writing/
        hsk1.ts (existant)
        hsk2.ts (nouveau)
        components.ts (radicaux + composants)
  
  core/                                    (existant, étendu)
    src/
      srs/                                (existant)
      storage/                            (existant)
      progression/                        (étendu : achievements, quêtes)
      profile/                            (étendu : travel plan, prefs nouvelles)
      audio/                              (étendu : cache pré-enregistré, voix multiples)
      writing/                            (existant, enrichi statistiques)
      pinyin/                             (existant)
      quiz/                               nouveau : engine + modules par type
        engine.ts
        types.ts
        modules/
          comprehension.ts
          writing.ts
          listening-choice.ts
          listening-transcript.ts
          matching.ts
          reorder.ts
          fill-blank.ts
          situation.ts
          tone-id.ts
      gamification/                       nouveau
        achievements.ts
        quests.ts
        milestones.ts
      travel/                             nouveau
        planner.ts
        curriculum.ts
      insights/                           nouveau
        compute.ts
        heatmap.ts
  
  ui/                                      (existant, étendu)
    src/
      tokens.ts                           (déjà bon, ajout `--tone-N` pour les 4 tons)
      mascot/                             (existant)
      characters/                         nouveau : composant générique <CharacterPortrait/>
      primitives/                         (existant, ajout : Toast, Sheet, AvatarStack)
      illustrations/                      nouveau : backgrounds scènes
  
  validation/                              nouveau (V2.5 facultatif)
    src/
      content-schema.ts                   validation Zod du contenu au build
```

### 3.2 Stores Zustand additionnels

```ts
// Existants
useProfile      // étendu : travelPlan, prefsCompact, prefsCalmAggressive
useProgression  // étendu : dailyQuests, achievements unlocked details

// Nouveaux
useQuizSession  // session de quiz courante (in-memory, pas persisté)
useTravelPlan   // plan voyage courant
useInsights     // cache des insights calculés (TTL 24h)
useCharacters   // metadata des personnages chargés (cache fichier)
```

### 3.3 Content pipeline

Au build (`pnpm build` au sein de `packages/content`) :

1. Compile les `.ink` → `.json` via `inkjs/compiler` (script Node)
2. Valide chaque dataset contre un schéma Zod (cohérence, IDs uniques, references valides)
3. Génère un manifest typé `content.manifest.ts` (counts, indexes)
4. Précompute des index :
   - vocab par catégorie
   - vocab par HSK level
   - characters → scenes
   - paths → ordered units

Le runtime importe juste des données validées.

### 3.4 Audio assets

V2 introduit des **assets audio pré-enregistrés** (natif zh-CN, voix variées).

- Stockage : `apps/web/public/audio/{vocabId}.opus` (Opus encoding, ~30KB/mot)
- Fallback runtime : `SpeechSynthesis` navigateur (V1)
- Cache via Service Worker (`audio/*` strategy: cache-first)
- Source initiale : TTS premium offline-batch (un script Node qui appelle un provider zh-CN, puis on commit les `.opus`)
- Voix par personnage : `voiceProfile` mappe à un dossier (`audio/yuan/*`, `audio/liu/*`)

### 3.5 Internationalisation

V1 ne supporte que le français (UI) + chinois (contenu enseigné).

V2 garde le français. **Pas d'i18n** de l'UI maintenant (out of scope, mais structure prête).

---

## 4. Quiz Engine V2 — Détail

### 4.1 Flow d'une session

```
Source (lesson | review | survival | travel)
  ↓
Question Selector
  - Charge candidats (vocab, scenes, characters dus)
  - Applique stratégie (interleaved | focused | adaptive)
  - Génère N questions via modules de types pertinents
  ↓
Session State Machine
  - active → answering → feedback → next | end
  ↓
Per-Answer Feedback
  - immediate (default) : explication + audio + mascotte mood
  - end-of-session : récap visuel
  ↓
Session End
  - persist : SRS updates, XP, quest progress, achievements check
  - render : Result Screen avec stats, vocab maîtrisé, suggestions
```

### 4.2 Stratégies de sélection

```ts
type SelectionStrategy =
  | 'lesson-fixed'      // questions issues du vocab de la leçon
  | 'srs-due'           // cartes dues (review mode)
  | 'weakness-focus'    // mots où failureRate > 50%
  | 'interleaved-mix'   // mélange types/catégories (effet pédago prouvé)
  | 'travel-priority'   // mots du plan voyage en cours
  | 'survival-rush';    // courte fenêtre, types rapides
```

### 4.3 Génération adaptive

Difficulté ajustée par session selon historique :

- Erreur récente sur un mot → ce mot a + de chance d'apparaître
- Maîtrise stable → introduction de nouveaux distracteurs (`similarTo`)
- Type `WritingQ` filtré sur hanzis avec lastScore < 70 quand possible

---

## 5. Migration V1 → V2

### 5.1 Compatibilité données

- Profil V1 et progression V1 : **chargés tels quels**, complétés en defaults V2
- SRS cards : **inchangées**, FSRS-4.5 compatible
- Dialogues V1 (format TS) : convertis en `.ink` (script de migration ponctuel)
- Vocab V1 : enrichi en place (ajout `hsk`, `tonePattern`, etc.) avec valeurs sensibles par défaut

### 5.2 Pas de breaking change runtime

L'utilisateur V1 met à jour, voit :
- Nouveau Home (carte quêtes, achievements unlocked depuis l'historique rétroactivement)
- Path view proposée mais vue liste toujours accessible
- Nouveaux personnages apparaissent dans les nouveaux dialogues, Mei reste partout

### 5.3 Feature flags pas nécessaires

Au vu de l'audience (auteur + tests perso), pas besoin de feature flags : déploiements directs branche par branche, mergés quand stables.

---

## 6. Performance et offline

Objectifs V2 :

- **Taille du bundle initial** : < 250KB gzip (V1 est à ~180KB)
- **TTI mobile 3G** : < 2.5s
- **Audio pré-enregistré** : lazy-load par leçon, preload des 50 mots les plus probables
- **Service Worker** : étendu pour cacher
  - app shell (déjà fait)
  - audio des leçons consultées
  - `content.manifest.ts` (long TTL, revalidate)

Stratégies code-splitting :

- Routes Next.js déjà segmentées
- `quiz/modules/*` lazy-loadés par type
- `dialogues/compiled/*.json` lazy-loadés par scène
- `characters/portraits/*` lazy via dynamic import

---

## 7. Scalabilité future

Cette architecture supporte sans refonte :

- **V3 (voix)** : `ToneProductionQ` déjà modélisé, manque le module micro
- **V3 (HSK 2 complet)** : juste plus de contenu dans la pipeline existante
- **V4 (IA)** : un `aiSuggest()` peut injecter des `TravelUnit` ou `DailyQuest` sans toucher le runtime
- **V5+ (cantonais, japonais)** : `Word.language` field à ajouter, le reste est neutre

---

## 8. Tests (V2.5+)

V2 n'a toujours pas de tests automatisés (priorité contenu et UX). À introduire en V2.5 :

- **Vitest** : tests unitaires des modules quiz, planner travel, achievements
- **Playwright** : E2E smoke des 5 flows critiques (onboarding, leçon, dialogue, review, writing)
- **Schéma validation** : Zod en build-time, exécuté sur chaque PR via CI

---

## 9. Plan de livraison par branche

Découpage pensé pour des PRs ciblées, mergables indépendamment :

| Branche | Scope | Dépendances |
|---------|-------|-------------|
| `feat/v2-content-expansion` | Vocab étendu (200+ mots), HSK1 complet, 20+ cartes culture, types enrichis | aucune |
| `feat/v2-quiz-engine` | Quiz engine V2, 5 nouveaux types de questions | `content-expansion` (besoin de plus de vocab) |
| `feat/v2-characters` | Personnages, portraits, voix multiples | aucune |
| `feat/v2-dialogues-ink` | Migration inkjs, 5 nouveaux scénarios | `characters` |
| `feat/v2-writing-upgrade` | Stats écriture, challenges, composants caractères | aucune |
| `feat/v2-gamification` | Achievements, daily quests, milestones | `content-expansion` |
| `feat/v2-travel-mode` | Travel planner, curriculum | `gamification`, `quiz-engine` |
| `feat/v2-navigation` | Dashboard refondu, paths, compact mode | `gamification` |
| `feat/v2-audio` | Assets pré-enregistrés, voix multiples | `characters` |
| `feat/v2-insights` | Heatmap, weak words/chars, hsk progress | `content-expansion` |

Pas tous obligatoires d'un coup. Ordre suggéré : content-expansion → quiz-engine → characters → dialogues → gamification → navigation → writing-upgrade → travel-mode → insights → audio.

---

## 10. Décisions ouvertes

À trancher au fil de l'implémentation :

- [ ] **Choix du provider TTS premium** pour les assets pré-enregistrés (Azure, ElevenLabs, Open Source ?)
- [ ] **Format des portraits** : SVG vectoriel (léger, animable Framer) vs Rive (plus lourd, plus riche)
- [ ] **Réintroduire un test framework dès V2 ou attendre V2.5** ? — recommandation : Vitest sur quiz engine dès V2
- [ ] **Path visuel** : route en serpent (Duolingo) vs grid de chapitres (HelloChinese) — A/B sur soi-même
- [ ] **Compact mode** : toggle global ou contextuel (auto en révisions par ex) ?
- [ ] **Notifs push** : Web Push API installable ou rester sur in-app uniquement ?
