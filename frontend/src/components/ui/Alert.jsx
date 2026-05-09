import { useState } from 'react'
import { FiCheckCircle, FiAlertCircle, FiAlertTriangle, FiInfo, FiX } from 'react-icons/fi'

// ─────────────────────────────────────────────────────────────────
// ALERT VARIANTS — one export per type, copy the one you need
// All accept: title (string), dismissible (bool), children
// ─────────────────────────────────────────────────────────────────

function AlertBase({ icon: Icon, colorClass, title, dismissible, children }) {
  const [visible, setVisible] = useState(true)
  if (!visible) return null
  return (
    <div className={`flex gap-3 p-4 rounded-[var(--radius)] border-l-4 ${colorClass}`}>
      <Icon className="shrink-0 mt-0.5" size={18} />
      <div className="flex-1 text-sm">
        {title    && <p className="font-semibold mb-0.5">{title}</p>}
        {children && <p className="opacity-90">{children}</p>}
      </div>
      {dismissible && (
        <button onClick={() => setVisible(false)} className="shrink-0 opacity-60 hover:opacity-100 cursor-pointer">
          <FiX size={16} />
        </button>
      )}
    </div>
  )
}

// INFO — blue
export function AlertInfo({ title, dismissible, children }) {
  return <AlertBase icon={FiInfo} colorClass="bg-[var(--info-light)] border-[var(--info)] text-[var(--info-dark)]" title={title} dismissible={dismissible}>{children}</AlertBase>
}

// SUCCESS — green
export function AlertSuccess({ title, dismissible, children }) {
  return <AlertBase icon={FiCheckCircle} colorClass="bg-[var(--success-light)] border-[var(--success)] text-[var(--success-dark)]" title={title} dismissible={dismissible}>{children}</AlertBase>
}

// WARNING — yellow
export function AlertWarning({ title, dismissible, children }) {
  return <AlertBase icon={FiAlertTriangle} colorClass="bg-[var(--warning-light)] border-[var(--warning)] text-[var(--warning-dark)]" title={title} dismissible={dismissible}>{children}</AlertBase>
}

// DANGER — red
export function AlertDanger({ title, dismissible, children }) {
  return <AlertBase icon={FiAlertCircle} colorClass="bg-[var(--danger-light)] border-[var(--danger)] text-[var(--danger-dark)]" title={title} dismissible={dismissible}>{children}</AlertBase>
}

// ─────────────────────────────────────────────────────────────────
// DEFAULT EXPORT — keeps all existing pages working
// ─────────────────────────────────────────────────────────────────
export default function Alert({ variant = 'info', title, dismissible, children }) {
  const map = {
    info:    { icon: FiInfo,          cls: 'bg-[var(--info-light)]    border-[var(--info)]    text-[var(--info-dark)]'    },
    success: { icon: FiCheckCircle,   cls: 'bg-[var(--success-light)] border-[var(--success)] text-[var(--success-dark)]' },
    warning: { icon: FiAlertTriangle, cls: 'bg-[var(--warning-light)] border-[var(--warning)] text-[var(--warning-dark)]' },
    danger:  { icon: FiAlertCircle,   cls: 'bg-[var(--danger-light)]  border-[var(--danger)]  text-[var(--danger-dark)]'  },
  }
  const { icon, cls } = map[variant]
  return <AlertBase icon={icon} colorClass={cls} title={title} dismissible={dismissible}>{children}</AlertBase>
}
