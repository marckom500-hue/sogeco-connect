export const categories = [
  'Riz & Céréales',
  'Huiles & Graisses',
  'Sucre & Farine',
  'Épicerie & Conserves',
  'Boissons',
  'Hygiène & Entretien',
]

export const produits = [
  { sku: 'RIZ-PARF-25', nom: 'Riz parfumé (sac 25kg)', categorie: 'Riz & Céréales', unite: 'sac', prixGros: 13500, seuilCritique: 180 },
  { sku: 'RIZ-BRIS-50', nom: 'Riz brisure (sac 50kg)', categorie: 'Riz & Céréales', unite: 'sac', prixGros: 24000, seuilCritique: 140 },
  { sku: 'FAR-BLE-50', nom: 'Farine de blé (sac 50kg)', categorie: 'Riz & Céréales', unite: 'sac', prixGros: 21500, seuilCritique: 120 },
  { sku: 'HUI-VEG-20', nom: 'Huile végétale raffinée (bidon 20L)', categorie: 'Huiles & Graisses', unite: 'bidon', prixGros: 22500, seuilCritique: 100 },
  { sku: 'HUI-PLM-20', nom: 'Huile de palme (bidon 20L)', categorie: 'Huiles & Graisses', unite: 'bidon', prixGros: 18000, seuilCritique: 100 },
  { sku: 'SUC-POU-50', nom: 'Sucre en poudre (sac 50kg)', categorie: 'Sucre & Farine', unite: 'sac', prixGros: 27500, seuilCritique: 90 },
  { sku: 'TOM-CON-24', nom: 'Tomate concentrée (carton 24x400g)', categorie: 'Épicerie & Conserves', unite: 'carton', prixGros: 9800, seuilCritique: 130 },
  { sku: 'SAR-HUI-50', nom: 'Sardines à l\'huile (carton 50x125g)', categorie: 'Épicerie & Conserves', unite: 'carton', prixGros: 16500, seuilCritique: 100 },
  { sku: 'LAI-CON-48', nom: 'Lait concentré sucré (carton 48x397g)', categorie: 'Épicerie & Conserves', unite: 'carton', prixGros: 21000, seuilCritique: 90 },
  { sku: 'SPA-PAT-20', nom: 'Spaghetti (carton 20x500g)', categorie: 'Épicerie & Conserves', unite: 'carton', prixGros: 8200, seuilCritique: 110 },
  { sku: 'EAU-MIN-12', nom: 'Eau minérale (pack 12x1.5L)', categorie: 'Boissons', unite: 'pack', prixGros: 2800, seuilCritique: 250 },
  { sku: 'BOI-GAZ-24', nom: 'Boisson gazeuse (casier 24x33cl)', categorie: 'Boissons', unite: 'casier', prixGros: 6500, seuilCritique: 150 },
  { sku: 'JUS-FRT-12', nom: 'Jus de fruit (carton 12x1L)', categorie: 'Boissons', unite: 'carton', prixGros: 7200, seuilCritique: 100 },
  { sku: 'SAV-MEN-72', nom: 'Savon de ménage (carton 72 pièces)', categorie: 'Hygiène & Entretien', unite: 'carton', prixGros: 14500, seuilCritique: 90 },
  { sku: 'DET-POU-10', nom: 'Détergent en poudre (sac 10kg)', categorie: 'Hygiène & Entretien', unite: 'sac', prixGros: 11000, seuilCritique: 80 },
]

export const getProduit = (sku) => produits.find((p) => p.sku === sku)
