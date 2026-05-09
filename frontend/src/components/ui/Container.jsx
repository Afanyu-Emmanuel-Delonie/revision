/**
 * PageContainer — full page wrapper with max-width and padding
 * maxWidth: 'sm' | 'md' | 'lg' | 'xl' | 'full'
 */
const widths = {
  sm:   'max-w-2xl',
  md:   'max-w-4xl',
  lg:   'max-w-6xl',
  xl:   'max-w-7xl',
  full: 'max-w-full',
}

export function PageContainer({ children, maxWidth = 'lg', className = '' }) {
  return (
    <div className={`w-full ${widths[maxWidth]} mx-auto px-4 md:px-8 py-8 ${className}`}>
      {children}
    </div>
  )
}

/**
 * Section — vertical stack with a gap, optional top divider
 */
export function Section({ children, divider = false, className = '' }) {
  return (
    <section className={`flex flex-col gap-6 ${divider ? 'pt-6 border-t border-[var(--border)]' : ''} ${className}`}>
      {children}
    </section>
  )
}

/**
 * SectionHeader — title + optional description + optional actions
 */
export function SectionHeader({ title, description, actions }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-[var(--text-heading)]">{title}</h2>
        {description && <p className="text-sm text-[var(--text-muted)]">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  )
}

/**
 * Grid — responsive column grid
 * cols: 1 | 2 | 3 | 4
 */
const gridCols = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}

export function Grid({ children, cols = 3, gap = 4, className = '' }) {
  return (
    <div className={`grid ${gridCols[cols]} gap-${gap} ${className}`}>
      {children}
    </div>
  )
}

/**
 * Divider — horizontal rule
 */
export function Divider({ label, className = '' }) {
  if (label) {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="flex-1 h-px bg-[var(--border)]" />
        <span className="text-xs text-[var(--text-muted)] font-medium">{label}</span>
        <div className="flex-1 h-px bg-[var(--border)]" />
      </div>
    )
  }
  return <hr className={`border-[var(--border)] ${className}`} />
}
