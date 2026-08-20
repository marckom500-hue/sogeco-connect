const variants = {
  primary: 'bg-[var(--color-signal-500)] text-white hover:bg-[var(--color-signal-600)]',
  ghost: 'bg-transparent text-[var(--color-ink-800)] hover:bg-black/5',
  outline: 'border border-black/10 text-[var(--color-ink-800)] hover:bg-black/5',
  danger: 'bg-[var(--color-danger-500)] text-white hover:opacity-90',
}

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
