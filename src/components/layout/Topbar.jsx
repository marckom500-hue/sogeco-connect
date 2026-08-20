import { useMemo, useState } from 'react'
import { Search, Bell, Menu, Globe, AlertTriangle, FileSignature, Truck } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { produits } from '../../data/produits'
import { isCritique } from '../../data/stocks'

const TITRES = {
  fr: {
    dashboard: ['Dashboard', 'Vue consolidée du réseau de magasins — Bafoussam'],
    stocks: ['Stock', "Disponibilité par référence, avec seuils d'alerte"],
    mouvements: ['Approvisionnement / Déstockage', 'Demandes, signature électronique et suivi'],
    magasins: ['Magasins', 'Gestion des magasins du réseau'],
    magasiniers: ['Magasiniers', 'Comptes rattachés à chaque magasin'],
    fournisseurs: ['Fournisseurs', 'Un fournisseur responsable par catégorie de produits'],
    commandes: ['Bons de commande', "Émission automatique au seuil d'alerte et suivi"],
    audit: ["Journal d'audit", 'Traçabilité de toutes les opérations — accès Directeur uniquement'],
    profil: ['Mon profil', 'Vos informations personnelles'],
  },
  en: {
    dashboard: ['Dashboard', 'Consolidated view of the Bafoussam store network'],
    stocks: ['Stock', 'Availability by reference, with alert thresholds'],
    mouvements: ['Supply / Destocking', 'Requests, electronic signature and tracking'],
    magasins: ['Stores', 'Manage the network of stores'],
    magasiniers: ['Store keepers', 'Accounts attached to each store'],
    fournisseurs: ['Suppliers', 'One responsible supplier per product category'],
    commandes: ['Purchase orders', 'Automatic issuance at alert threshold, with tracking'],
    audit: ['Audit log', 'Traceability of every operation — Director access only'],
    profil: ['My profile', 'Your personal information'],
  },
}

