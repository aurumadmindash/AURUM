import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'

type ToastKind = 'success' | 'error' | 'info'
interface ToastItem { id: number; kind: ToastKind; message: string; closing?: boolean }
const ToastContext = createContext<(kind: ToastKind, message: string) => void>(() => {})

export function useToast() {
  const push = useContext(ToastContext)
  return { success: (m: string) => push('success', m), error: (m: string) => push('error', m), info: (m: string) => push('info', m) }
}

const kindStyles: Record<ToastKind, { bar: string; icon: React.ReactNode }> = {
  success: { bar: 'bg-emerald-500', icon: <CheckCircle className="w-4 h-4 text-emerald-500 aurum-success-check" /> },
  error: { bar: 'bg-red-500', icon: <AlertCircle className="w-4 h-4 text-red-500" /> },
  info: { bar: 'bg-sky-500', icon: <Info className="w-4 h-4 text-sky-500" /> },
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const sequence = useRef(0)
  const expiry = useRef(new Map<number, number>())
  const exits = useRef(new Map<number, number>())
  const dismiss = useCallback((id: number) => {
    if (exits.current.has(id)) return
    const timer = expiry.current.get(id)
    if (timer !== undefined) window.clearTimeout(timer)
    expiry.current.delete(id)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setToasts(items => items.filter(item => item.id !== id))
      return
    }
    setToasts(items => items.map(item => item.id === id ? { ...item, closing: true } : item))
    exits.current.set(id, window.setTimeout(() => {
      setToasts(items => items.filter(item => item.id !== id))
      exits.current.delete(id)
    }, 180))
  }, [])
  const push = useCallback((kind: ToastKind, message: string) => {
    const id = ++sequence.current
    setToasts(items => [...items.slice(-3), { id, kind, message }])
    expiry.current.set(id, window.setTimeout(() => dismiss(id), 4000))
  }, [dismiss])
  useEffect(() => () => {
    expiry.current.forEach(timer => window.clearTimeout(timer))
    exits.current.forEach(timer => window.clearTimeout(timer))
    expiry.current.clear(); exits.current.clear()
  }, [])
  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-[calc(100vw-2rem)] max-w-sm">
        {toasts.map(t => (
          <div key={t.id} data-closing={!!t.closing} role={t.kind === 'error' ? 'alert' : 'status'} className="aurum-toast flex items-center gap-3 bg-white rounded-xl shadow-card-lg border border-slate-100 pl-0 pr-3 py-3 overflow-hidden">
            <div className={`w-1 self-stretch shrink-0 rounded-full ml-0 ${kindStyles[t.kind].bar}`} />
            <span aria-hidden="true" className="shrink-0">{kindStyles[t.kind].icon}</span>
            <p className="text-sm text-slate-700 flex-1 leading-snug">{t.message}</p>
            <button type="button" aria-label="Dismiss notification" disabled={t.closing} onClick={() => dismiss(t.id)} className="aurum-action p-1 rounded hover:bg-slate-100 text-slate-300 hover:text-slate-500 shrink-0">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
