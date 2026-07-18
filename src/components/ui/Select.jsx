export function Select({
  label,
  icon: Icon,
  options = [],
  className = '',
  id,
  ...props
}) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <label className={`block space-y-2 ${className}`} htmlFor={selectId}>
      {label && (
        <span className="flex items-center gap-2 text-sm font-medium tracking-wide text-muted">
          {Icon && <Icon className="h-4 w-4 text-secondary" strokeWidth={1.75} />}
          {label}
        </span>
      )}
      <div className="relative">
        <select
          id={selectId}
          className="w-full appearance-none rounded-xl border border-white/10 bg-[#0F1219] px-4 py-3 pr-10 text-text outline-none transition-all duration-200 focus:border-primary/70 focus:shadow-[0_0_0_3px_rgba(122,59,255,0.25)]"
          {...props}
        >
          {options.map((opt) => {
            const value = typeof opt === 'object' ? opt.value : opt
            const labelText = typeof opt === 'object' ? opt.label : opt
            return (
              <option key={value} value={value}>
                {labelText}
              </option>
            )
          })}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-muted">
          ▾
        </span>
      </div>
    </label>
  )
}
