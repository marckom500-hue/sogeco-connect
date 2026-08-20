const styles = {
  critique: 'bg-[var(--color-danger-100)] text-[var(--color-danger-500)]',
  bas: 'bg-[var(--color-amber-100)] text-[var(--color-amber-500)]',
  ok: 'bg-[var(--color-signal-100)] text-[var(--color-signal-600)]',
  'En attente': 'bg-[var(--color-amber-100)] text-[var(--color-amber-500)]',
  'En transit': 'bg-[var(--color-transit-100)] text-[var(--color-transit-500)]',
  Reçu: 'bg-[var(--color-signal-100)] text-[var(--color-signal-600)]',
  neutre: 'bg-ink-100 text-ink-700',
}

export default function Badge({ children, tone = 'neutre', dot = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${styles[tone] || styles.neutre}`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}
