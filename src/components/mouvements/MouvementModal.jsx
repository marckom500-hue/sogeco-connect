import { useMemo, useState, useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import { produits } from '../../data/produits'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

export default function MouvementModal({ open, onClose, produitPreselectionne }) {
  const { getQuantite, creerMouvement, magasinActifId, utilisateurActif } = useApp()
  const [type, setType] = useState('Approvisionnement')
  const [sku, setSku] = useState('')
  const [quantite, setQuantite] = useState(10)

  useEffect(() => {
    if (open) {
      setType('Approvisionnement')
      setSku(produitPreselectionne?.sku || produits[0].sku)
      setQuantite(10)
    }
  }, [open, produitPreselectionne])

  const produit = produits.find((p) => p.sku === sku)
  const stockActuel = getQuantite(magasinActifId, sku)
  const quantiteInvalide = type === 'Déstockage' && (quantite <= 0 || quantite > stockActuel)
  const peutValider = sku && quantite > 0 && !quantiteInvalide

  const handleValider = () => {
    if (!peutValider) return
    creerMouvement({
      type, sku, magasinId: magasinActifId, quantite: Number(quantite),
      demandePar: utilisateurActif?.nom,
    })
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Nouvelle demande de mouvement"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Annuler</Button>
          <Button onClick={handleValider} disabled={!peutValider}>Soumettre au directeur</Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Type de mouvement</label>
          <div className="grid grid-cols-2 gap-2">
            {['Approvisionnement', 'Déstockage'].map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`rounded-lg border px-3 py-2.5 text-sm font-medium ${
                  type === t ? 'border-[var(--color-signal-500)] bg-[var(--color-signal-100)] text-[var(--color-signal-600)]' : 'border-black/10 text-[var(--color-ink-700)]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">Référence (SKU)</label>
          <select
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)]"
          >
            {produits.map((p) => (
              <option key={p.sku} value={p.sku}>{p.nom} — {p.sku}</option>
            ))}
          </select>
          <p className="mt-1 text-xs text-[var(--color-ink-600)]">Stock actuel dans votre magasin : {stockActuel} {produit?.unite}(s)</p>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">
            Quantité {type === 'Déstockage' && `(max ${stockActuel})`}
          </label>
          <input
            type="number"
            value={quantite}
            onChange={(e) => setQuantite(e.target.value)}
            className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[var(--color-signal-500)] ${
              quantiteInvalide ? 'border-[var(--color-danger-500)]' : 'border-black/10'
            }`}
          />
          {quantiteInvalide && (
            <p className="mt-1 text-xs text-[var(--color-danger-500)]">Quantité invalide pour un déstockage.</p>
          )}
        </div>

        <p className="text-xs text-[var(--color-ink-600)]">
          Cette demande sera transmise au directeur régional pour validation et signature
          électronique avant d'impacter le stock.
        </p>
      </div>
    </Modal>
  )
}
