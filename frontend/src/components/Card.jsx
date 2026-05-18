// ── PlainCard ──────────────────────────────────────────────────────
export function PlainCard({ children, className='' }) {
  return (
    <div className={`bg-white border border-[#e4e4e7] rounded-xl shadow-sm p-5 ${className}`}>
      {children}
    </div>
  )
}

// ── HeaderCard ─────────────────────────────────────────────────────
// title, subtitle, actions (node), hoverable
export function HeaderCard({ title, subtitle, actions, hoverable, children, className='' }) {
  return (
    <div className={`bg-white border border-[#e4e4e7] rounded-xl shadow-sm overflow-hidden ${hoverable ? 'hover:shadow-md hover:border-[#8B0000] transition-all cursor-pointer' : ''} ${className}`}>
      <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#e4e4e7]">
        <div>
          {title    && <h3 className="text-sm font-semibold text-[#000]">{title}</h3>}
          {subtitle && <p className="text-xs text-[#444] mt-0.5">{subtitle}</p>}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

// ── StatCard ───────────────────────────────────────────────────────
// label, value, icon (node), trend: { value: '+8%', up: bool }
export function StatCard({ label, value, icon, trend }) {
  return (
    <div className="bg-white border border-[#e4e4e7] rounded-xl shadow-sm p-5 flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#444]">{label}</p>
        <p className="text-2xl font-bold text-[#000] mt-1">{value}</p>
        {trend && (
          <p className={`text-xs mt-1 font-medium ${trend.up ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
            {trend.value}
          </p>
        )}
      </div>
      {icon && (
        <div className="w-10 h-10 rounded-lg bg-[#fff0f0] text-[#8B0000] flex items-center justify-center shrink-0">
          {icon}
        </div>
      )}
    </div>
  )
}
