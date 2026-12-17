import { Loader2 } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean
}

export function PrimaryButton({ loading, disabled, children, className = '', ...rest }: PrimaryButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled || loading}
      className={`flex h-12 w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-brand-500 to-brand-700 text-base font-bold text-white shadow-[0_6px_14px_rgba(21,96,230,0.3)] transition active:scale-[0.98] disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none md:h-14 md:text-lg ${className}`}
      {...rest}
    >
      {loading && <Loader2 className="size-5 animate-spin" />}
      {children}
    </button>
  )
}
