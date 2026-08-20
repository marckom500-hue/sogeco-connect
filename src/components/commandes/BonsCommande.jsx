import { useState } from 'react'
import { Truck, ArrowRight, Printer } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import BonCommandePDF from './BonCommandePDF'

const toneStatut = {
  'En attente de confirmation fournisseur': 'En attente',
  'Confirmé par le fournisseur': 'En transit',
  'Rejeté par le fournisseur': 'critique',
  Reçu: 'ok',
}

export default function BonsCommande() {
  const { bonsCommande, magasins, confirmerReceptionBonCommande } = useApp()
  const [bcAImprimer, setBcAImprimer] = useState(null)

  const imprimer = (bc) => {
    setBcAImprimer(bc)
    setTimeout(() => window.print(), 50)
  }

  return (
    <>
      <Card
        title={`${bonsCommande.length} bon(s) de commande`}
        action={<Badge tone="ok"><Truck size={12} /> Émission auto. au seuil d'alerte</Badge>}
      >
        <div className="space-y-3">
          {bonsCommande.map((bc) => {
            const magasin = magasins.find((m) => m.id === bc.magasinId)
            const receptionActivable = bc.statut === 'Confirmé par le fournisseur'
            return (
              <div key={bc.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/5 px-4 py-3.5">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-[var(--color-ink-600)]">{bc.id}</span>
                  <div>
                    <div className="text-sm font-medium text-[var(--color-ink-900)]">{bc.produitNom}</div>
                    <div className="flex items-center gap-1.5 text-xs text-[var(--color-ink-600)]">
                      {magasin?.nom} <ArrowRight size={12} /> {bc.fournisseurNom}
                      <span className="font-mono">· {bc.quantiteSuggeree} unité(s) suggérées</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right text-xs text-[var(--color-ink-600)]">
                    <div>{bc.origine}</div>
                    <div>Émis le {bc.dateEmission}</div>
                  </div>
                  <Badge tone={toneStatut[bc.statut] || 'neutre'}>{bc.statut}</Badge>
                  <button onClick={() => imprimer(bc)} title="Imprimer en PDF" className="rounded-lg border border-black/10 p-2 text-[var(--color-ink-700)] hover:bg-black/5">
                    <Printer size={14} />
                  </button>
                  {bc.statut !== 'Reçu' && bc.statut !== 'Rejeté par le fournisseur' && (
                    <Button
                      variant={receptionActivable ? 'primary' : 'outline'}
                      disabled={!receptionActivable}
                      onClick={() => confirmerReceptionBonCommande(bc.id)}
                      className="text-xs"
                    >
                      Confirmer réception fournisseur
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
          {bonsCommande.length === 0 && (
            <p className="py-6 text-center text-sm text-[var(--color-ink-600)]">Aucun bon de commande émis pour le moment.</p>
          )}
        </div>
      </Card>
      <BonCommandePDF bc={bcAImprimer} magasin={magasins.find((m) => m.id === bcAImprimer?.magasinId)} />
    </>
  )
}
