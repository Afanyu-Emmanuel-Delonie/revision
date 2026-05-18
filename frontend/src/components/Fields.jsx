import { FiChevronDown } from 'react-icons/fi'

// ── Input ──────────────────────────────────────────────────────────
// state: 'default' | 'error' | 'success'
export function Input({ label, helperText, state='default', leftIcon, rightIcon, fullWidth, ...props }) {
  const border =
    state === 'error'   ? 'border-[#ef4444] focus:ring-[#ef4444]/20' :
    state === 'success' ? 'border-[#10b981] focus:ring-[#10b981]/20' :
                          'border-[#e4e4e7] focus:border-[#8B0000] focus:ring-[#8B0000]/20'
  const helper =
    state === 'error'   ? 'text-[#ef4444]' :
    state === 'success' ? 'text-[#10b981]' : 'text-[#444]'

  return (
    <div className={`flex flex-col gap-1 ${fullWidth ? 'w-full' : ''}`}>
      {label && <label className="text-sm font-semibold text-[#000]">{label}</label>}
      <div className="relative flex items-center">
        {leftIcon  && <span className="absolute left-3 text-[#444] pointer-events-none">{leftIcon}</span>}
        <input
          className={`w-full rounded-lg border bg-white text-[#000] placeholder:text-[#888] text-sm px-3 py-2 h-10 outline-none focus:ring-2 transition-all ${border} ${leftIcon ? 'pl-9' : ''} ${rightIcon ? 'pr-9' : ''}`}
          {...props}
        />
        {rightIcon && <span className="absolute right-3 text-[#444] pointer-events-none">{rightIcon}</span>}
      </div>
      {helperText && <p className={`text-xs ${helper}`}>{helperText}</p>}
    </div>
  )
}

// ── Dropdown ───────────────────────────────────────────────────────
// options: [{ value, label }]
// state: 'default' | 'error' | 'success'
export function Dropdown({ label, helperText, state='default', options=[], placeholder='Select an option', fullWidth, ...props }) {
  const border =
    state === 'error'   ? 'border-[#ef4444] focus:ring-[#ef4444]/20' :
    state === 'success' ? 'border-[#10b981] focus:ring-[#10b981]/20' :
                          'border-[#e4e4e7] focus:border-[#8B0000] focus:ring-[#8B0000]/20'
  const helper =
    state === 'error'   ? 'text-[#ef4444]' :
    state === 'success' ? 'text-[#10b981]' : 'text-[#444]'

  return (
    <div className={`flex flex-col gap-1 ${fullWidth ? 'w-full' : ''}`}>
      {label && <label className="text-sm font-semibold text-[#000]">{label}</label>}
      <div className="relative flex items-center">
        <select
          className={`w-full appearance-none rounded-lg border bg-white text-[#000] text-sm px-3 py-2 h-10 pr-9 outline-none focus:ring-2 transition-all ${border}`}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <FiChevronDown className="absolute right-3 text-[#444] pointer-events-none" size={16}/>
      </div>
      {helperText && <p className={`text-xs ${helper}`}>{helperText}</p>}
    </div>
  )
}
