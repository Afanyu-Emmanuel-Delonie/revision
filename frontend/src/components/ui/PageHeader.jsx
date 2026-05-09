import { FiChevronRight } from 'react-icons/fi'

/**
 * PageHeader
 * breadcrumbs: [{ label, href? }]
 * actions: ReactNode
 */
export default function PageHeader({ title, subtitle, breadcrumbs = [], actions }) {
  return (
    <div className="flex flex-col gap-2 pb-6 border-b border-[var(--border)]">
      {breadcrumbs.length > 0 && (
        <nav className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1">
              {i > 0 && <FiChevronRight size={12} />}
              {crumb.href
                ? <a href={crumb.href} className="hover:text-[var(--accent)] transition-colors">{crumb.label}</a>
                : <span className={i === breadcrumbs.length - 1 ? 'text-[var(--text-heading)] font-medium' : ''}>{crumb.label}</span>
              }
            </span>
          ))}
        </nav>
      )}

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-heading)]">{title}</h1>
          {subtitle && <p className="text-sm text-[var(--text-muted)] mt-1">{subtitle}</p>}
        </div>
        {actions && (
          <div className="flex items-center gap-2 shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}
