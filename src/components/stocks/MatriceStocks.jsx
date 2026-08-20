import { useMemo, useState } from 'react'
import { ArrowLeftRight, Pencil, Check } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { produits, categories } from '../../data/produits'
import { isCritique, isBas } from '../../data/stocks'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

function cellTone(quantite, seuil) {
  if (isCritique(quantite, seuil)) return 'critique'
  if (isBas(quantite, seuil)) return 'bas'
  return 'ok'
}

function EditableSeuil({ sku, valeur }) {
  const { modifierSeuil } = useApp()
  const [edition, setEdition] = useState(false)
  const [val, setVal] = useState(valeur)

  if (!edition) {
    return (
      <button onClick={() => { setVal(valeur); setEdition(true) }} className="inline-flex items-center gap-1 text-xs text-[var(--color-ink-600)] hover:text-[var(--color-signal-600)]">
        seuil {valeur} <Pencil size={11} />
      </button>
    )
  }
  return (
    <span className="inline-flex items-center gap-1">
      <input
        type="number"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        className="w-16 rounded border border-[var(--color-signal-500)] px-1.5 py-0.5 text-xs outline-none"
      />
      <button
        onClick={() => { modifierSeuil(sku, val); setEdition(false) }}
        className="rounded bg-[var(--color-signal-500)] p-1 text-white"
      >
        <Check size={11} />
      </button>
    </span>
  )
}

export default function MatriceStocks({ search, onDemanderMouvement }) {
  const { magasins, getQuantite, seuils, estDirecteur, magasinActifId } = useApp()
  const [categorie, setCategorie] = useState('Toutes')
  const magasinsAffiches = estDirecteur && magasinActifId === 'ALL' ? magasins : magasins.filter((m) => m.id === magasinActifId)

  const produitsFiltres = useMemo(() => {
    return produits.filter((p) => {
      const matchCat = categorie === 'Toutes' || p.categorie === categorie
      const matchSearch =
        !search ||
        p.nom.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
  }, [categorie, search])

  return (
    <Card
      title={`Stock — ${produitsFiltres.length} référence(s)`}
      action={
        <div className="flex gap-1.5">
          {['Toutes', ...categories].map((c) => (
            <button
              key={c}
              onClick={() => setCategorie(c)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                categorie === c
                  ? 'bg-[var(--color-signal-500)] text-white'
                  : 'bg-black/5 text-[var(--color-ink-700)] hover:bg-black/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      }
    >
      <div className="overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-black/10 text-left text-xs uppercase tracking-wide text-[var(--color-ink-600)]">
              <th className="sticky left-0 z-10 bg-white py-3 pr-4">Référence (SKU)</th>
              {magasinsAffiches.map((m) => (
                <th key={m.id} className="px-3 py-3 text-center font-mono">{m.quartier}</th>
              ))}
              {estDirecteur && <th className="px-3 py-3 text-center">Seuil d'alerte</th>}
              <th className="px-3 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {produitsFiltres.map((p) => (
              <tr key={p.sku} className="border-b border-black/5 hover:bg-black/[0.02]">
                <td className="sticky left-0 z-10 bg-white py-3 pr-4">
                  <div className="font-medium text-[var(--color-ink-900)]">{p.nom}</div>
                  <div className="font-mono text-xs text-[var(--color-ink-600)]">{p.sku}</div>
                </td>
                {magasinsAffiches.map((m) => {
                  const qte = getQuantite(m.id, p.sku)
                  const tone = cellTone(qte, seuils[p.sku])
                  return (
                    <td key={m.id} className="px-3 py-3 text-center">
                      <Badge tone={tone} dot>{qte}</Badge>
                    </td>
                  )
                })}
                {estDirecteur && (
                  <td className="px-3 py-3 text-center">
                    <EditableSeuil sku={p.sku} valeur={seuils[p.sku]} />
                  </td>
                )}
                <td className="px-3 py-3 text-center">
                  <button
                    onClick={() => onDemanderMouvement(p)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-signal-600)] hover:underline"
                  >
                    <ArrowLeftRight size={13} /> Demande
                  </button>
                </td>
              </tr>
            ))}
            {produitsFiltres.length === 0 && (
              <tr>
                <td colSpan={magasinsAffiches.length + 2} className="py-8 text-center text-sm text-[var(--color-ink-600)]">
                  Aucune référence ne correspond à la recherche.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