export default function Topbar({ search, setSearch, onOpenMenu }) {
  const {
    page, naviguerVers, langue, setLangue, t,
    estDirecteur, estFournisseur, magasinActifId, magasins,
    mouvements, bonsCommande, stocks, seuils, fournisseurActif,
  } = useApp()
  const [notifOpen, setNotifOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const [titre, sous] = TITRES[langue]?.[page] || TITRES.fr[page] || ['', '']

  const alertesItems = useMemo(() => {
    const stocksVisibles = estDirecteur ? stocks : stocks.filter((s) => s.magasinId === magasinActifId)
    return stocksVisibles.filter((s) => isCritique(s.quantite, seuils[s.sku] ?? 0))
  }, [stocks, seuils, estDirecteur, magasinActifId])

  const mouvementsAttente = useMemo(() => {
    const base = estDirecteur ? mouvements : mouvements.filter((m) => m.magasinId === magasinActifId)
    return base.filter((m) => m.statut === 'En attente de validation')
  }, [mouvements, estDirecteur, magasinActifId])

  const commandesAConfirmer = useMemo(() => {
    if (!estFournisseur) return []
    return bonsCommande.filter((bc) => bc.fournisseurId === fournisseurActif?.id && bc.statut === 'En attente de confirmation fournisseur')
  }, [bonsCommande, estFournisseur, fournisseurActif])

  const alertesActions = [
    ...(alertesItems.length > 0
      ? [{ icon: AlertTriangle, label: `${alertesItems.length} produit(s) en rupture critique`, cible: 'stocks', tone: 'text-[var(--color-danger-500)]' }]
      : []),
    ...(estDirecteur && mouvementsAttente.length > 0
      ? [{ icon: FileSignature, label: `${mouvementsAttente.length} demande(s) en attente de signature`, cible: 'mouvements', tone: 'text-[var(--color-amber-500)]' }]
      : []),
    ...(!estDirecteur && !estFournisseur && mouvementsAttente.length > 0
      ? [{ icon: FileSignature, label: `${mouvementsAttente.length} de vos demandes en attente de validation`, cible: 'mouvements', tone: 'text-[var(--color-amber-500)]' }]
      : []),
    ...(estFournisseur && commandesAConfirmer.length > 0
      ? [{ icon: Truck, label: `${commandesAConfirmer.length} bon(s) de commande à confirmer`, cible: 'dashboard', tone: 'text-[var(--color-transit-500)]' }]
      : []),
  ]

  const resultats = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return null
    const p = produits.filter((pr) => pr.nom.toLowerCase().includes(q) || pr.sku.toLowerCase().includes(q)).slice(0, 4)
    const m = estDirecteur ? magasins.filter((mg) => mg.nom.toLowerCase().includes(q) || mg.quartier.toLowerCase().includes(q)).slice(0, 3) : []
    const mv = mouvements.filter((mm) => mm.id.toLowerCase().includes(q) || mm.produitNom.toLowerCase().includes(q)).slice(0, 3)
    const bc = bonsCommande.filter((b) => b.id.toLowerCase().includes(q) || b.produitNom.toLowerCase().includes(q)).slice(0, 3)
    return { p, m, mv, bc }
  }, [search, magasins, mouvements, bonsCommande, estDirecteur])

  const allerA = (cible) => { naviguerVers(cible); setSearchOpen(false); setNotifOpen(false) }

  return (
    <header className="flex items-center justify-between border-b border-black/5 bg-[var(--color-canvas)] px-4 py-4 md:px-8 md:py-5">
      <div className="flex items-center gap-3">
        <button onClick={onOpenMenu} className="rounded-lg border border-black/10 bg-white p-2 text-[var(--color-ink-700)] md:hidden">
          <Menu size={18} />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[var(--color-ink-950)] md:text-xl">{titre}</h1>
          <p className="hidden text-sm text-[var(--color-ink-600)] sm:block">{sous}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 md:gap-3">
        <div className="relative hidden sm:block">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-600)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
            placeholder={t('recherche_placeholder')}
            className="w-56 rounded-lg border border-black/10 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[var(--color-signal-500)] md:w-72"
          />
          {searchOpen && resultats && (
            <div className="absolute right-0 top-[calc(100%+6px)] z-30 w-96 max-h-96 overflow-auto rounded-xl border border-black/5 bg-white p-2 shadow-xl">
              {resultats.p.length === 0 && resultats.m.length === 0 && resultats.mv.length === 0 && resultats.bc.length === 0 && (
                <p className="px-2 py-3 text-sm text-[var(--color-ink-600)]">Aucun résultat.</p>
              )}
              {resultats.p.length > 0 && (
                <div className="mb-1.5">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Produits</div>
                  {resultats.p.map((pr) => (
                    <button key={pr.sku} onMouseDown={() => allerA('stocks')} className="block w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-black/5">
                      {pr.nom} <span className="font-mono text-xs text-[var(--color-ink-600)]">{pr.sku}</span>
                    </button>
                  ))}
                </div>
              )}
              {resultats.m.length > 0 && (
                <div className="mb-1.5">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Magasins</div>
                  {resultats.m.map((mg) => (
                    <button key={mg.id} onMouseDown={() => allerA('magasins')} className="block w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-black/5">
                      {mg.nom}
                    </button>
                  ))}
                </div>
              )}
              {resultats.mv.length > 0 && (
                <div className="mb-1.5">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Mouvements</div>
                  {resultats.mv.map((mm) => (
                    <button key={mm.id} onMouseDown={() => allerA('mouvements')} className="block w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-black/5">
                      <span className="font-mono text-xs">{mm.id}</span> — {mm.produitNom}
                    </button>
                  ))}
                </div>
              )}
              {resultats.bc.length > 0 && (
                <div>
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Bons de commande</div>
                  {resultats.bc.map((b) => (
                    <button key={b.id} onMouseDown={() => allerA(estDirecteur ? 'commandes' : 'dashboard')} className="block w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-black/5">
                      <span className="font-mono text-xs">{b.id}</span> — {b.produitNom}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={() => setLangue(langue === 'fr' ? 'en' : 'fr')}
          className="flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-2.5 py-2 text-xs font-semibold text-[var(--color-ink-700)] hover:bg-black/5"
          title="FR / EN"
        >
          <Globe size={15} />
          {langue.toUpperCase()}
        </button>

        <div className="relative">
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative rounded-lg border border-black/10 bg-white p-2.5 text-[var(--color-ink-700)] hover:bg-black/5"
          >
            <Bell size={16} />
            {alertesActions.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-danger-500)] text-[10px] font-bold text-white">
                {alertesActions.length}
              </span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-[calc(100%+6px)] z-30 w-80 rounded-xl border border-black/5 bg-white p-2 shadow-xl">
              <div className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">{t('notif_titre')}</div>
              {alertesActions.length === 0 && (
                <p className="px-2 py-3 text-sm text-[var(--color-ink-600)]">{t('notif_aucune')}</p>
              )}
              {alertesActions.map((a, i) => (
                <button
                  key={i}
                  onClick={() => allerA(a.cible)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2.5 text-left text-sm hover:bg-black/5"
                >
                  <a.icon size={16} className={a.tone} />
                  <span className="text-[var(--color-ink-900)]">{a.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
