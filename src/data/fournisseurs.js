// Un fournisseur responsable par catégorie de produits : c'est vers lui
// qu'est émis automatiquement le bon de commande lorsqu'un seuil d'alerte
// est atteint sur un produit de sa catégorie.
export const fournisseurs = [
  { id: 'FRN-001', nom: 'Grands Moulins du Cameroun', categorie: 'Riz & Céréales', contact: '+237 6 77 12 34 56', ville: 'Douala' },
  { id: 'FRN-002', nom: 'SCS Huileries du Cameroun', categorie: 'Huiles & Graisses', contact: '+237 6 90 45 67 89', ville: 'Douala' },
  { id: 'FRN-003', nom: 'SOSUCAM', categorie: 'Sucre & Farine', contact: '+237 6 55 23 11 90', ville: 'Douala' },
  { id: 'FRN-004', nom: "Distributeur Épicerie de l'Ouest", categorie: 'Épicerie & Conserves', contact: '+237 6 82 30 44 17', ville: 'Bafoussam' },
  { id: 'FRN-005', nom: 'SABC Boissons', categorie: 'Boissons', contact: '+237 6 71 98 22 05', ville: 'Douala' },
  { id: 'FRN-006', nom: 'PROCTER Ouest Distribution', categorie: 'Hygiène & Entretien', contact: '+237 6 96 14 60 33', ville: 'Bafoussam' },
]

export const getFournisseurParCategorie = (categorie) =>
  fournisseurs.find((f) => f.categorie === categorie)
