export function Input({
  label,
  icon: Icon,
  className = '',
  id,
  ...props
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <label className={`block space-y-2 ${className}`} htmlFor={inputId}>
      {label && (
        <span className="flex items-center gap-2 text-sm font-medium tracking-wide text-muted">
          {Icon && <Icon className="h-4 w-4 text-secondary" strokeWidth={1.75} />}
          {label}
        </span>
      )}
      <input
        id={inputId}
        className="w-full rounded-xl border border-white/10 bg-[#0F1219] px-4 py-3 text-text outline-none transition-all duration-200 placeholder:text-muted/50 focus:border-primary/70 focus:shadow-[0_0_0_3px_rgba(122,59,255,0.25)]"
        {...props}
      />
    </label>
  )
}
