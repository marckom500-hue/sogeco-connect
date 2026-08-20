import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

export default function AjouterMagasinierModal({ open, onClose }) {
  const { magasins, ajouterMagasinier } = useApp()
  const [nom, setNom] = useState('')
  const [magasinId, setMagasinId] = useState('')
  const [poste, setPoste] = useState('Magasinier')

  const peutValider = nom.trim() && magasinId

  const handleValider = () => {
    if (!peutValider) return
    ajouterMagasinier({ nom, magasinId, poste })
    setNom(''); setMagasinId(''); setPoste('Magasinier')
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Ajouter un magasinier"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Annuler</Button>
          <Button onClick={handleValider} disabled={!peutValider}>Créer le compte</Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Nom complet</label>
          <input
            value={nom} onChange={(e) => setNom(e.target.value)}
            placeholder="Ex. J. Kengne"
            className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Magasin affecté</label>
          <select
            value={magasinId}
            onChange={(e) => setMagasinId(e.target.value)}
            className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]"
          >
            <option value="">Sélectionner…</option>
            {magasins.map((m) => (
              <option key={m.id} value={m.id}>{m.nom} — {m.quartier}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Poste</label>
          <input
            value={poste} onChange={(e) => setPoste(e.target.value)}
            className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]"
          />
        </div>
        <p className="text-xs text-[var(--color-ink-600)]">
          Ce compte n'aura accès qu'à l'espace de son magasin — jamais à la vue globale du réseau.
        </p>
      </div>
    </Modal>
  )
}
