import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { categories } from '../../data/produits'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

export default function AjouterFournisseurModal({ open, onClose }) {
  const { ajouterFournisseur } = useApp()
  const [nom, setNom] = useState('')
  const [categorie, setCategorie] = useState(categories[0])
  const [contact, setContact] = useState('')
  const [ville, setVille] = useState('')

  const valider = () => {
    if (!nom.trim()) return
    ajouterFournisseur({ nom, categorie, contact, ville })
    setNom(''); setContact(''); setVille('')
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Ajouter un fournisseur"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Annuler</Button>
          <Button onClick={valider} disabled={!nom.trim()}>Créer le fournisseur</Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Nom de l'entreprise</label>
          <input value={nom} onChange={(e) => setNom(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Catégorie fournie</label>
          <select value={categorie} onChange={(e) => setCategorie(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]">
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Contact</label>
            <input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="+237 6 XX XX XX XX" className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Ville</label>
            <input value={ville} onChange={(e) => setVille(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
          </div>
        </div>
        <p className="text-xs text-[var(--color-ink-600)]">
          Un compte fournisseur est créé automatiquement — il ne verra que les bons de commande qui lui sont adressés.
        </p>
      </div>
    </Modal>
  )
}
