import { useState } from 'react'
import { FiCheckCircle, FiAlertCircle, FiAlertTriangle, FiInfo, FiX } from 'react-icons/fi'

// ── Badge ──────────────────────────────────────────────────────────
// variant: 'success' | 'warning' | 'danger' | 'info' | 'primary' | 'neutral'
export function Badge({ children, variant='neutral', dot }) {
  const styles = {
    success: 'bg-[#d1fae5] text-[#065f46] border-[#d1fae5]',
    warning: 'bg-[#fef3c7] text-[#92400e] border-[#fef3c7]',
    danger:  'bg-[#fee2e2] text-[#991b1b] border-[#fee2e2]',
    info:    'bg-[#dbeafe] text-[#1e40af] border-[#dbeafe]',
    primary: 'bg-[#fff0f0] text-[#8B0000] border-[#ffd6d6]',
    neutral: 'bg-[#f4f4f5] text-[#111]   border-[#e4e4e7]',
  }[variant]
  const dot_color = {
    success:'bg-[#10b981]', warning:'bg-[#f59e0b]', danger:'bg-[#ef4444]',
    info:'bg-[#3b82f6]', primary:'bg-[#8B0000]', neutral:'bg-[#444]',
  }[variant]
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${styles}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot_color}`}/>}
      {children}
    </span>
  )
}

// ── Alert ──────────────────────────────────────────────────────────
// variant: 'info' | 'success' | 'warning' | 'danger'
export function Alert({ children, variant='info', title, dismissible }) {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  const map = {
    info:    { cls: 'bg-[#dbeafe] border-[#3b82f6] text-[#1e40af]',    Icon: FiInfo          },
    success: { cls: 'bg-[#d1fae5] border-[#10b981] text-[#065f46]',    Icon: FiCheckCircle   },
    warning: { cls: 'bg-[#fef3c7] border-[#f59e0b] text-[#92400e]',    Icon: FiAlertTriangle },
    danger:  { cls: 'bg-[#fee2e2] border-[#ef4444] text-[#991b1b]',    Icon: FiAlertCircle   },
  }[variant]

  return (
    <div className={`flex gap-3 p-4 rounded-lg border-l-4 ${map.cls}`}>
      <map.Icon className="shrink-0 mt-0.5" size={18}/>
      <div className="flex-1 text-sm">
        {title    && <p className="font-semibold mb-0.5">{title}</p>}
        {children && <p className="opacity-90">{children}</p>}
      </div>
      {dismissible && (
        <button onClick={() => setVisible(false)} className="shrink-0 opacity-60 hover:opacity-100 cursor-pointer">
          <FiX size={16}/>
        </button>
      )}
    </div>
  )
}
