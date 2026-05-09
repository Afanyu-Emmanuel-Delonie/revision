import { FiChevronDown } from 'react-icons/fi'

// ─────────────────────────────────────────────────────────────────
// DROPDOWN VARIANTS — one export per state
// All accept: label, helperText, options=[{value,label}],
//             placeholder, size ('sm'|'md'|'lg'), fullWidth, ...select props
// ─────────────────────────────────────────────────────────────────

const base = "w-full appearance-none rounded-[var(--radius)] border outline-none bg-white text-[#000000] transition-all duration-150 pr-9 disabled:opacity-50 disabled:cursor-not-allowed"

function sizeClass(size) {
  return size === 'sm' ? 'text-xs px-3 py-1.5 h-8' : size === 'lg' ? 'text-base px-4 py-2.5 h-12' : 'text-sm px-3 py-2 h-10'
}

function Wrap({ label, helperText, helperClass, fullWidth, children }) {
  return (
    <div className={`flex flex-col gap-1 ${fullWidth ? 'w-full' : ''}`}>
      {label && <label className="text-sm font-semibold text-[#000000]">{label}</label>}
      {children}
      {helperText && <p className={`text-xs ${helperClass}`}>{helperText}</p>}
    </div>
  )
}

function SelectInner({ options = [], placeholder = 'Select an option', size, borderClass, ...props }) {
  return (
    <div className="relative flex items-center">
      <select className={`${base} ${sizeClass(size)} ${borderClass}`} {...props}>
        <option value="" disabled>{placeholder}</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <FiChevronDown className="absolute right-3 text-[#444444] pointer-events-none" size={16} />
    </div>
  )
}

// DEFAULT — grey border
export function DropdownDefault({ label, helperText, options, placeholder, size = 'md', fullWidth, ...props }) {
  return (
    <Wrap label={label} helperText={helperText} helperClass="text-[#444444]" fullWidth={fullWidth}>
      <SelectInner options={options} placeholder={placeholder} size={size}
        borderClass="border-[var(--border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
        {...props} />
    </Wrap>
  )
}

// ERROR — red border
export function DropdownError({ label, helperText, options, placeholder, size = 'md', fullWidth, ...props }) {
  return (
    <Wrap label={label} helperText={helperText} helperClass="text-[var(--danger)]" fullWidth={fullWidth}>
      <SelectInner options={options} placeholder={placeholder} size={size}
        borderClass="border-[var(--danger)] focus:border-[var(--danger)] focus:ring-2 focus:ring-[var(--danger)]/20"
        {...props} />
    </Wrap>
  )
}

// SUCCESS — green border
export function DropdownSuccess({ label, helperText, options, placeholder, size = 'md', fullWidth, ...props }) {
  return (
    <Wrap label={label} helperText={helperText} helperClass="text-[var(--success)]" fullWidth={fullWidth}>
      <SelectInner options={options} placeholder={placeholder} size={size}
        borderClass="border-[var(--success)] focus:border-[var(--success)] focus:ring-2 focus:ring-[var(--success)]/20"
        {...props} />
    </Wrap>
  )
}

// ─────────────────────────────────────────────────────────────────
// DEFAULT EXPORT — keeps all existing pages working
// ─────────────────────────────────────────────────────────────────
export default function Dropdown({ label, helperText, options = [], placeholder = 'Select an option', state = 'default', size = 'md', fullWidth, id, className = '', ...props }) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-')
  const borderClass = state === 'error'   ? 'border-[var(--danger)]  focus:border-[var(--danger)]  focus:ring-2 focus:ring-[var(--danger)]/20'
                    : state === 'success' ? 'border-[var(--success)] focus:border-[var(--success)] focus:ring-2 focus:ring-[var(--success)]/20'
                    :                       'border-[var(--border)]  focus:border-[var(--accent)]  focus:ring-2 focus:ring-[var(--accent)]/20'
  const helperClass = state === 'error' ? 'text-[var(--danger)]' : state === 'success' ? 'text-[var(--success)]' : 'text-[#444444]'
  return (
    <div className={`flex flex-col gap-1 ${fullWidth ? 'w-full' : ''}`}>
      {label && <label htmlFor={selectId} className="text-sm font-semibold text-[#000000]">{label}</label>}
      <div className="relative flex items-center">
        <select id={selectId} className={`${base} ${sizeClass(size)} ${borderClass} ${className}`} {...props}>
          <option value="" disabled>{placeholder}</option>
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <FiChevronDown className="absolute right-3 text-[#444444] pointer-events-none" size={16} />
      </div>
      {helperText && <p className={`text-xs ${helperClass}`}>{helperText}</p>}
    </div>
  )
}
