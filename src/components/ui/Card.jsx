export default function Card({ children, className = '', title, action }) {
  return (
    <div className={`rounded-2xl border border-black/5 bg-[var(--color-card)] shadow-sm ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
          {title && <h3 className="font-display text-[15px] font-semibold tracking-tight text-[var(--color-ink-900)]">{title}</h3>}
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  )
}
