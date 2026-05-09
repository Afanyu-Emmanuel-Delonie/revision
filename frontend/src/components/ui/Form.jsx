/**
 * Form — wraps a <form> with consistent card styling
 * FormGroup — lays out fields in a responsive grid row
 */

export function Form({ title, description, onSubmit, children, className = '' }) {
  return (
    <div
      className={`
        bg-[var(--surface)] border border-[var(--border)]
        rounded-[var(--radius-md)] shadow-[var(--shadow)]
        p-6 flex flex-col gap-6 ${className}
      `}
    >
      {(title || description) && (
        <div className="flex flex-col gap-1 pb-4 border-b border-[var(--border)]">
          {title && <h3 className="text-lg font-semibold text-[var(--text-heading)]">{title}</h3>}
          {description && <p className="text-sm text-[var(--text-muted)]">{description}</p>}
        </div>
      )}

      <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
        {children}
      </form>
    </div>
  )
}

/**
 * FormGroup — puts fields side by side on md+ screens
 * cols: 1 | 2 | 3
 */
export function FormGroup({ cols = 2, children }) {
  const grid = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
  }
  return (
    <div className={`grid gap-4 ${grid[cols]}`}>
      {children}
    </div>
  )
}

/**
 * FormActions — right-aligned row for submit/cancel buttons
 */
export function FormActions({ children }) {
  return (
    <div className="flex items-center justify-end gap-3 pt-2 border-t border-[var(--border)]">
      {children}
    </div>
  )
}
