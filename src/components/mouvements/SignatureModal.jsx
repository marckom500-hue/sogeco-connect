import { useState } from 'react'
import { FileSignature } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import SignaturePad from './SignaturePad'

export default function SignatureModal({ mouvement, onClose }) {
  const { magasins, validerMouvement, rejeterMouvement, utilisateurActif } = useApp()
  const [certifie, setCertifie] = useState(false)
  const [signatureDataUrl, setSignatureDataUrl] = useState(null)

  if (!mouvement) return null
  const magasin = magasins.find((m) => m.id === mouvement.magasinId)

  const handleValider = () => {
    validerMouvement(mouvement.id, utilisateurActif?.nom, signatureDataUrl)
    onClose()
  }
  const handleRejeter = () => {
    rejeterMouvement(mouvement.id, utilisateurActif?.nom)
    onClose()
  }

  const peutValider = certifie && !!signatureDataUrl

  return (
    <Modal
      open={!!mouvement}
      onClose={onClose}
      title="Validation par signature électronique"
      footer={
        <>
          <Button variant="ghost" onClick={handleRejeter}>Rejeter</Button>
          <Button onClick={handleValider} disabled={!peutValider}>
            <FileSignature size={15} /> Signer et valider
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-black/5 bg-black/[0.02] p-4 text-sm">
          <div className="flex justify-between py-1"><span className="text-[var(--color-ink-600)]">Type</span><span className="font-medium">{mouvement.type}</span></div>
          <div className="flex justify-between py-1"><span className="text-[var(--color-ink-600)]">Produit</span><span className="font-medium">{mouvement.produitNom}</span></div>
          <div className="flex justify-between py-1"><span className="text-[var(--color-ink-600)]">Magasin</span><span className="font-medium">{magasin?.nom} ({magasin?.quartier})</span></div>
          <div className="flex justify-between py-1"><span className="text-[var(--color-ink-600)]">Quantité</span><span className="font-mono font-medium">{mouvement.quantite}</span></div>
          <div className="flex justify-between py-1"><span className="text-[var(--color-ink-600)]">Demandé par</span><span className="font-medium">{mouvement.demandePar}</span></div>
          <div className="flex justify-between py-1"><span className="text-[var(--color-ink-600)]">Date</span><span className="font-medium">{mouvement.dateCreation}</span></div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">
            Signature manuscrite
          </label>
          <SignaturePad onChange={setSignatureDataUrl} />
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-black/10 p-3 text-sm">
          <input type="checkbox" checked={certifie} onChange={(e) => setCertifie(e.target.checked)} className="mt-0.5" />
          <span>
            Je, <strong>{utilisateurActif?.nom}</strong>, certifie avoir vérifié cette opération et
            j'y appose ma signature électronique en tant que {utilisateurActif?.poste?.toLowerCase() || 'responsable'}.
          </span>
        </label>
      </div>
    </Modal>
  )
}
