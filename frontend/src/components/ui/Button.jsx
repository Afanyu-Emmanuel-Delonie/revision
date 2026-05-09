import { FiLoader } from 'react-icons/fi'

// ─── shared base ───────────────────────────────────────────────
const base = "inline-flex items-center justify-center gap-2 font-medium rounded-[var(--radius)] border cursor-pointer transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none"

// ─────────────────────────────────────────────────────────────────
// SIZES  — use these class strings directly on any button
// ─────────────────────────────────────────────────────────────────
// sm  → text-xs  px-3 py-1.5 h-8
// md  → text-sm  px-4 py-2   h-10
// lg  → text-base px-6 py-2.5 h-12

// ─────────────────────────────────────────────────────────────────
// VARIANT EXPORTS  — import the one you need, copy the className
// ─────────────────────────────────────────────────────────────────

// PRIMARY — filled dark red
export function BtnPrimary({ children, size = 'md', loading, disabled, onClick, type = 'button', fullWidth, className = '' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading}
      className={`${base} bg-[var(--accent)] text-white border-transparent hover:bg-[var(--accent-hover)] active:scale-[.98]
        ${size === 'sm' ? 'text-xs px-3 py-1.5 h-8' : size === 'lg' ? 'text-base px-6 py-2.5 h-12' : 'text-sm px-4 py-2 h-10'}
        ${fullWidth ? 'w-full' : ''} ${className}`}>
      {loading && <FiLoader className="animate-spin shrink-0" />}{children}
    </button>
  )
}

// SECONDARY — light red background
export function BtnSecondary({ children, size = 'md', loading, disabled, onClick, type = 'button', fullWidth, className = '' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading}
      className={`${base} bg-[var(--accent-light)] text-[var(--accent)] border-[var(--accent-border)] hover:bg-[var(--primary-100)] active:scale-[.98]
        ${size === 'sm' ? 'text-xs px-3 py-1.5 h-8' : size === 'lg' ? 'text-base px-6 py-2.5 h-12' : 'text-sm px-4 py-2 h-10'}
        ${fullWidth ? 'w-full' : ''} ${className}`}>
      {loading && <FiLoader className="animate-spin shrink-0" />}{children}
    </button>
  )
}

// OUTLINE — transparent with red border
export function BtnOutline({ children, size = 'md', loading, disabled, onClick, type = 'button', fullWidth, className = '' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading}
      className={`${base} bg-transparent text-[var(--accent)] border-[var(--accent)] hover:bg-[var(--accent-light)] active:scale-[.98]
        ${size === 'sm' ? 'text-xs px-3 py-1.5 h-8' : size === 'lg' ? 'text-base px-6 py-2.5 h-12' : 'text-sm px-4 py-2 h-10'}
        ${fullWidth ? 'w-full' : ''} ${className}`}>
      {loading && <FiLoader className="animate-spin shrink-0" />}{children}
    </button>
  )
}

// GHOST — no background, no border
export function BtnGhost({ children, size = 'md', loading, disabled, onClick, type = 'button', fullWidth, className = '' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading}
      className={`${base} bg-transparent text-[#111111] border-transparent hover:bg-[var(--bg-muted)] active:scale-[.98]
        ${size === 'sm' ? 'text-xs px-3 py-1.5 h-8' : size === 'lg' ? 'text-base px-6 py-2.5 h-12' : 'text-sm px-4 py-2 h-10'}
        ${fullWidth ? 'w-full' : ''} ${className}`}>
      {loading && <FiLoader className="animate-spin shrink-0" />}{children}
    </button>
  )
}

// DANGER — red filled
export function BtnDanger({ children, size = 'md', loading, disabled, onClick, type = 'button', fullWidth, className = '' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading}
      className={`${base} bg-[var(--danger)] text-white border-transparent hover:bg-[var(--danger-dark)] active:scale-[.98]
        ${size === 'sm' ? 'text-xs px-3 py-1.5 h-8' : size === 'lg' ? 'text-base px-6 py-2.5 h-12' : 'text-sm px-4 py-2 h-10'}
        ${fullWidth ? 'w-full' : ''} ${className}`}>
      {loading && <FiLoader className="animate-spin shrink-0" />}{children}
    </button>
  )
}

// SUCCESS — green filled
export function BtnSuccess({ children, size = 'md', loading, disabled, onClick, type = 'button', fullWidth, className = '' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading}
      className={`${base} bg-[var(--success)] text-white border-transparent hover:bg-[var(--success-dark)] active:scale-[.98]
        ${size === 'sm' ? 'text-xs px-3 py-1.5 h-8' : size === 'lg' ? 'text-base px-6 py-2.5 h-12' : 'text-sm px-4 py-2 h-10'}
        ${fullWidth ? 'w-full' : ''} ${className}`}>
      {loading && <FiLoader className="animate-spin shrink-0" />}{children}
    </button>
  )
}

// ICON ONLY — square button, no text
export function BtnIcon({ children, size = 'md', variant = 'ghost', disabled, onClick, type = 'button', className = '' }) {
  const variantClass = {
    primary: 'bg-[var(--accent)] text-white border-transparent hover:bg-[var(--accent-hover)]',
    outline: 'bg-transparent text-[var(--accent)] border-[var(--accent)] hover:bg-[var(--accent-light)]',
    ghost:   'bg-transparent text-[#111111] border-transparent hover:bg-[var(--bg-muted)]',
    danger:  'bg-transparent text-[var(--danger)] border-transparent hover:bg-[var(--danger-light)]',
  }[variant] ?? 'bg-transparent text-[#111111] border-transparent hover:bg-[var(--bg-muted)]'

  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={`${base} ${variantClass} active:scale-[.98]
        ${size === 'sm' ? 'w-8 h-8 p-1.5' : size === 'lg' ? 'w-12 h-12 p-2.5' : 'w-10 h-10 p-2'}
        ${className}`}>
      {children}
    </button>
  )
}

// ─────────────────────────────────────────────────────────────────
// DEFAULT EXPORT — generic Button (keeps old pages working)
// ─────────────────────────────────────────────────────────────────
export default function Button({ children, variant = 'primary', size = 'md', loading, iconOnly, fullWidth, disabled, onClick, type = 'button', className = '' }) {
  const v = {
    primary:   'bg-[var(--accent)] text-white border-transparent hover:bg-[var(--accent-hover)]',
    secondary: 'bg-[var(--accent-light)] text-[var(--accent)] border-[var(--accent-border)] hover:bg-[var(--primary-100)]',
    outline:   'bg-transparent text-[var(--accent)] border-[var(--accent)] hover:bg-[var(--accent-light)]',
    ghost:     'bg-transparent text-[#111111] border-transparent hover:bg-[var(--bg-muted)]',
    danger:    'bg-[var(--danger)] text-white border-transparent hover:bg-[var(--danger-dark)]',
    success:   'bg-[var(--success)] text-white border-transparent hover:bg-[var(--success-dark)]',
  }[variant]
  const s = iconOnly
    ? (size === 'sm' ? 'w-8 h-8 p-1.5' : size === 'lg' ? 'w-12 h-12 p-2.5' : 'w-10 h-10 p-2')
    : (size === 'sm' ? 'text-xs px-3 py-1.5 h-8' : size === 'lg' ? 'text-base px-6 py-2.5 h-12' : 'text-sm px-4 py-2 h-10')
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading}
      className={`${base} ${v} ${s} active:scale-[.98] ${fullWidth ? 'w-full' : ''} ${className}`}>
      {loading && <FiLoader className="animate-spin shrink-0" />}{children}
    </button>
  )
}
