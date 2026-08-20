import { magasins } from './magasins'
import { produits } from './produits'

// Générateur pseudo-aléatoire déterministe (données stables entre rendus)
function seededRandom(seed) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}
const rand = seededRandom(7)

// Scénario de démo : quelques couples (magasin, sku) volontairement sous
// leur seuil d'alerte pour illustrer l'émission automatique de bon de
// commande (voir data/bonsCommande.js pour celui déjà émis sur EAU-MIN-12
// au magasin Kamkop).
const scenario = {
  'MAG-KAM:EAU-MIN-12': 60,   // sous le seuil (250) -> bon de commande déjà émis
  'MAG-HAO:HUI-VEG-20': 18,   // sous le seuil (100) -> déclenchera un nouveau bon
  'MAG-TAM:SAV-MEN-72': 22,   // sous le seuil (90)
  'MAG-BAN:RIZ-PARF-25': 45,  // sous le seuil (180)
  'MAG-CTR:DET-POU-10': 15,   // siège aussi concerné -> sous le seuil (80)
}

export const stocks = []

magasins.forEach((magasin, mi) => {
  produits.forEach((prod, pi) => {
    const key = `${magasin.id}:${prod.sku}`
    let quantite
    if (key in scenario) {
      quantite = scenario[key]
    } else {
      const facteurMagasin = magasin.type === 'Siège régional' ? 1.6 : 1
      const base = prod.seuilCritique * (0.9 + rand() * 2) * facteurMagasin
      quantite = Math.round(base)
    }
    stocks.push({
      magasinId: magasin.id,
      sku: prod.sku,
      quantite,
      derniereMaj: `2026-08-${String(2 + ((mi + pi) % 8)).padStart(2, '0')}`,
    })
  })
})

export const getStock = (magasinId, sku) =>
  stocks.find((s) => s.magasinId === magasinId && s.sku === sku)?.quantite ?? 0

export const isCritique = (quantite, seuil) => quantite <= seuil * 0.3

export const isBas = (quantite, seuil) => quantite > seuil * 0.3 && quantite <= seuil
