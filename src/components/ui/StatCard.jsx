export default function StatCard({ label, value, sub, icon: Icon, tone = 'ink' }) {
  const toneStyles = {
    ink: 'text-[var(--color-ink-900)]',
    signal: 'text-[var(--color-signal-600)]',
    danger: 'text-[var(--color-danger-500)]',
    amber: 'text-[var(--color-amber-500)]',
  }
  return (
    <div className="rounded-2xl border border-black/5 bg-[var(--color-card)] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-600)]">{label}</span>
        {Icon && <Icon size={18} className="text-[var(--color-ink-600)]" />}
      </div>
      <div className={`mt-2 font-display text-3xl font-bold ${toneStyles[tone]}`}>{value}</div>
      {sub && <div className="mt-1 text-xs text-[var(--color-ink-600)]">{sub}</div>}
    </div>
  )
}
