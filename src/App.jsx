import { useEffect, useState } from 'react'
import { AppProvider, useApp } from './context/AppContext'
import Sidebar from './components/layout/Sidebar'
import Topbar from './components/layout/Topbar'
import Toasts from './components/layout/Toasts'
import MobileMenu from './components/layout/MobileMenu'
import BottomNav from './components/layout/BottomNav'
import Dashboard from './components/dashboard/Dashboard'
import MatriceStocks from './components/stocks/MatriceStocks'
import Mouvements from './components/mouvements/Mouvements'
import Magasins from './components/magasins/Magasins'
import Magasiniers from './components/magasiniers/Magasiniers'
import Fournisseurs from './components/fournisseurs/Fournisseurs'
import BonsCommande from './components/commandes/BonsCommande'
import FournisseurDashboard from './components/fournisseurs/FournisseurDashboard'
import Profil from './components/profil/Profil'
import JournalAudit from './components/audit/JournalAudit'
import MouvementModal from './components/mouvements/MouvementModal'

const PAGES_DIRECTEUR_UNIQUEMENT = ['magasins', 'magasiniers', 'fournisseurs', 'commandes', 'audit']
const PAGES_FOURNISSEUR = ['dashboard', 'profil']

function Shell() {
  const { estDirecteur, estFournisseur, page, naviguerVers } = useApp()
  const [search, setSearch] = useState('')
  const [mouvementModal, setMouvementModal] = useState({ open: false, produit: null })
  const [menuOuvert, setMenuOuvert] = useState(false)

  // Repli automatique si un rôle tombe sur une page qui ne lui est pas accessible
  useEffect(() => {
    if (estFournisseur && !PAGES_FOURNISSEUR.includes(page)) naviguerVers('dashboard')
    else if (!estDirecteur && !estFournisseur && PAGES_DIRECTEUR_UNIQUEMENT.includes(page)) naviguerVers('dashboard')
  }, [estDirecteur, estFournisseur, page, naviguerVers])

  const handleDemanderMouvement = (produit) => setMouvementModal({ open: true, produit })

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--color-canvas)]">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar search={search} setSearch={setSearch} onOpenMenu={() => setMenuOuvert(true)} />
        <main className="flex-1 overflow-auto px-4 py-5 pb-20 md:px-8 md:py-6 md:pb-6">
          {page === 'dashboard' && (estFournisseur ? <FournisseurDashboard /> : <Dashboard />)}
          {page === 'stocks' && !estFournisseur && (
            <MatriceStocks search={search} onDemanderMouvement={handleDemanderMouvement} />
          )}
          {page === 'mouvements' && !estFournisseur && <Mouvements />}
          {page === 'magasins' && estDirecteur && <Magasins />}
          {page === 'magasiniers' && estDirecteur && <Magasiniers />}
          {page === 'fournisseurs' && estDirecteur && <Fournisseurs />}
          {page === 'commandes' && estDirecteur && <BonsCommande />}
          {page === 'audit' && estDirecteur && <JournalAudit />}
          {page === 'profil' && <Profil />}
        </main>
      </div>
      <BottomNav />
      <MobileMenu open={menuOuvert} onClose={() => setMenuOuvert(false)} />
      <Toasts />
      <MouvementModal
        open={mouvementModal.open}
        onClose={() => setMouvementModal({ open: false, produit: null })}
        produitPreselectionne={mouvementModal.produit}
      />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  )
}
