import { FiLoader } from 'react-icons/fi'

const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-lg border cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed'
const sm   = 'text-xs px-3 py-1.5 h-8'
const md   = 'text-sm px-4 py-2 h-10'
const lg   = 'text-base px-5 py-2.5 h-12'
function sz(s) { return s === 'sm' ? sm : s === 'lg' ? lg : md }

export function BtnPrimary({ children, size='md', loading, disabled, onClick, type='button' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled||loading}
      className={`${base} ${sz(size)} bg-[#8B0000] text-white border-transparent hover:bg-[#6a0000] active:scale-[.98]`}>
      {loading && <FiLoader className="animate-spin" size={14}/>}{children}
    </button>
  )
}

export function BtnSecondary({ children, size='md', loading, disabled, onClick, type='button' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled||loading}
      className={`${base} ${sz(size)} bg-[#fff0f0] text-[#8B0000] border-[#ffd6d6] hover:bg-[#ffd6d6] active:scale-[.98]`}>
      {loading && <FiLoader className="animate-spin" size={14}/>}{children}
    </button>
  )
}

export function BtnOutline({ children, size='md', loading, disabled, onClick, type='button' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled||loading}
      className={`${base} ${sz(size)} bg-transparent text-[#8B0000] border-[#8B0000] hover:bg-[#fff0f0] active:scale-[.98]`}>
      {loading && <FiLoader className="animate-spin" size={14}/>}{children}
    </button>
  )
}

export function BtnGhost({ children, size='md', loading, disabled, onClick, type='button' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled||loading}
      className={`${base} ${sz(size)} bg-transparent text-[#111] border-transparent hover:bg-[#f4f4f5] active:scale-[.98]`}>
      {loading && <FiLoader className="animate-spin" size={14}/>}{children}
    </button>
  )
}

export function BtnDanger({ children, size='md', loading, disabled, onClick, type='button' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled||loading}
      className={`${base} ${sz(size)} bg-[#ef4444] text-white border-transparent hover:bg-[#dc2626] active:scale-[.98]`}>
      {loading && <FiLoader className="animate-spin" size={14}/>}{children}
    </button>
  )
}

export function BtnSuccess({ children, size='md', loading, disabled, onClick, type='button' }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled||loading}
      className={`${base} ${sz(size)} bg-[#10b981] text-white border-transparent hover:bg-[#059669] active:scale-[.98]`}>
      {loading && <FiLoader className="animate-spin" size={14}/>}{children}
    </button>
  )
}

// Square icon-only button
export function BtnIcon({ children, size='md', variant='ghost', disabled, onClick, type='button' }) {
  const v = {
    primary: 'bg-[#8B0000] text-white border-transparent hover:bg-[#6a0000]',
    outline: 'bg-transparent text-[#8B0000] border-[#8B0000] hover:bg-[#fff0f0]',
    ghost:   'bg-transparent text-[#111] border-transparent hover:bg-[#f4f4f5]',
    danger:  'bg-transparent text-[#ef4444] border-transparent hover:bg-[#fee2e2]',
  }[variant] ?? 'bg-transparent text-[#111] border-transparent hover:bg-[#f4f4f5]'
  const s = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10'
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={`${base} ${v} ${s} active:scale-[.98]`}>
      {children}
    </button>
  )
}
