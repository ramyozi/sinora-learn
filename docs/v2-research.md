# Sinora Learn V2 — Recherche comparative

> Benchmark des plateformes de référence pour informer les décisions UX, pédagogiques et de gamification de la V2.
> Date : mai 2026.

## Méthodologie

Cible : un voyageur adulte francophone qui veut survivre puis profiter d'un voyage en Chine, sans passer par les manuels HSK scolaires.

Critères évalués (notes 1–5, perspective utilisateur Sinora) :

1. **UX et navigation** — friction, clarté, densité
2. **Gamification** — boucles de motivation, addiction saine vs prédatrice
3. **Pédagogie** — qualité du contenu, progression, rétention long terme
4. **Immersion** — personnages, scénarios, contexte culturel
5. **Onboarding** — premier contact, customisation
6. **Retention loops** — daily goals, rappels, social

Sources : usage personnel, App Store reviews croisées, posts r/ChineseLanguage et r/Anki, articles UX (NN/g, Mobbin).

---

## 1. Duolingo

> La référence en gamification grand public. ~500M utilisateurs.

| Axe | Note | Observations |
|-----|------|-------------|
| UX | 4 | Très lisible, courbe d'apprentissage nulle. Mais pop-ups intrusifs, dark patterns sur les abos. |
| Gamification | 5 | XP, league, streak, freeze, héros quotidien, super offers — boucle multi-couches. |
| Pédagogie | 2 | Mandarin médiocre : pas d'écriture sérieuse, pinyin parfois faux, peu de contexte. |
| Immersion | 2 | Personnages mignons mais déconnectés du voyage. Pas de scénarios. |
| Onboarding | 5 | Mascotte Duo, choix langue/raison/niveau en < 1 min. Test de placement. |
| Retention | 5 | Notifs agressives, FOMO (streak), league sociale. Pull-to-refresh content. |

**À reprendre** :
- Boucle "leçon → couronne → progression unité"
- Mascotte qui réagit émotionnellement aux résultats
- Streak freeze (1 absence pardonnée / semaine)
- Heart system **inversé** : pas de pénalité, mais bonus si zéro erreur

**À éviter** :
- Notifs guilt-tripping ("Duo is crying")
- Abos opportunistes après échec
- Granularité d'XP trop fine (XP par tap)
- Mascotte qui parle à la place de l'utilisateur

---

## 2. HelloChinese

> Concurrent direct, focalisé mandarin. Note App Store 4.8.

| Axe | Note | Observations |
|-----|------|-------------|
| UX | 4 | Plus dense que Duolingo, navigation par leçon claire. |
| Gamification | 3 | Plus sobre : XP + niveaux + petites quêtes. Pas d'addiction prédatrice. |
| Pédagogie | 5 | Excellent : tons enseignés explicitement, traçage caractère intégré, dialogues audio natifs. |
| Immersion | 4 | Mini-dialogues animés, contexte (restaurant, taxi, etc.). Pas de personnages récurrents fort. |
| Onboarding | 3 | Standard, choix niveau. Manque de personnalisation voyage. |
| Retention | 3 | Notifs présentes mais moins agressives. Pas de league. |

**À reprendre** :
- Drill de tons (4 tons + ton neutre) avant tout dialogue
- Speech recognition pour la prononciation par mot
- Course "Survival Chinese" séparée du HSK — exactement la philosophie Sinora
- Affichage des composants/radicaux d'un caractère après tracing

**À éviter** :
- UI un peu datée (cards trop épaisses, animations rigides)
- Mode hors-ligne limité
- Pas de continuité narrative entre dialogues

---

## 3. LingoDeer

> Premium mandarin/japonais/coréen. Approche manuel modernisé.

| Axe | Note | Observations |
|-----|------|-------------|
| UX | 3 | Très structurée mais un peu froide. Beaucoup de menus. |
| Gamification | 2 | Faible. XP mais peu de feedback émotionnel. |
| Pédagogie | 5 | Grammaire expliquée, vocabulaire thématique riche, audio natif systématique. |
| Immersion | 2 | Très scolaire, peu de contexte voyage. |
| Onboarding | 3 | Sobre, niveau test optionnel. |
| Retention | 2 | Faible : pas de pression sociale, pas de streak agressif. |

**À reprendre** :
- Explication grammaticale optionnelle ("Why?" tap to expand) — Sinora reste contextuel, mais expansion à la demande
- Audio toujours présent et de qualité (femme et homme)
- Stories courtes après chaque module

**À éviter** :
- Densité d'écran trop forte, abus de tableaux
- Pas de personnage incarné

---

## 4. SuperChinese

> App chinoise pour apprendre le chinois. Très "métier".

