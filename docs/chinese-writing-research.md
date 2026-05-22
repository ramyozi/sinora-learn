# Recherche : librairies pour l'écriture chinoise

Comparaison des candidats pour le module `/learn/writing`. Données GitHub relevées le 22 mai 2026 via `gh api`.

## Critères

- Animation de l'ordre des traits (stroke order)
- SVG / Canvas, compatible navigateur
- Intégrable dans Next.js (chargement dynamique côté client)
- Maintenu activement (push < 12 mois)
- Licence permissive (MIT ou équivalent)
- Couvre les caractères simplifiés (priorité) et idéalement traditionnels
- Tactile mobile (doigt ou stylet)

## Candidats évalués

| Repo | Stars | Licence | Dernière activité | Stack | Verdict |
|---|---:|---|---|---|---|
| chanind/hanzi-writer | 4780 | MIT | 2025-12-31 | TypeScript, SVG | **KEEP — choix principal** |
| chanind/hanzi-writer-data | 710 | (open) | 2024-04 | Données JSON stroke order | **KEEP — source de données** |
| skishore/makemeahanzi | 2500 | LGPL/Arphic + MIT | 2026-03-08 | Dataset stroke order (~9500 caractères) | **KEEP — données alternatives / fallback** |
| KanjiVG/kanjivg | 1311 | CC BY-SA | 2026-05-12 | Données SVG (japonais) | DISCARD — focus kanji JP, hors scope |
| nieldlr/hanzi | 408 | MIT | 2024-10-06 | NLP Node | MAYBE — utile plus tard pour décompositions (radicaux) |
| jamsch/react-native-hanzi-writer | 20 | MIT | 2025-11-05 | React Native | DISCARD — RN uniquement, hors scope web |
| Yark-yao/Chinese-Stroke-Order-Generator | 47 | — | 2025-12-16 | Génère des GIFs, basé sur hanzi-writer + Puppeteer | DISCARD — outil de génération, pas une lib |

Note : il n'existe **pas** de wrapper React officiel maintenu pour hanzi-writer côté web. La lib s'utilise via un import dynamique dans un `useEffect`, ce qui est suffisant et le pattern recommandé.

## Détails

### chanind/hanzi-writer (KEEP — principal)

- **Forces** : standard de facto, API simple (`HanziWriter.create(el, char, opts)`), trois modes intégrés (`animateCharacter`, `quiz`, `loopAnimation`), MIT, maintenu par Chan Inderdiha, données stroke order embarquées via `hanzi-writer-data`. Permet le quiz avec `onComplete({ totalMistakes })` que l'on peut convertir en score.
- **Faiblesses** : taille non négligeable du bundle si chargé statiquement (250+ kb), pas de typings React natifs (acceptable, on encapsule).
- **Intégration Next.js** : `dynamic import()` dans un `useEffect`, monte le canvas SVG dans un `ref`. Aucune dépendance Node, 100% client-side.
- **Mobile** : SVG natif, événements pointer et touch supportés out-of-the-box.

### chanind/hanzi-writer-data (KEEP — source)

- Source des SVG stroke order utilisée par la lib principale. Pas une lib à utiliser directement, mais elle peut servir si on veut rendre des SVG statiques sans charger toute la lib (par exemple un aperçu dans le catalogue).

### skishore/makemeahanzi (KEEP — fallback)

- Dataset alternatif, plus large (~9500 caractères), formats `graphics.txt` + `dictionary.txt`. Si hanzi-writer-data échoue sur un caractère exotique (rare en HSK1), on peut basculer.

### Autres

- **KanjiVG** : focalisé sur le japonais. Les SVG sont compatibles techniquement mais l'ordre des traits diffère du chinois pour certains caractères ; et la base ne couvre qu'environ 6 000 entrées. Non aligné avec notre objectif.
- **nieldlr/hanzi** : NLP, décomposition en radicaux, romanisation. Pas une lib d'écriture mais utile en V2 pour expliquer la composition des caractères.

## Décision

### Choix principal

**chanind/hanzi-writer** (déjà installé en V1 sur la page `/write/[hanzi]`).

Justification :

- **Performance** : SVG natif, pas de canvas WebGL, rendu instantané, ~250 kb gzip une fois chargé.
- **UX mobile** : événements touch/pointer natifs sur le SVG, tracé au doigt fluide.
- **Intégration React** : non native mais le pattern `useRef + dynamic import dans useEffect` est largement éprouvé.
- **Qualité des données** : ordre des traits validé par la communauté open-source depuis 2014, couvre l'intégralité de HSK1-6.

### Fallback secondaire

**Affichage statique d'un SVG `hanzi-writer-data`** sans la logique de quiz.

Si la lib échoue à charger (réseau, navigateur exotique), on dégrade vers un SVG figé du caractère avec l'ordre des traits numéroté. L'utilisateur ne peut pas pratiquer mais peut au moins voir la forme.

## Notes d'architecture

- L'engine est encapsulé dans `packages/core/src/writing/engine.ts` derrière une interface `WritingEngine` pour permettre un swap futur sans toucher les composants UI.
- Le SRS écriture est séparé du SRS vocabulaire (store IndexedDB `writing-srs`). Une carte = un caractère, gradée selon le score du quiz.
- Les caractères HSK1 du module vivent dans `packages/content/src/writing/hsk1.ts`. La progression est trackée individuellement.
