import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

export default function AjouterMagasinModal({ open, onClose }) {
  const { ajouterMagasin } = useApp()
  const [nom, setNom] = useState('')
  const [quartier, setQuartier] = useState('')
  const [responsable, setResponsable] = useState('')

  const peutValider = nom.trim() && quartier.trim() && responsable.trim()

  const handleValider = () => {
    if (!peutValider) return
    ajouterMagasin({ nom, quartier, responsable })
    setNom(''); setQuartier(''); setResponsable('')
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Ajouter un magasin"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Annuler</Button>
          <Button onClick={handleValider} disabled={!peutValider}>Créer le magasin</Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Nom du magasin</label>
          <input
            value={nom} onChange={(e) => setNom(e.target.value)}
            placeholder="Ex. Magasin Djeleng"
            className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Quartier</label>
          <input
            value={quartier} onChange={(e) => setQuartier(e.target.value)}
            placeholder="Ex. Djeleng"
            className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Responsable</label>
          <input
            value={responsable} onChange={(e) => setResponsable(e.target.value)}
            placeholder="Nom du magasinier responsable"
            className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]"
          />
        </div>
        <p className="text-xs text-[var(--color-ink-600)]">
          Le magasin sera ajouté au réseau avec un stock initial à zéro sur toutes les références.
        </p>
      </div>
    </Modal>
  )
}
