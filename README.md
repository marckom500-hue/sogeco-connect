# SOGECO Connect — Gestion multi-magasins, ville de Bafoussam

Prototype front-end (données fictives) pour démontrer à SOGECO la valeur
d'une plateforme de gestion de stock multi-magasins avec rôles, signature
électronique, traçabilité et un espace fournisseur intégré.

## Lancer le projet

```bash
npm run dev
```

`node_modules/` est déjà fourni (binaires Linux + Windows x64) : aucune
installation nécessaire. En cas de besoin : `npm install`.

Pour une build de production : `npm run build && npm run preview`.

## Rôles simulés (sélecteur dans la sidebar / menu mobile)

- **Directeur régional** — vue globale, CRUD magasins/magasiniers/
  fournisseurs, seuils d'alerte, signature électronique (canvas), journal
  d'audit exportable en PDF.
- **Magasinier** — restreint à son magasin, soumet des demandes
  d'approvisionnement/déstockage.
- **Fournisseur** — son propre espace : uniquement les bons de commande
  qui lui sont adressés, avec confirmation ou refus d'approvisionner.
  Chaque bon de commande est imprimable en PDF.

## Fonctionnalités clés de cette itération

- **Signature électronique** : canvas de signature manuscrite (pas une
  vraie intégration Campusign/e-Sign — volontairement simulée pour la démo).
- **Traçabilité** : journal d'audit (`Journal d'audit`, Directeur
  uniquement) de toutes les opérations, imprimable en PDF.
- **CRUD complet** : magasins, magasiniers, fournisseurs (ajout,
  modification, suppression).
- **Profil utilisateur** : chaque compte peut consulter/modifier ses
  informations.
- **FR/EN** : bouton de bascule de langue dans la barre supérieure
  (interface traduite ; les données mock restent en français).
- **Notifications réelles** : la cloche affiche les actions à traiter
  (signatures en attente, ruptures critiques, bons à confirmer côté
  fournisseur) et redirige vers le bon module au clic.
- **Recherche globale** : résultats multi-modules (produits, magasins,
  mouvements, bons de commande) avec redirection.
- **Cartes du dashboard cliquables** : chaque KPI redirige vers son
  module.
- **Responsive mobile** : menu hamburger (drawer) + barre de navigation
  basse avec les modules essentiels selon le rôle connecté.

## Scénario de démo

1. **Directeur** : dashboard (cliquer les cartes KPI), signer une demande
   avec le canvas dans « Approv. / Déstockage », consulter le journal
   d'audit et l'imprimer en PDF.
2. **Fournisseur** (ex. SABC Boissons) : confirmer un bon de commande
   depuis son propre dashboard, l'imprimer en PDF.
3. **Retour Directeur** : dans « Bons de commande », montrer que le
   bouton « Confirmer réception fournisseur » n'est activé/coloré
   qu'après la confirmation du fournisseur.
4. **Magasinier** : montrer la vue restreinte, soumettre une demande.
5. **Mobile** : réduire la fenêtre, montrer le hamburger et la barre de
   navigation basse.
