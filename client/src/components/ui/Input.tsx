import { forwardRef, InputHTMLAttributes, useId } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className = '', id, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id || generatedId
    return (
    <div className="flex flex-col gap-1">
      {label && <label htmlFor={inputId} className="text-sm font-medium text-slate-700">{label}</label>}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${inputId}-message` : undefined}
        className={`block w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-colors ${error ? 'border-red-400 bg-red-50' : 'border-slate-300 bg-white hover:border-slate-400'} ${className}`}
        {...props}
      />
      {error && <p id={`${inputId}-message`} role="alert" className="aurum-error text-xs text-red-600">{error}</p>}
      {hint && !error && <p id={`${inputId}-message`} className="text-xs text-slate-400">{hint}</p>}
    </div>
    )
  },
)
Input.displayName = 'Input'
export default Input
