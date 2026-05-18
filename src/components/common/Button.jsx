import { cn } from '../../lib/utils.js'

const variants = {
  primary: 'bg-blue-700 text-white hover:bg-blue-800',
  secondary: 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50',
  ghost: 'text-slate-700 hover:bg-slate-100',
}

export function Button({
  as: Component = 'button',
  className,
  variant = 'primary',
  ...props
}) {
  return (
    <Component
      className={cn(
        'inline-flex min-h-10 items-center justify-center rounded-md px-4 text-sm font-semibold transition',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
