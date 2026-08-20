import { useState } from 'react'
import { Plus, User, Pencil, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import AjouterMagasinierModal from './AjouterMagasinierModal'
import EditMagasinierModal from './EditMagasinierModal'

export default function Magasiniers() {
  const { magasins, utilisateurs, supprimerMagasinier } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [aEditer, setAEditer] = useState(null)
  const [aSupprimer, setASupprimer] = useState(null)
  const magasiniers = utilisateurs.filter((u) => u.role === 'Magasinier')

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={16} /> Ajouter un magasinier
        </Button>
      </div>

      <Card title={`${magasiniers.length} magasinier(s)`}>
        <div className="space-y-2.5">
          {magasins.map((m) => {
            const equipe = magasiniers.filter((u) => u.magasinId === m.id)
            if (equipe.length === 0) return null
            return (
              <div key={m.id} className="rounded-xl border border-black/5 p-4">
                <div className="mb-2.5 flex items-center gap-2">
                  <span className="text-sm font-semibold text-[var(--color-ink-900)]">{m.nom}</span>
                  <Badge tone="neutre">{m.quartier}</Badge>
                </div>
                <div className="space-y-1.5">
                  {equipe.map((u) => (
                    <div key={u.id} className="flex items-center justify-between gap-2.5 rounded-lg bg-black/[0.02] px-3 py-2 text-sm">
                      <div className="flex items-center gap-2.5">
                        <User size={14} className="text-[var(--color-ink-600)]" />
                        <span className="font-medium text-[var(--color-ink-900)]">{u.nom}</span>
                        <span className="text-[var(--color-ink-600)]">— {u.poste}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => setAEditer(u)} className="rounded-lg p-1.5 text-[var(--color-ink-600)] hover:bg-black/10" title="Modifier">
                          <Pencil size={13} />
                        </button>
                        <button onClick={() => setASupprimer(u)} className="rounded-lg p-1.5 text-[var(--color-danger-500)] hover:bg-black/10" title="Supprimer">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      <AjouterMagasinierModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <EditMagasinierModal magasinier={aEditer} onClose={() => setAEditer(null)} />

      {aSupprimer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setASupprimer(null)} />
          <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="font-display text-base font-semibold text-[var(--color-ink-900)]">Supprimer ce compte ?</h3>
            <p className="mt-1.5 text-sm text-[var(--color-ink-600)]">Le compte de « {aSupprimer.nom} » sera définitivement supprimé.</p>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setASupprimer(null)}>Annuler</Button>
              <Button variant="danger" onClick={() => { supprimerMagasinier(aSupprimer.id); setASupprimer(null) }}>Supprimer</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
