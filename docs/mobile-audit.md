# Audit UX/UI mobile

Phase de stabilisation menée avant d'ajouter de nouvelles features. Tests
réalisés en viewport 375×812 (mobile) et 1280×800 (desktop), sur les trois
thèmes (light, dark, calm).

## Méthode

Pour chaque page : mesure de `scrollHeight` vs `clientHeight`, détection
d'overflow horizontal (`scrollWidth - clientWidth`), scan programmatique des
chevauchements (rect d'un titre intersecté par une carte), vérification que le
dernier CTA est dans le viewport et non masqué par la tab bar.

## Résultats

### Pages catalogue et standard

`home`, `lessons`, `dialogues`, `culture`, `profile`, `learn/writing`,
`onboarding` : scroll vertical fonctionnel, aucun overflow horizontal, aucun
chevauchement titre/carte, dernier contenu dégagé de la tab bar grâce au
`padding-bottom` de l'`AppShell`. Rien à corriger.

### Pages runner (bug confirmé)

`lessons/[slug]`, `dialogues/[slug]`, `learn/writing/[hanzi]`,
`learn/writing/review`, `review`, `write/[hanzi]` : ce sont des expériences
focalisées (leur propre bouton X de fermeture). Elles étaient pourtant
enveloppées dans l'`AppShell` standard, donc :

- la **tab bar mobile** (fixed, ~83px de haut, y 729→812) s'affichait par-dessus
  le contenu ;
- le **CTA principal** (« Commencer », « Continuer ») se retrouvait sous la tab
  bar, partiellement masqué et difficile à toucher ;
- l'`AppShell` ajoutait 88px de `padding-bottom` que le runner ne consommait
  pas, créant ~88px de scroll mort.

### Cause

L'`AppShell` appliquait sans distinction sidebar desktop + tab bar mobile +
wrapper `max-w-5xl` à toutes les routes du groupe `(app)`, y compris les
runners qui sont des plein-écran.

## Correction

`AppShell` distingue désormais les **routes immersives** (runners) des routes
de navigation. Une route immersive est rendue plein écran, sans sidebar ni tab
bar : le runner gère lui-même son layout (`min-h-[100dvh]`, safe-area, bouton
X). Préfixes immersifs : `/lessons/`, `/dialogues/`, `/learn/writing/`,
`/write/`, plus la route exacte `/review`.

Les catalogues (`/lessons`, `/dialogues`, `/learn/writing`) conservent la
navigation : seules leurs sous-routes sont immersives.

## Après correction

Runner en mobile : `scrollHeight === clientHeight` (plus de scroll mort), CTA
intégralement dans le viewport, zéro nav visible, zéro overflow horizontal.
Runner en desktop : colonne centrée `max-w-xl`, pas de sidebar. Catalogues :
navigation intacte (tab bar mobile, sidebar desktop). Validé sur les trois
thèmes.
