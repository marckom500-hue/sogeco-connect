import { useState } from 'react'
import { Plus, FileSignature } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import MouvementModal from './MouvementModal'
import SignatureModal from './SignatureModal'

const toneStatut = { 'En attente de validation': 'En attente', 'Validé': 'ok', 'Rejeté': 'critique' }

export default function Mouvements() {
  const { mouvements, magasins, estDirecteur, magasinActifId } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [mouvementASigner, setMouvementASigner] = useState(null)

  const liste = estDirecteur ? mouvements : mouvements.filter((m) => m.magasinId === magasinActifId)

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        {!estDirecteur && (
          <Button onClick={() => setModalOpen(true)}>
            <Plus size={16} /> Nouvelle demande
          </Button>
        )}
      </div>

      <Card title={`${liste.length} mouvement(s)`}>
        <div className="space-y-3">
          {liste.map((m) => {
            const magasin = magasins.find((mg) => mg.id === m.magasinId)
            return (
              <div key={m.id} className="flex items-center justify-between rounded-xl border border-black/5 px-4 py-3.5">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-[var(--color-ink-600)]">{m.id}</span>
                  <div>
                    <div className="text-sm font-medium text-[var(--color-ink-900)]">
                      {m.type} — {m.produitNom}
                    </div>
                    <div className="text-xs text-[var(--color-ink-600)]">
                      {estDirecteur && `${magasin?.quartier} · `}{m.quantite} unité(s) · demandé par {m.demandePar}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right text-xs text-[var(--color-ink-600)]">
                    <div>Créé le {m.dateCreation}</div>
                    {m.validePar && <div>Signé par {m.validePar}</div>}
                  </div>
                  {m.signatureDataUrl && (
                    <img src={m.signatureDataUrl} alt="Signature" className="h-8 w-16 rounded border border-black/10 bg-white object-contain" />
                  )}
                  <Badge tone={toneStatut[m.statut] || 'neutre'}>{m.statut}</Badge>
                  {estDirecteur && m.statut === 'En attente de validation' && (
                    <Button variant="outline" onClick={() => setMouvementASigner(m)} className="text-xs">
                      <FileSignature size={13} /> Examiner
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
          {liste.length === 0 && (
            <p className="py-6 text-center text-sm text-[var(--color-ink-600)]">Aucun mouvement pour le moment.</p>
          )}
        </div>
      </Card>

      <MouvementModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <SignatureModal mouvement={mouvementASigner} onClose={() => setMouvementASigner(null)} />
    </div>
  )
}
