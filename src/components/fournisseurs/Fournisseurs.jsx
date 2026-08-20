import { useState } from 'react'
import { Phone, MapPin, Plus, Pencil, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import AjouterFournisseurModal from './AjouterFournisseurModal'
import EditFournisseurModal from './EditFournisseurModal'

export default function Fournisseurs() {
  const { fournisseurs, supprimerFournisseur } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [aEditer, setAEditer] = useState(null)
  const [aSupprimer, setASupprimer] = useState(null)

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={16} /> Ajouter un fournisseur
        </Button>
      </div>

      <Card title={`${fournisseurs.length} fournisseur(s) référencé(s)`}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {fournisseurs.map((f) => (
            <div key={f.id} className="rounded-xl border border-black/5 p-4">
              <div className="flex items-start justify-between">
                <h3 className="font-display text-sm font-semibold text-[var(--color-ink-900)]">{f.nom}</h3>
                <Badge tone="ok">{f.categorie}</Badge>
              </div>
              <div className="mt-3 space-y-1.5 text-sm text-[var(--color-ink-600)]">
                <div className="flex items-center gap-2"><Phone size={13} /> {f.contact}</div>
                <div className="flex items-center gap-2"><MapPin size={13} /> {f.ville}</div>
              </div>
              <div className="mt-3 flex justify-end gap-1.5 border-t border-black/5 pt-3">
                <button onClick={() => setAEditer(f)} className="rounded-lg p-1.5 text-[var(--color-ink-600)] hover:bg-black/5" title="Modifier">
                  <Pencil size={14} />
                </button>
                <button onClick={() => setASupprimer(f)} className="rounded-lg p-1.5 text-[var(--color-danger-500)] hover:bg-black/5" title="Supprimer">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <AjouterFournisseurModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <EditFournisseurModal fournisseur={aEditer} onClose={() => setAEditer(null)} />

      {aSupprimer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setASupprimer(null)} />
          <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="font-display text-base font-semibold text-[var(--color-ink-900)]">Supprimer ce fournisseur ?</h3>
            <p className="mt-1.5 text-sm text-[var(--color-ink-600)]">« {aSupprimer.nom} » et son compte associé seront supprimés.</p>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setASupprimer(null)}>Annuler</Button>
              <Button variant="danger" onClick={() => { supprimerFournisseur(aSupprimer.id); setASupprimer(null) }}>Supprimer</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
