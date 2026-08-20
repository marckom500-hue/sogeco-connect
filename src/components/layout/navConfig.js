import { LayoutGrid, Boxes, ArrowLeftRight, Store, Truck, FileSignature, Users, ScrollText, UserCircle } from 'lucide-react'

export const NAV_COMMUN = [
  { id: 'dashboard', label: 'Dashboard', labelKey: 'nav_dashboard', icon: LayoutGrid },
  { id: 'stocks', label: 'Mon stock', labelKey: 'nav_mon_stock', icon: Boxes },
  { id: 'mouvements', label: 'Approv. / Déstockage', labelKey: 'nav_mouvements', icon: ArrowLeftRight },
]

export const NAV_FOURNISSEUR = [
  { id: 'dashboard', label: 'Dashboard', labelKey: 'nav_dashboard', icon: LayoutGrid },
]

export const NAV_DIRECTEUR = [
  { id: 'magasins', label: 'Magasins', labelKey: 'nav_magasins', icon: Store },
  { id: 'magasiniers', label: 'Magasiniers', labelKey: 'nav_magasiniers', icon: Users },
  { id: 'fournisseurs', label: 'Fournisseurs', labelKey: 'nav_fournisseurs', icon: Truck },
  { id: 'commandes', label: 'Bons de commande', labelKey: 'nav_commandes', icon: FileSignature },
  { id: 'audit', label: "Journal d'audit", labelKey: 'nav_audit', icon: ScrollText },
]

export const NAV_PROFIL = { id: 'profil', label: 'Mon profil', labelKey: 'nav_profil', icon: UserCircle }

// Modules essentiels pour la barre de navigation mobile (5 max)
export const BOTTOM_NAV_DIRECTEUR = ['dashboard', 'magasins', 'fournisseurs', 'stocks', 'mouvements']
export const BOTTOM_NAV_MAGASINIER = ['dashboard', 'stocks', 'mouvements', 'profil']
export const BOTTOM_NAV_FOURNISSEUR = ['dashboard', 'profil']

export const TOUS_LES_ITEMS = [...NAV_COMMUN, ...NAV_DIRECTEUR, NAV_PROFIL]
