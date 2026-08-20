import { Store, AlertTriangle, FileSignature, Coins } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { produits } from '../../data/produits'
import { isCritique, isBas } from '../../data/stocks'
import StatCard from '../ui/StatCard'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import CarteMagasins from './CarteMagasins'

export default function Dashboard() {
  const { magasins, stocks, seuils, mouvements, estDirecteur, magasinActifId, setMagasinConsulteId, naviguerVers } = useApp()

  const stocksVisibles = estDirecteur
    ? magasinActifId === 'ALL' ? stocks : stocks.filter((s) => s.magasinId === magasinActifId)
    : stocks.filter((s) => s.magasinId === magasinActifId)

  const valeurTotale = stocksVisibles.reduce((sum, s) => {
    const p = produits.find((pr) => pr.sku === s.sku)
    return sum + (p ? p.prixGros * s.quantite : 0)
  }, 0)

  const alertesCritiques = stocksVisibles.filter((s) => isCritique(s.quantite, seuils[s.sku] ?? 0))
  const alertesBasses = stocksVisibles.filter((s) => isBas(s.quantite, seuils[s.sku] ?? 0))

  const mouvementsVisibles = estDirecteur ? mouvements : mouvements.filter((m) => m.magasinId === magasinActifId)
  const enAttente = mouvementsVisibles.filter((m) => m.statut === 'En attente de validation')

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <button onClick={() => estDirecteur && naviguerVers('magasins')} className="text-left disabled:cursor-default" disabled={!estDirecteur}>
          <StatCard label={estDirecteur ? 'Magasins du réseau' : 'Votre magasin'} value={estDirecteur ? magasins.length : 1} sub="Ville de Bafoussam" icon={Store} />
        </button>
        <button onClick={() => naviguerVers('stocks')} className="text-left">
          <StatCard
            label="Alertes critiques"
            value={alertesCritiques.length}
            sub={`+ ${alertesBasses.length} en stock bas`}
            icon={AlertTriangle}
            tone={alertesCritiques.length > 0 ? 'danger' : 'ink'}
          />
        </button>
        <button onClick={() => naviguerVers('mouvements')} className="text-left">
          <StatCard
            label={estDirecteur ? 'En attente de signature' : 'Vos demandes en attente'}
            value={enAttente.length}
            sub="Approvisionnement / déstockage"
            icon={FileSignature}
            tone={enAttente.length > 0 ? 'amber' : 'ink'}
          />
        </button>
        <StatCard
          label="Valeur du stock"
          value={`${(valeurTotale / 1_000_000).toFixed(1)} M`}
          sub="FCFA, prix de gros"
          icon={Coins}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card title={estDirecteur ? 'Carte des magasins — Bafoussam' : 'Votre magasin'} className="lg:col-span-2">
          <CarteMagasins
            onSelectMagasin={(m) => {
              if (!estDirecteur) return
              setMagasinConsulteId(m.id)
              naviguerVers('stocks')
            }}
          />
        </Card>

        <Card title="Alertes de rupture" action={<Badge tone="critique">{alertesCritiques.length} SKU</Badge>}>
          <div className="max-h-80 space-y-3 overflow-auto pr-1">
            {alertesCritiques.length === 0 && (
              <p className="text-sm text-[var(--color-ink-600)]">Aucune rupture critique sur la vue actuelle.</p>
            )}
            {alertesCritiques.map((s) => {
              const p = produits.find((pr) => pr.sku === s.sku)
              const m = magasins.find((mg) => mg.id === s.magasinId)
              return (
                <div key={`${s.magasinId}-${s.sku}`} className="flex items-start justify-between gap-3 rounded-lg border border-black/5 px-3 py-2.5">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-[var(--color-ink-900)]">{p?.nom}</div>
                    <div className="text-xs text-[var(--color-ink-600)]">
                      {estDirecteur && `${m?.nom} · `}{s.quantite} {p?.unite}(s) · seuil {seuils[s.sku]}
                    </div>
                  </div>
                  <button
                    onClick={() => naviguerVers('mouvements')}
                    className="shrink-0 whitespace-nowrap text-xs font-semibold text-[var(--color-signal-600)] hover:underline"
                  >
                    Traiter →
                  </button>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {estDirecteur && enAttente.length > 0 && (
        <Card title="Demandes en attente de votre signature" action={<Badge tone="En attente">{enAttente.length}</Badge>}>
          <div className="space-y-2.5">
            {enAttente.map((m) => {
              const magasin = magasins.find((mg) => mg.id === m.magasinId)
              return (
                <div key={m.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-black/5 px-3.5 py-2.5">
                  <div className="text-sm">
                    <span className="font-medium text-[var(--color-ink-900)]">{m.type} — {m.produitNom}</span>
                    <span className="text-[var(--color-ink-600)]"> · {magasin?.nom} · {m.quantite} unité(s) · demandé par {m.demandePar}</span>
                  </div>
                  <button onClick={() => naviguerVers('mouvements')} className="text-xs font-semibold text-[var(--color-signal-600)] hover:underline">
                    Examiner →
                  </button>
                </div>
              )
            })}
          </div>
        </Card>
      )}
    </div>
  )
}
