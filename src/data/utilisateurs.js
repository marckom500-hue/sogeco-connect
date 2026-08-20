// Comptes simulés pour la démo : la sélection dans la sidebar remplace
// une vraie authentification. Un directeur régional, un magasinier par
// magasin, et un compte par fournisseur (accès à son propre espace).
export const utilisateurs = [
  { id: 'USR-DIR', nom: 'Mme N. Kamga', role: 'Directeur', magasinId: 'MAG-CTR', poste: 'Directrice régionale', email: 'n.kamga@sogeco.cm', telephone: '+237 6 77 00 11 22' },
  { id: 'USR-CTR', nom: 'B. Sonkeng', role: 'Magasinier', magasinId: 'MAG-CTR', poste: 'Magasinier', email: 'b.sonkeng@sogeco.cm', telephone: '+237 6 90 11 22 33' },
  { id: 'USR-HAO', nom: 'P. Nguetsop', role: 'Magasinier', magasinId: 'MAG-HAO', poste: 'Magasinier', email: 'p.nguetsop@sogeco.cm', telephone: '+237 6 90 22 33 44' },
  { id: 'USR-TAM', nom: 'E. Fossi', role: 'Magasinier', magasinId: 'MAG-TAM', poste: 'Magasinier', email: 'e.fossi@sogeco.cm', telephone: '+237 6 90 33 44 55' },
  { id: 'USR-BAN', nom: 'D. Tchoua', role: 'Magasinier', magasinId: 'MAG-BAN', poste: 'Magasinier', email: 'd.tchoua@sogeco.cm', telephone: '+237 6 90 44 55 66' },
  { id: 'USR-KAM', nom: 'L. Wandji', role: 'Magasinier', magasinId: 'MAG-KAM', poste: 'Magasinier', email: 'l.wandji@sogeco.cm', telephone: '+237 6 90 55 66 77' },
  { id: 'USR-FRN-001', nom: 'Grands Moulins du Cameroun', role: 'Fournisseur', fournisseurId: 'FRN-001', poste: 'Compte fournisseur', email: 'contact@gmc.cm', telephone: '+237 6 77 12 34 56' },
  { id: 'USR-FRN-002', nom: 'SCS Huileries du Cameroun', role: 'Fournisseur', fournisseurId: 'FRN-002', poste: 'Compte fournisseur', email: 'contact@scs-huileries.cm', telephone: '+237 6 90 45 67 89' },
  { id: 'USR-FRN-003', nom: 'SOSUCAM', role: 'Fournisseur', fournisseurId: 'FRN-003', poste: 'Compte fournisseur', email: 'contact@sosucam.cm', telephone: '+237 6 55 23 11 90' },
  { id: 'USR-FRN-004', nom: "Distributeur Épicerie de l'Ouest", role: 'Fournisseur', fournisseurId: 'FRN-004', poste: 'Compte fournisseur', email: 'contact@epicerie-ouest.cm', telephone: '+237 6 82 30 44 17' },
  { id: 'USR-FRN-005', nom: 'SABC Boissons', role: 'Fournisseur', fournisseurId: 'FRN-005', poste: 'Compte fournisseur', email: 'contact@sabc.cm', telephone: '+237 6 71 98 22 05' },
  { id: 'USR-FRN-006', nom: 'PROCTER Ouest Distribution', role: 'Fournisseur', fournisseurId: 'FRN-006', poste: 'Compte fournisseur', email: 'contact@procter-ouest.cm', telephone: '+237 6 96 14 60 33' },
]

export const getUtilisateur = (id) => utilisateurs.find((u) => u.id === id)
