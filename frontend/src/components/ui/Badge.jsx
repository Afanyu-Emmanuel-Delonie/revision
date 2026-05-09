// ─────────────────────────────────────────────────────────────────
// BADGE VARIANTS — one export per color, copy the one you need
// All accept: children, dot (bool), size ('sm'|'md'|'lg')
// ─────────────────────────────────────────────────────────────────

function sizeClass(size) {
  return size === 'sm' ? 'text-xs px-2 py-0.5' : size === 'lg' ? 'text-sm px-3 py-1' : 'text-xs px-2.5 py-1'
}

const base = "inline-flex items-center gap-1.5 font-medium rounded-full border"

// PRIMARY — red tint (matches brand)
export function BadgePrimary({ children, dot, size = 'md' }) {
  return (
    <span className={`${base} ${sizeClass(size)} bg-[var(--accent-light)] text-[var(--accent)] border-[var(--accent-border)]`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />}
      {children}
    </span>
  )
}

// SUCCESS — green
export function BadgeSuccess({ children, dot, size = 'md' }) {
  return (
    <span className={`${base} ${sizeClass(size)} bg-[var(--success-light)] text-[var(--success-dark)] border-[var(--success-light)]`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-[var(--success)] shrink-0" />}
      {children}
    </span>
  )
}

// WARNING — yellow
export function BadgeWarning({ children, dot, size = 'md' }) {
  return (
    <span className={`${base} ${sizeClass(size)} bg-[var(--warning-light)] text-[var(--warning-dark)] border-[var(--warning-light)]`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-[var(--warning)] shrink-0" />}
      {children}
    </span>
  )
}

// DANGER — red
export function BadgeDanger({ children, dot, size = 'md' }) {
  return (
    <span className={`${base} ${sizeClass(size)} bg-[var(--danger-light)] text-[var(--danger-dark)] border-[var(--danger-light)]`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-[var(--danger)] shrink-0" />}
      {children}
    </span>
  )
}

// INFO — blue
export function BadgeInfo({ children, dot, size = 'md' }) {
  return (
    <span className={`${base} ${sizeClass(size)} bg-[var(--info-light)] text-[var(--info-dark)] border-[var(--info-light)]`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-[var(--info)] shrink-0" />}
      {children}
    </span>
  )
}

// NEUTRAL — grey
export function BadgeNeutral({ children, dot, size = 'md' }) {
  return (
    <span className={`${base} ${sizeClass(size)} bg-[var(--bg-muted)] text-[#111111] border-[var(--border)]`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-[#444444] shrink-0" />}
      {children}
    </span>
  )
}

// ─────────────────────────────────────────────────────────────────
// DEFAULT EXPORT — keeps all existing pages working
// ─────────────────────────────────────────────────────────────────
export default function Badge({ children, variant = 'neutral', size = 'md', dot }) {
  const cls = {
    primary: 'bg-[var(--accent-light)] text-[var(--accent)] border-[var(--accent-border)]',
    success: 'bg-[var(--success-light)] text-[var(--success-dark)] border-[var(--success-light)]',
    warning: 'bg-[var(--warning-light)] text-[var(--warning-dark)] border-[var(--warning-light)]',
    danger:  'bg-[var(--danger-light)]  text-[var(--danger-dark)]  border-[var(--danger-light)]',
    info:    'bg-[var(--info-light)]    text-[var(--info-dark)]    border-[var(--info-light)]',
    neutral: 'bg-[var(--bg-muted)]      text-[#111111]             border-[var(--border)]',
  }[variant]
  const dotCls = { primary:'bg-[var(--accent)]', success:'bg-[var(--success)]', warning:'bg-[var(--warning)]', danger:'bg-[var(--danger)]', info:'bg-[var(--info)]', neutral:'bg-[#444444]' }[variant]
  return (
    <span className={`${base} ${sizeClass(size)} ${cls}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotCls}`} />}
      {children}
    </span>
  )
}
