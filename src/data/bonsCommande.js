// Bons de commande : émis automatiquement au fournisseur responsable
// de la catégorie dès qu'un produit atteint son seuil d'alerte, ou créés
// manuellement par le directeur.
export const bonsCommandeInitiaux = [
  {
    id: 'BC-5001',
    sku: 'EAU-MIN-12',
    produitNom: 'Eau minérale (pack 12x1.5L)',
    magasinId: 'MAG-KAM',
    fournisseurId: 'FRN-005',
    fournisseurNom: 'SABC Boissons',
    quantiteSuggeree: 200,
    statut: 'En attente de confirmation fournisseur',
    origine: 'Seuil d\'alerte atteint',
    dateEmission: '2026-08-08',
  },
]
