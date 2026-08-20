import { useRef, useState, useEffect } from 'react'
import { Eraser } from 'lucide-react'

export default function SignaturePad({ onChange }) {
  const canvasRef = useRef(null)
  const [dessine, setDessine] = useState(false)
  const traceRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.lineWidth = 2.2
    ctx.lineCap = 'round'
    ctx.strokeStyle = '#0f1b2d'
  }, [])

  const position = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const point = e.touches ? e.touches[0] : e
    return { x: point.clientX - rect.left, y: point.clientY - rect.top }
  }

  const commencer = (e) => {
    e.preventDefault()
    traceRef.current = true
    const ctx = canvasRef.current.getContext('2d')
    const { x, y } = position(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const tracer = (e) => {
    if (!traceRef.current) return
    e.preventDefault()
    const ctx = canvasRef.current.getContext('2d')
    const { x, y } = position(e)
    ctx.lineTo(x, y)
    ctx.stroke()
    if (!dessine) setDessine(true)
  }

  const terminer = () => {
    if (!traceRef.current) return
    traceRef.current = false
    onChange(canvasRef.current.toDataURL('image/png'))
  }

  const effacer = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setDessine(false)
    onChange(null)
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-lg border-2 border-dashed border-black/15 bg-[repeating-linear-gradient(0deg,transparent,transparent_27px,rgba(0,0,0,0.04)_28px)]">
        <canvas
          ref={canvasRef}
          width={472}
          height={140}
          className="block w-full touch-none"
          onMouseDown={commencer}
          onMouseMove={tracer}
          onMouseUp={terminer}
          onMouseLeave={terminer}
          onTouchStart={commencer}
          onTouchMove={tracer}
          onTouchEnd={terminer}
        />
        {!dessine && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-[var(--color-ink-600)]/50">
            Signez ici avec la souris ou le doigt
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={effacer}
        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-600)] hover:text-[var(--color-danger-500)]"
      >
        <Eraser size={12} /> Effacer
      </button>
    </div>
  )
}
