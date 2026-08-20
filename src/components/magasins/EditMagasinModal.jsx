import { useState, useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

export default function EditMagasinModal({ magasin, onClose }) {
  const { modifierMagasin } = useApp()
  const [nom, setNom] = useState('')
  const [quartier, setQuartier] = useState('')
  const [responsable, setResponsable] = useState('')

  useEffect(() => {
    if (magasin) {
      setNom(magasin.nom); setQuartier(magasin.quartier); setResponsable(magasin.responsable)
    }
  }, [magasin])

  if (!magasin) return null

  const valider = () => {
    modifierMagasin({ id: magasin.id, nom, quartier, responsable })
    onClose()
  }

  return (
    <Modal
      open={!!magasin}
      onClose={onClose}
      title="Modifier le magasin"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Annuler</Button>
          <Button onClick={valider} disabled={!nom.trim() || !quartier.trim()}>Enregistrer</Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Nom</label>
          <input value={nom} onChange={(e) => setNom(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Quartier</label>
          <input value={quartier} onChange={(e) => setQuartier(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Responsable</label>
          <input value={responsable} onChange={(e) => setResponsable(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
        </div>
      </div>
    </Modal>
  )
}
