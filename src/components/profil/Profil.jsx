import { useState, useEffect } from 'react'
import { Save, User } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import Button from '../ui/Button'

export default function Profil() {
  const { utilisateurActif, magasins, fournisseurActif, modifierProfil } = useApp()
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [telephone, setTelephone] = useState('')

  useEffect(() => {
    setNom(utilisateurActif?.nom || '')
    setEmail(utilisateurActif?.email || '')
    setTelephone(utilisateurActif?.telephone || '')
  }, [utilisateurActif])

  const magasin = magasins.find((m) => m.id === utilisateurActif?.magasinId)

  const enregistrer = () => {
    modifierProfil({ id: utilisateurActif.id, nom, email, telephone })
  }

  return (
    <div className="max-w-xl">
      <Card>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-signal-100)] text-[var(--color-signal-600)]">
            <User size={24} />
          </div>
          <div>
            <div className="font-display text-base font-semibold text-[var(--color-ink-900)]">{utilisateurActif?.nom}</div>
            <div className="text-sm text-[var(--color-ink-600)]">{utilisateurActif?.poste}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Nom complet</label>
            <input value={nom} onChange={(e) => setNom(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Téléphone</label>
            <input value={telephone} onChange={(e) => setTelephone(e.target.value)} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]" />
          </div>

          {magasin && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Magasin rattaché</label>
              <div className="rounded-lg bg-black/[0.03] px-3 py-2.5 text-sm text-[var(--color-ink-700)]">{magasin.nom} — {magasin.quartier}</div>
            </div>
          )}
          {fournisseurActif && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Catégorie fournie</label>
              <div className="rounded-lg bg-black/[0.03] px-3 py-2.5 text-sm text-[var(--color-ink-700)]">{fournisseurActif.categorie}</div>
            </div>
          )}

          <Button onClick={enregistrer} className="mt-2">
            <Save size={15} /> Enregistrer les modifications
          </Button>
        </div>
      </Card>
    </div>
  )
}
