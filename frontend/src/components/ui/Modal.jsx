import { useEffect } from 'react'
import { FiX } from 'react-icons/fi'
import Button from './Button'

const sizes = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
}

export default function Modal({
  open,
  onClose,
  title,
  description,
  size = 'md',
  children,
  footer,
}) {
  // close on Escape
  useEffect(() => {
    if (!open) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`
          relative w-full ${sizes[size]}
          bg-[var(--surface)] rounded-[var(--radius-md)]
          shadow-[var(--shadow-lg)] border border-[var(--border)]
          flex flex-col max-h-[90vh]
        `}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[var(--border)] shrink-0">
          <div>
            {title && <h3 className="text-base font-semibold text-[var(--text-heading)]">{title}</h3>}
            {description && <p className="text-sm text-[var(--text-muted)] mt-0.5">{description}</p>}
          </div>
          <Button iconOnly variant="ghost" size="sm" onClick={onClose}>
            <FiX />
          </Button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 overflow-y-auto flex-1">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-6 py-4 border-t border-[var(--border)] flex items-center justify-end gap-3 shrink-0 bg-[var(--bg-subtle)] rounded-b-[var(--radius-md)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
