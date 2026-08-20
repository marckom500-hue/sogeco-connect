// Demandes d'approvisionnement (entrée de stock) ou de déstockage (sortie)
// initiées par un magasinier, et soumises à la signature électronique
// du directeur régional avant d'impacter le stock réel.
export const mouvementsInitiaux = [
  {
    id: 'MVT-3001',
    type: 'Approvisionnement',
    sku: 'FAR-BLE-50',
    produitNom: 'Farine de blé (sac 50kg)',
    magasinId: 'MAG-HAO',
    quantite: 40,
    statut: 'Validé',
    demandePar: 'P. Nguetsop',
    validePar: 'Mme N. Kamga',
    dateCreation: '2026-08-05',
    dateValidation: '2026-08-05',
  },
  {
    id: 'MVT-3002',
    type: 'Déstockage',
    sku: 'BOI-GAZ-24',
    produitNom: 'Boisson gazeuse (casier 24x33cl)',
    magasinId: 'MAG-TAM',
    quantite: 15,
    statut: 'En attente de validation',
    demandePar: 'E. Fossi',
    validePar: null,
    dateCreation: '2026-08-09',
    dateValidation: null,
  },
  {
    id: 'MVT-3003',
    type: 'Approvisionnement',
    sku: 'LAI-CON-48',
    produitNom: 'Lait concentré sucré (carton 48x397g)',
    magasinId: 'MAG-KAM',
    quantite: 25,
    statut: 'En attente de validation',
    demandePar: 'L. Wandji',
    validePar: null,
    dateCreation: '2026-08-10',
    dateValidation: null,
  },
]
