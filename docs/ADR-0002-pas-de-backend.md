# ADR 0002 — Pas de backend en V1

## Contexte

L'idée évidente serait d'ajouter Supabase ou Firebase pour les comptes, la sync entre appareils, les classements. Mais c'est aussi : un système d'auth, une page de login, des règles RLS, un coût hébergement, et surtout une friction d'entrée.

## Décision

Aucun backend. Tout vit dans IndexedDB sur l'appareil. Export/import JSON pour migrer ou sauvegarder.

## Conséquences

- ✅ Premier lancement < 1 seconde, aucune friction. L'utilisateur ouvre, clique « C'est parti », commence.
- ✅ Zéro coût d'infra.
- ✅ Conformité RGPD triviale : on ne collecte rien.
- ⚠️ Pas de sync multi-appareils — l'utilisateur exporte / importe manuellement.
- ⚠️ Si l'utilisateur efface le cache du navigateur, il perd sa progression. C'est explicité dans `/profile`.

## Quand reconsidérer

- Quand on dépasse 1000 utilisateurs actifs réguliers qui demandent la sync.
- Quand on lance la V4 (IA conversationnelle) qui appellera un backend de toute façon.
- Pas avant.
