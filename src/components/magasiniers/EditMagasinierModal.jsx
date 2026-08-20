import { useState, useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

export default function EditMagasinierModal({ magasinier, onClose }) {
  const { magasins, modifierMagasinier } = useApp()
  const [nom, setNom] = useState('')
  const [magasinId, setMagasinId] = useState('')
  const [poste, setPoste] = useState('')
  const [email, setEmail] = useState('')
  const [telephone, setTelephone] = useState('')

  useEffect(() => {
    if (magasinier) {
      setNom(magasinier.nom); setMagasinId(magasinier.magasinId); setPoste(magasinier.poste)
      setEmail(magasinier.email || ''); setTelephone(magasinier.telephone || '')
    }
  }, [magasinier])

  if (!magasinier) return null

  const valider = () => {
    modifierMagasinier({ id: magasinier.id, nom, magasinId, poste, email, telephone })
    onClose()
  }

  return (
    <Modal
      open={!!magasinier}
      onClose={onClose}
      title="Modifier le magasinier"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Annuler</Button>
          <Button onClick={valider} disabled={!nom.trim() || !magasinId}>Enregistrer</Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Nom complet</label>
          <input value={nom} onChange={(e) => setNom(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Magasin affecté</label>
          <select value={magasinId} onChange={(e) => setMagasinId(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]">
            {magasins.map((m) => <option key={m.id} value={m.id}>{m.nom} — {m.quartier}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Poste</label>
          <input value={poste} onChange={(e) => setPoste(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Téléphone</label>
            <input value={telephone} onChange={(e) => setTelephone(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
          </div>
        </div>
      </div>
    </Modal>
  )
}
