// Journal d'audit initial (démo) : trace des opérations déjà effectuées
// avant l'ouverture de la session courante. Visible uniquement par le
// Directeur. Les actions faites pendant la session s'ajoutent en tête
// via AppContext.logAction().
export const auditInitial = [
  { id: 'AUD-0001', date: '2026-08-05 09:12', utilisateur: 'Mme N. Kamga', role: 'Directeur', action: 'Signature', cible: 'MVT-3001 — Approvisionnement Farine de blé', details: 'Demande validée et signée électroniquement.' },
  { id: 'AUD-0002', date: '2026-08-05 08:40', utilisateur: 'P. Nguetsop', role: 'Magasinier', action: 'Demande créée', cible: 'MVT-3001 — Approvisionnement Farine de blé', details: 'Demande soumise depuis Magasin Haoussa.' },
  { id: 'AUD-0003', date: '2026-08-08 14:02', utilisateur: 'Système', role: 'Automatique', action: 'Bon de commande émis', cible: 'BC-5001 — Eau minérale', details: "Seuil d'alerte atteint au Magasin Kamkop, envoi à SABC Boissons." },
]
