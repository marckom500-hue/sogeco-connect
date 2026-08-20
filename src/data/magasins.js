// Magasins de la ville de Bafoussam, rattachés à l'agence Centre-ville
// qui fait office de siège régional.
export const magasins = [
  { id: 'MAG-CTR', nom: 'Agence Centre-ville', quartier: 'Centre-ville', type: 'Siège régional', responsable: 'Mme N. Kamga', x: 50, y: 46 },
  { id: 'MAG-HAO', nom: 'Magasin Haoussa', quartier: 'Haoussa', type: 'Magasin de quartier', responsable: 'P. Nguetsop', x: 22, y: 24 },
  { id: 'MAG-TAM', nom: 'Magasin Tamdja', quartier: 'Tamdja', type: 'Magasin de quartier', responsable: 'E. Fossi', x: 76, y: 22 },
  { id: 'MAG-BAN', nom: 'Magasin Banengo', quartier: 'Banengo', type: 'Magasin de quartier', responsable: 'D. Tchoua', x: 24, y: 76 },
  { id: 'MAG-KAM', nom: 'Magasin Kamkop', quartier: 'Kamkop', type: 'Magasin de quartier', responsable: 'L. Wandji', x: 78, y: 74 },
]

export const getMagasin = (id) => magasins.find((m) => m.id === id)
