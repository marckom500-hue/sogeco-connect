import { useApp } from '../../context/AppContext'
import { produits } from '../../data/produits'
import { isCritique, isBas } from '../../data/stocks'

const W = 400, H = 300

function statutMagasin(magasinId, stocks, seuils) {
  const lignes = stocks.filter((s) => s.magasinId === magasinId)
  const critique = lignes.some((s) => isCritique(s.quantite, seuils[s.sku] ?? 0))
  if (critique) return 'critique'
  const bas = lignes.some((s) => isBas(s.quantite, seuils[s.sku] ?? 0))
  if (bas) return 'bas'
  return 'ok'
}

const couleurs = {
  critique: 'var(--color-danger-500)',
  bas: 'var(--color-amber-500)',
  ok: 'var(--color-signal-500)',
}

export default function CarteMagasins({ onSelectMagasin }) {
  const { magasins, stocks, seuils, magasinActifId, estDirecteur } = useApp()
  // Un magasinier ne doit voir ni la position ni le statut des autres
  // magasins : sa carte se limite à son propre point.
  const magasinsAffiches = estDirecteur ? magasins : magasins.filter((m) => m.id === magasinActifId)

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        <rect x={0} y={0} width={W} height={H} fill="none" />
        {/* Repères de rues stylisés pour ancrer la carte de ville */}
        <line x1={0} y1={H / 2} x2={W} y2={H / 2} stroke="#000" strokeOpacity={0.05} strokeWidth={10} />
        <line x1={W / 2} y1={0} x2={W / 2} y2={H} stroke="#000" strokeOpacity={0.05} strokeWidth={10} />

        {magasinsAffiches.map((m) => {
          const x = (m.x / 100) * W
          const y = (m.y / 100) * H
          const statut = statutMagasin(m.id, stocks, seuils)
          const estActif = magasinActifId === m.id
          const estSiege = m.type === 'Siège régional'
          return (
            <g
              key={m.id}
              className="cursor-pointer"
              onClick={() => onSelectMagasin?.(m)}
            >
              {estActif && <circle cx={x} cy={y} r={18} fill={couleurs[statut]} opacity={0.15} />}
              <circle
                cx={x} cy={y} r={estSiege ? 9 : 6.5}
                fill={couleurs[statut]}
                stroke="white" strokeWidth={2.5}
              />
              {estSiege && <circle cx={x} cy={y} r={3} fill="white" />}
              <text x={x} y={y - 16} textAnchor="middle" className="fill-[var(--color-ink-900)] font-mono" fontSize="10.5" fontWeight={estSiege ? 700 : 500}>
                {m.quartier}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-[var(--color-ink-600)]">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--color-signal-500)' }} /> Stock sain</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--color-amber-500)' }} /> Stock bas</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--color-danger-500)' }} /> Rupture</span>
        <span className="text-[var(--color-ink-600)]/70">
          {estDirecteur ? 'Le point plein marque le siège régional (Centre-ville).' : 'Vue limitée à votre magasin.'}
        </span>
      </div>
    </div>
  )
}
