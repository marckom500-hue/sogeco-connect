import { useState } from 'react'
import { Plus, MapPin, Pencil, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { isCritique } from '../../data/stocks'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import AjouterMagasinModal from './AjouterMagasinModal'
import EditMagasinModal from './EditMagasinModal'

export default function Magasins() {
  const { magasins, stocks, seuils, supprimerMagasin, setMagasinConsulteId, naviguerVers } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [magasinAEditer, setMagasinAEditer] = useState(null)
  const [confirmSuppr, setConfirmSuppr] = useState(null)

  const alertesParMagasin = (magasinId) =>
    stocks.filter((s) => s.magasinId === magasinId && isCritique(s.quantite, seuils[s.sku] ?? 0)).length

  const voirStock = (id) => { setMagasinConsulteId(id); naviguerVers('stocks') }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={16} /> Ajouter un magasin
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {magasins.map((m) => {
          const alertes = alertesParMagasin(m.id)
          return (
            <Card key={m.id}>
              <div className="flex items-start justify-between">
                <button onClick={() => voirStock(m.id)} className="text-left hover:opacity-80">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-base font-semibold text-[var(--color-ink-900)]">{m.nom}</h3>
                    {m.type === 'Siège régional' && <Badge tone="ok">Siège régional</Badge>}
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-sm text-[var(--color-ink-600)]">
                    <MapPin size={13} /> Quartier {m.quartier}
                  </div>
                </button>
                {alertes > 0 && <Badge tone="critique">{alertes} alerte(s)</Badge>}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3">
                <div className="text-sm text-[var(--color-ink-700)]">
                  Responsable : <span className="font-medium">{m.responsable}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setMagasinAEditer(m)} className="rounded-lg p-1.5 text-[var(--color-ink-600)] hover:bg-black/5" title="Modifier">
                    <Pencil size={14} />
                  </button>
                  {m.type !== 'Siège régional' && (
                    <button onClick={() => setConfirmSuppr(m)} className="rounded-lg p-1.5 text-[var(--color-danger-500)] hover:bg-black/5" title="Supprimer">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <AjouterMagasinModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <EditMagasinModal magasin={magasinAEditer} onClose={() => setMagasinAEditer(null)} />

      {confirmSuppr && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setConfirmSuppr(null)} />
          <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="font-display text-base font-semibold text-[var(--color-ink-900)]">Supprimer ce magasin ?</h3>
            <p className="mt-1.5 text-sm text-[var(--color-ink-600)]">
              « {confirmSuppr.nom} » et son stock seront retirés du réseau. Cette action est irréversible.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setConfirmSuppr(null)}>Annuler</Button>
              <Button variant="danger" onClick={() => { supprimerMagasin(confirmSuppr.id); setConfirmSuppr(null) }}>Supprimer</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
