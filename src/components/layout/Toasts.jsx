import { CheckCircle2, Info } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function Toasts() {
  const { notifications } = useApp()
  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[60] flex flex-col gap-2">
      {notifications.map((n) => (
        <div
          key={n.id}
          className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-black/5 bg-[var(--color-ink-950)] px-4 py-3 text-sm text-white shadow-xl"
        >
          {n.tone === 'success' ? (
            <CheckCircle2 size={16} className="text-[var(--color-signal-500)]" />
          ) : (
            <Info size={16} className="text-[var(--color-transit-500)]" />
          )}
          {n.message}
        </div>
      ))}
    </div>
  )
}
