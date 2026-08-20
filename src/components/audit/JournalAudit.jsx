import { Printer, ScrollText } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

const toneRole = { Directeur: 'ok', Magasinier: 'En attente', Automatique: 'neutre', Fournisseur: 'En transit' }

export default function JournalAudit() {
  const { journalAudit } = useApp()

  return (
    <>
      <div className="mb-4 flex justify-end print:hidden">
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-lg border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-[var(--color-ink-700)] hover:bg-black/5"
        >
          <Printer size={15} /> Imprimer en PDF
        </button>
      </div>

      <Card
        title={`${journalAudit.length} opération(s) journalisée(s)`}
        action={<Badge tone="ok"><ScrollText size={12} /> Accès Directeur uniquement</Badge>}
        className="print:hidden"
      >
        <div className="overflow-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-black/10 text-left text-xs uppercase tracking-wide text-[var(--color-ink-600)]">
                <th className="py-2.5 pr-4">Date</th>
                <th className="px-3 py-2.5">Utilisateur</th>
                <th className="px-3 py-2.5">Action</th>
                <th className="px-3 py-2.5">Cible</th>
                <th className="px-3 py-2.5">Détails</th>
              </tr>
            </thead>
            <tbody>
              {journalAudit.map((a) => (
                <tr key={a.id} className="border-b border-black/5">
                  <td className="whitespace-nowrap py-2.5 pr-4 font-mono text-xs text-[var(--color-ink-600)]">{a.date}</td>
                  <td className="px-3 py-2.5">
                    <div className="font-medium text-[var(--color-ink-900)]">{a.utilisateur}</div>
                    <Badge tone={toneRole[a.role] || 'neutre'}>{a.role}</Badge>
                  </td>
                  <td className="px-3 py-2.5 text-[var(--color-ink-900)]">{a.action}</td>
                  <td className="px-3 py-2.5 text-[var(--color-ink-700)]">{a.cible}</td>
                  <td className="px-3 py-2.5 text-[var(--color-ink-600)]">{a.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Zone dédiée à l'impression PDF du journal complet */}
      <div className="print-area p-10 text-black" style={{ width: '277mm' }}>
        <div className="mb-6 flex items-center justify-between border-b-2 border-black pb-4">
          <div>
            <div className="text-2xl font-bold">SOGECO Connect</div>
            <div className="text-sm">Journal d'audit et de traçabilité — Bafoussam</div>
          </div>
          <div className="text-right text-sm">Généré le {new Date().toISOString().slice(0, 10)}</div>
        </div>
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr>
              <th className="border border-black/30 bg-black/5 p-2 text-left">Date</th>
              <th className="border border-black/30 bg-black/5 p-2 text-left">Utilisateur</th>
              <th className="border border-black/30 bg-black/5 p-2 text-left">Rôle</th>
              <th className="border border-black/30 bg-black/5 p-2 text-left">Action</th>
              <th className="border border-black/30 bg-black/5 p-2 text-left">Cible</th>
              <th className="border border-black/30 bg-black/5 p-2 text-left">Détails</th>
            </tr>
          </thead>
          <tbody>
            {journalAudit.map((a) => (
              <tr key={a.id}>
                <td className="border border-black/30 p-2">{a.date}</td>
                <td className="border border-black/30 p-2">{a.utilisateur}</td>
                <td className="border border-black/30 p-2">{a.role}</td>
                <td className="border border-black/30 p-2">{a.action}</td>
                <td className="border border-black/30 p-2">{a.cible}</td>
                <td className="border border-black/30 p-2">{a.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
