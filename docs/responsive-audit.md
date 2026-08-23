# Audit QA responsive

Phase de QA déclenchée après reproduction de bugs sur device physique
(OnePlus Nord 3). Les tests précédents, menés à hauteur fixe 812px, avaient
manqué des cas sur viewports courts et étroits.

## Matrice testée

Mesures programmatiques (`scrollHeight`/`clientHeight`, `scrollWidth`,
détection d'éléments dépassant le viewport, position des CTA) sur :

| Viewport | Dimensions | Usage |
|---|---|---|
| iPhone SE | 375 × 667 | mobile court (cas le plus tendu) |
| Galaxy S22 | 360 × 780 | mobile étroit |
| OnePlus Nord 3 / Pixel 7 | 412 × 915 | mobile long |
| Mobile paysage | 915 × 412 | hauteur très réduite |
| iPad portrait | 768 × 1024 | tablette |
| Desktop | 1280 × 800 | desktop standard |
| Ultrawide | 1920 × 1080 | grand écran |

Chaque cas vérifié sur les thèmes light, dark et calm.

## Bugs trouvés

### 1. `/learn/writing` — filtres masqués sous les cartes (critique)

Le `TabsList` (filtres de groupes de caractères) héritait de la classe
shadcn `h-10` (hauteur fixe 40px). Avec sept filtres qui passent à la ligne
sur mobile, le contenu réel mesure environ 120px : les chips des lignes 2 et 3
débordaient hors de la boîte de 40px, et la grille de cartes, positionnée
juste après cette boîte, se superposait visuellement aux filtres débordants.

Mesuré à 375px : `tabListHeight` 40, chips de y494 à y598, première carte à
y542 → recouvrement des deux dernières lignes de filtres.

**Cause** : hauteur figée incompatible avec un `flex-wrap`.
**Correction** : `h-auto` sur le `TabsList` pour qu'il grandisse avec ses
lignes ; la grille de cartes flue alors après les filtres. Vérifié :
`tabListHeight` 120, première carte à y622, plus aucun recouvrement.

### 2. `/learn/writing/[hanzi]` — scroll bloqué, bouton Challenge hors écran (critique)

Sur viewport court (iPhone SE 667px), le contenu de la page dépasse la
hauteur d'écran. La page était techniquement scrollable, mais le canvas
d'écriture portait `touch-action: none` en permanence (nécessaire pour que
hanzi-writer capture le tracé). Le canvas occupant l'essentiel du viewport,
tout swipe vertical dessus était absorbé sans scroller la page : le bouton
Challenge, situé sous le canvas, restait inatteignable.

**Cause** : `touch-action: none` appliqué en continu, y compris hors tracé.
**Correction** : `touch-action` piloté par un état `quizActive`. En mode
study (consultation), le canvas est en `touch-pan-y` : le swipe vertical
scrolle la page. Pendant un tracé actif (trace/challenge), il repasse en
`touch-none` pour capter le dessin. En complément, la taille du canvas est
désormais calculée depuis la largeur du viewport (et non figée à 260px),
ce qui évite qu'il sature les petits écrans.

## Points vérifiés sans anomalie

- Aucun overflow horizontal sur aucun viewport de la matrice.
- Aucun élément ne dépasse le bord droit du viewport.
- Pages catalogue (`home`, `lessons`, `dialogues`, `culture`, `profile`,
  `learn/writing`) : scroll vertical fonctionnel, dernier contenu dégagé de
  la tab bar.
- Pages runner (immersives) : plein écran sans tab bar, CTA atteignable.
- Mobile paysage : pages hautes mais scroll fonctionnel.
- iPad / desktop / ultrawide : layout sidebar, contenu plafonné à 1024px de
  large pour la lisibilité — choix délibéré, ce n'est pas un bug.

## Conclusion

L'application est saine sur l'ensemble de la matrice hors les deux bugs
ci-dessus, tous deux corrigés à la racine (pas de contournement cosmétique).
