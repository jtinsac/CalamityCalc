export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}) {
  const variants = {
    primary:
      'bg-primary/90 hover:bg-primary text-white shadow-[0_0_20px_rgba(122,59,255,0.35)]',
    secondary:
      'bg-secondary/20 hover:bg-secondary/30 text-secondary border border-secondary/40',
    ghost: 'bg-transparent hover:bg-white/5 text-text',
  }

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
