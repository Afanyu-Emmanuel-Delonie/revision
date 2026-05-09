// ─────────────────────────────────────────────────────────────────
// INPUT VARIANTS — one export per state, copy the one you need
// All accept: label, helperText, leftIcon, rightIcon, fullWidth,
//             size ('sm'|'md'|'lg'), disabled, ...native input props
// ─────────────────────────────────────────────────────────────────

const base = "w-full rounded-[var(--radius)] border outline-none transition-all duration-150 text-[#000000] placeholder:text-[#444444] disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[var(--bg-muted)]"

function Wrap({ label, helperText, helperClass, fullWidth, children }) {
  return (
    <div className={`flex flex-col gap-1 ${fullWidth ? 'w-full' : ''}`}>
      {label && <label className="text-sm font-semibold text-[#000000]">{label}</label>}
      {children}
      {helperText && <p className={`text-xs ${helperClass}`}>{helperText}</p>}
    </div>
  )
}

function sizeClass(size) {
  return size === 'sm' ? 'text-xs px-3 py-1.5 h-8' : size === 'lg' ? 'text-base px-4 py-2.5 h-12' : 'text-sm px-3 py-2 h-10'
}

// DEFAULT — grey border, accent focus ring
export function InputDefault({ label, helperText, leftIcon, rightIcon, fullWidth, size = 'md', ...props }) {
  return (
    <Wrap label={label} helperText={helperText} helperClass="text-[#444444]" fullWidth={fullWidth}>
      <div className="relative flex items-center">
        {leftIcon  && <span className="absolute left-3 text-[#444444] pointer-events-none">{leftIcon}</span>}
        <input className={`${base} ${sizeClass(size)} border-[var(--border)] bg-white focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 ${leftIcon ? 'pl-9' : ''} ${rightIcon ? 'pr-9' : ''}`} {...props} />
        {rightIcon && <span className="absolute right-3 text-[#444444] pointer-events-none">{rightIcon}</span>}
      </div>
    </Wrap>
  )
}

// ERROR — red border, red helper text
export function InputError({ label, helperText, leftIcon, rightIcon, fullWidth, size = 'md', ...props }) {
  return (
    <Wrap label={label} helperText={helperText} helperClass="text-[var(--danger)]" fullWidth={fullWidth}>
      <div className="relative flex items-center">
        {leftIcon  && <span className="absolute left-3 text-[#444444] pointer-events-none">{leftIcon}</span>}
        <input className={`${base} ${sizeClass(size)} border-[var(--danger)] bg-white focus:border-[var(--danger)] focus:ring-2 focus:ring-[var(--danger)]/20 ${leftIcon ? 'pl-9' : ''} ${rightIcon ? 'pr-9' : ''}`} {...props} />
        {rightIcon && <span className="absolute right-3 text-[#444444] pointer-events-none">{rightIcon}</span>}
      </div>
    </Wrap>
  )
}

// SUCCESS — green border, green helper text
export function InputSuccess({ label, helperText, leftIcon, rightIcon, fullWidth, size = 'md', ...props }) {
  return (
    <Wrap label={label} helperText={helperText} helperClass="text-[var(--success)]" fullWidth={fullWidth}>
      <div className="relative flex items-center">
        {leftIcon  && <span className="absolute left-3 text-[#444444] pointer-events-none">{leftIcon}</span>}
        <input className={`${base} ${sizeClass(size)} border-[var(--success)] bg-white focus:border-[var(--success)] focus:ring-2 focus:ring-[var(--success)]/20 ${leftIcon ? 'pl-9' : ''} ${rightIcon ? 'pr-9' : ''}`} {...props} />
        {rightIcon && <span className="absolute right-3 text-[#444444] pointer-events-none">{rightIcon}</span>}
      </div>
    </Wrap>
  )
}

// ─────────────────────────────────────────────────────────────────
// DEFAULT EXPORT — keeps all existing pages working
// ─────────────────────────────────────────────────────────────────
export default function Input({ label, helperText, state = 'default', size = 'md', leftIcon, rightIcon, fullWidth, id, className = '', ...props }) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
  const borderClass = state === 'error'   ? 'border-[var(--danger)]  focus:border-[var(--danger)]  focus:ring-2 focus:ring-[var(--danger)]/20'
                    : state === 'success' ? 'border-[var(--success)] focus:border-[var(--success)] focus:ring-2 focus:ring-[var(--success)]/20'
                    :                       'border-[var(--border)]  focus:border-[var(--accent)]  focus:ring-2 focus:ring-[var(--accent)]/20'
  const helperClass = state === 'error' ? 'text-[var(--danger)]' : state === 'success' ? 'text-[var(--success)]' : 'text-[#444444]'
  return (
    <div className={`flex flex-col gap-1 ${fullWidth ? 'w-full' : ''}`}>
      {label && <label htmlFor={inputId} className="text-sm font-semibold text-[#000000]">{label}</label>}
      <div className="relative flex items-center">
        {leftIcon  && <span className="absolute left-3 text-[#444444] pointer-events-none">{leftIcon}</span>}
        <input id={inputId} className={`${base} ${sizeClass(size)} ${borderClass} bg-white ${leftIcon ? 'pl-9' : ''} ${rightIcon ? 'pr-9' : ''} ${className}`} {...props} />
        {rightIcon && <span className="absolute right-3 text-[#444444] pointer-events-none">{rightIcon}</span>}
      </div>
      {helperText && <p className={`text-xs ${helperClass}`}>{helperText}</p>}
    </div>
  )
}