| Axe | Note | Observations |
|-----|------|-------------|
| UX | 3 | Dense. Beaucoup de fonctionnalités empilées. |
| Gamification | 3 | XP, médailles, classement (que l'on veut éviter). |
| Pédagogie | 5 | Excellente progression HSK1→HSK6, IA évalue prononciation phrase par phrase. |
| Immersion | 4 | Personnages récurrents (Yoyo, etc.), scènes animées 2D. |
| Onboarding | 4 | Test de niveau placement réel. |
| Retention | 4 | Notifs raisonnables, plan jour par jour. |

**À reprendre** :
- Personnages récurrents avec voix propres (Yoyo le héros, ami du protagoniste)
- Scènes animées dialogue (storyboard 4–6 panels)
- Évaluation phrase complète (pas que mot)
- Plan quotidien généré : "Aujourd'hui : 10 min lecture + 5 min écriture + 5 min écoute"

**À éviter** :
- Leaderboard global
- Surcharge cognitive première utilisation
- Trop dépendant du serveur (offline limité)

---

## 5. Pleco

> Le dictionnaire de référence. Pas un outil d'apprentissage primaire.

| Axe | Note | Observations |
|-----|------|-------------|
| UX | 3 | Puissant mais datée, courbe d'apprentissage forte. |
| Gamification | 1 | Aucune. C'est un outil pro. |
| Pédagogie | 5 | Dictionnaire le plus complet existant. OCR, handwriting, flashcards SRS. |
| Immersion | 1 | Zéro. C'est un outil de référence. |
| Onboarding | 2 | Aucun, on tombe directement dans le dictionnaire. |
| Retention | 2 | Faible côté apprentissage ; fort côté usage utilitaire. |

**À reprendre** :
- OCR : photographier un menu et obtenir traduction + audio (V3+)
- Handwriting recognition pour valider tracing
- Flashcards SRS avec custom decks (déjà couvert par FSRS)
- Mode dictionnaire intégré (long press d'un mot → fiche complète)

**À éviter** :
- UI brute, pas de chaleur
- Surcharge de fonctionnalités

---

## 6. Anki

> Référence absolue du SRS. Communauté hardcore.

| Axe | Note | Observations |
|-----|------|-------------|
| UX | 1 | Hostile. Configuration sans fin. |
| Gamification | 1 | Aucune. C'est un outil. |
| Pédagogie | 5 | Algorithme SM-2/FSRS, decks communautaires illimités. |
| Immersion | 1 | Zéro. |
| Onboarding | 1 | Repoussant. |
| Retention | 5 | Pour les utilisateurs qui ont passé la barrière : retention décennale. |

**À reprendre** :
- Algorithme FSRS (déjà en place via ts-fsrs)
- Export/import de decks (déjà partiellement implémenté)
- Configuration fine pour les power-users (paramètres `again/hard/good/easy`)
- Statistiques détaillées (heatmap forecast, retention curve)

**À éviter** :
- Configuration exposée par défaut
- Verbiage technique (utiliser "Difficile" pas "Lapse")

---

## Analyse transversale

### UX & Navigation

**Modèle recommandé pour Sinora V2** : hybride Duolingo (clarté) + HelloChinese (densité utile).

- **Bottom tab bar** mobile (déjà en place) : Home, Apprendre, Dialogues, Réviser, Profil
- **Carte "Aujourd'hui"** sur Home : recommandation unique, focus
- **Path view** style Duolingo pour les leçons par catégorie (route serpentée), mais pas obligatoire — proposer aussi une vue liste pour les power-users
- **Compact mode** (toggle profil) : densité augmentée, animations réduites, idéal métro/train

### Gamification

**Boucle Sinora V2** :

```
Action → XP immédiat (+5/+10) → progress bar leçon → leçon terminée → 
  couronne catégorie → unlock prochain niveau de la catégorie → 
  streak journalier + statistiques hebdo → achievement
```

Couches à ajouter :

- **Achievements** (50+) : par catégorie, par chiffre rond, par comportement (ex: "Réviser 7 jours d'affilée", "Tracer 100 caractères", "Compléter le pack Aéroport")
- **Quêtes quotidiennes** (3 cartes sur Home) : "Réviser 10 cartes", "Compléter une leçon nouvelle", "Tracer 5 caractères"
- **Quêtes hebdomadaires** : "Compléter le pack Restaurant cette semaine"
- **Streak freeze** (gagné tous les 7 jours actifs) : 1 absence pardonnée
- **Milestones visuels** : 100 mots, 500 mots, 1000 mots → célébration spéciale + fond Mei animé
- **Pas de leaderboard public** (philosophie maison)

### Pédagogie

**Principes V2** :

1. **Contexte avant grammaire** — chaque leçon démarre par une scène réaliste ("Tu es à la sortie 7 de Wangfujing, un chauffeur t'aborde…")
2. **Spaced + interleaved** — mélanger les types de quiz dans une même session (compréhension + écoute + tracing)
3. **Output forcé** — l'utilisateur doit produire (taper, tracer, choisir) avant de voir la réponse
4. **Tons enseignés explicitement** — drill de tons en module dédié (carence V1)
5. **Progression HSK explicite** — afficher "Vous avez maîtrisé X/150 mots HSK1"
6. **Voyage prioritaire** — un voyageur qui ne fait pas le HSK doit pouvoir activer "Survival mode" et progresser par scénarios (aéroport → métro → hôtel → restaurant)

### Immersion

**Personnages V2** : 5 à 7 récurrents (voir architecture).

- **Mei** : mentor principal, déjà existante (panda mascotte)
- **Yuán** (袁) : ami voyageur expérimenté, encourageant, base Pékin
- **Mme Liu** (刘) : tenancière maison de thé, polie, formelle (Shanghai)
- **Wang Shifu** (王师傅) : chauffeur de taxi rugueux mais bienveillant
- **Anna** : étudiante française en échange à Shanghai (perspective miroir)
- **M. Chen** (陈先生) : commerçant marché, négocie dur
- **Xiaoming** (小明) : enfant croisé dans un parc, vocabulaire simple

Chaque personnage :
- Portrait stylisé (illustration vectorielle ou Rive)
- 2–4 humeurs (neutre, content, surpris, frustré)
- Manière de parler distinctive (Wang Shifu utilise du vocabulaire informel, Mme Liu très formel)
- Scénarios où il apparaît (lié à `appearsIn: SceneId[]`)

### Onboarding

V1 déjà bon (8 étapes). V2 ajoute :

- **Test de placement optionnel** (3 min, 10 questions adaptatives) → propose un parcours
- **Sélection ville cible** → influence vocab prioritaire (Shanghai vs Pékin vs Chengdu = différents accents, contextes)
- **Sélection durée voyage** (déjà partiellement présent) → influence Travel Mode
- **Sélection raison voyage** (tourisme, business, études, famille, anime/culture) → influence ton dialogues

### Retention loops

| Loop | Mécanisme | Fréquence |
|------|-----------|-----------|
| **Daily quest** | 3 quêtes affichées sur Home | Reset 00:00 local |
| **Streak** | Compteur + freeze gagné | Quotidien |
| **Notif soft** | Push opt-in, 1/jour max, ton chaleureux ("Mei t'attend pour 5 min") | Quotidien |
| **Weekly recap** | Carte récap dimanche soir : "Cette semaine tu as appris X mots, tracé Y caractères" | Hebdo |
| **Milestone** | Animation full screen Mei en mode `cheer` | Événementiel |
| **Comeback** | Si 7+ jours d'absence, Home affiche un parcours "Reprise douce" (3 leçons légères) | Conditionnel |

---

## Synthèse des décisions V2

| Décision | Justification | Inspiré de |
|----------|--------------|-----------|
| Garder le ton chaleureux (pas guilt) | Différenciateur vs Duolingo | — |
| Ajouter achievements + quêtes quotidiennes | Retention prouvée multi-app | Duolingo, SuperChinese |
| Personnages récurrents 5–7 | Engagement émotionnel | SuperChinese, HelloChinese |
| Drill de tons explicite | Carence V1 critique | HelloChinese |
| Reconnaissance vocale (V2.5) | Différenciateur, output forcé | HelloChinese, SuperChinese |
| Mode voyage (destination + durée) | Cœur de notre proposition | — (original) |
| Path visuel + vue liste | Préférence utilisateur variable | Duolingo (path), Anki (liste) |
| Stats détaillées dans profil | Power-users | Anki |
| Pas de leaderboard | Philosophie maison | — |
| OCR menu | V3+, signature feature | Pleco |
| Compact mode | Mobile dense | LingoDeer (inverse) |

---

## Ce que Sinora doit faire mieux que tous

1. **Voyage > scolaire** — c'est notre angle, aucun concurrent ne le pose aussi clairement
2. **Émotionnel sans culpabilité** — Duolingo a perdu ce terrain
3. **Calm mode** — unique, à valoriser fort
4. **Tracé + tons + audio natif + dialogues** dans une seule app cohérente, mobile-first et belle
5. **Personnages crédibles** — pas mignons-pour-être-mignons, mais utiles (un commerçant qui négocie vraiment)

---

## Sources

- Duolingo public design docs (design.duolingo.com)
- HelloChinese App Store reviews + Reddit r/ChineseLanguage threads
- "How Duolingo became a unicorn" Lenny's Newsletter (2024)
- Pleco forum power-user threads
- NN/g articles : "Gamification in Learning Apps" (2024)
- Personal usage logs (auteur, 2025–2026)
