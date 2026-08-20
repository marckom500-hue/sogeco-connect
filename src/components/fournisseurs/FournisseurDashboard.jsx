import { useState } from 'react'
import { CheckCircle2, XCircle, Printer, Truck } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import StatCard from '../ui/StatCard'
import BonCommandePDF from '../commandes/BonCommandePDF'

const toneStatut = {
  'En attente de confirmation fournisseur': 'En attente',
  'Confirmé par le fournisseur': 'En transit',
  'Rejeté par le fournisseur': 'critique',
  Reçu: 'ok',
}

export default function FournisseurDashboard() {
  const { bonsCommande, magasins, fournisseurActif, confirmerBonCommandeFournisseur } = useApp()
  const [bcAImprimer, setBcAImprimer] = useState(null)

  const mesCommandes = bonsCommande.filter((bc) => bc.fournisseurId === fournisseurActif?.id)
  const enAttente = mesCommandes.filter((bc) => bc.statut === 'En attente de confirmation fournisseur')

  const imprimer = (bc) => {
    setBcAImprimer(bc)
    setTimeout(() => window.print(), 50)
  }

  return (
    <>
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <StatCard label="Bons de commande reçus" value={mesCommandes.length} icon={Truck} />
          <StatCard label="En attente de votre réponse" value={enAttente.length} tone={enAttente.length > 0 ? 'amber' : 'ink'} />
          <StatCard label="Catégorie fournie" value={fournisseurActif?.categorie || '—'} />
        </div>

        <Card title={`${mesCommandes.length} bon(s) de commande adressés à ${fournisseurActif?.nom || 'votre entreprise'}`}>
          <div className="space-y-3">
            {mesCommandes.map((bc) => {
              const magasin = magasins.find((m) => m.id === bc.magasinId)
              return (
                <div key={bc.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/5 px-4 py-3.5">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[var(--color-ink-600)]">{bc.id}</span>
                    <div>
                      <div className="text-sm font-medium text-[var(--color-ink-900)]">{bc.produitNom}</div>
                      <div className="text-xs text-[var(--color-ink-600)]">
                        Destination : {magasin?.nom} ({magasin?.quartier}) · {bc.quantiteSuggeree} unité(s)
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge tone={toneStatut[bc.statut] || 'neutre'}>{bc.statut}</Badge>
                    <button onClick={() => imprimer(bc)} title="Imprimer en PDF" className="rounded-lg border border-black/10 p-2 text-[var(--color-ink-700)] hover:bg-black/5">
                      <Printer size={14} />
                    </button>
                    {bc.statut === 'En attente de confirmation fournisseur' && (
                      <>
                        <Button variant="outline" onClick={() => confirmerBonCommandeFournisseur(bc.id, false)} className="text-xs text-[var(--color-danger-500)]">
                          <XCircle size={14} /> Décliner
                        </Button>
                        <Button onClick={() => confirmerBonCommandeFournisseur(bc.id, true)} className="text-xs">
                          <CheckCircle2 size={14} /> Confirmer l'approvisionnement
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              )
            })}
            {mesCommandes.length === 0 && (
              <p className="py-6 text-center text-sm text-[var(--color-ink-600)]">Aucun bon de commande pour le moment.</p>
            )}
          </div>
        </Card>
      </div>
      <BonCommandePDF bc={bcAImprimer} magasin={magasins.find((m) => m.id === bcAImprimer?.magasinId)} />
    </>
  )
}
