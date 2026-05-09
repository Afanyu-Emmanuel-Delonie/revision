// ─────────────────────────────────────────────────────────────────
// BUILDING BLOCKS  (compose these to build any card)
// ─────────────────────────────────────────────────────────────────

export function Card({ children, className = '', hoverable = false }) {
  return (
    <div
      className={`
        bg-[var(--surface)] border border-[var(--border)]
        rounded-[var(--radius-md)] shadow-[var(--shadow-sm)] overflow-hidden
        ${hoverable ? 'transition-shadow duration-200 hover:shadow-[var(--shadow-md)] cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}

export function CardHeader({ title, subtitle, actions, className = '' }) {
  return (
    <div className={`flex items-start justify-between gap-4 px-5 py-4 border-b border-[var(--border)] ${className}`}>
      <div>
        {title    && <h3 className="text-base font-semibold text-[var(--text-heading)]">{title}</h3>}
        {subtitle && <p  className="text-sm text-[var(--text-muted)] mt-0.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  )
}

export function CardBody({ children, className = '' }) {
  return (
    <div className={`px-5 py-4 ${className}`}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-5 py-3 border-t border-[var(--border)] bg-[var(--bg-subtle)] ${className}`}>
      {children}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// CARD TYPE 1 — Plain card (no header, no footer)
// Use for: simple info blocks, stats, short messages
// <PlainCard>  any content  </PlainCard>
// ─────────────────────────────────────────────────────────────────
export function PlainCard({ children, className = '', hoverable = false }) {
  return (
    <Card hoverable={hoverable} className={className}>
      <CardBody>
        {children}
      </CardBody>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────
// CARD TYPE 2 — Header only card (no footer)
// Use for: settings panels, detail views, lists with a title
// <HeaderCard title='' subtitle='' actions={}>  body content  </HeaderCard>
// ─────────────────────────────────────────────────────────────────
export function HeaderCard({ title, subtitle, actions, children, className = '', hoverable = false }) {
  return (
    <Card hoverable={hoverable} className={className}>
      <CardHeader title={title} subtitle={subtitle} actions={actions} />
      <CardBody>{children}</CardBody>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────
// CARD TYPE 3 — Footer only card (no header)
// Use for: action cards, confirmation prompts, CTA blocks
// <FooterCard footer={<Button>...</Button>}>  body content  </FooterCard>
// ─────────────────────────────────────────────────────────────────
export function FooterCard({ children, footer, className = '', hoverable = false }) {
  return (
    <Card hoverable={hoverable} className={className}>
      <CardBody>{children}</CardBody>
      <CardFooter>{footer}</CardFooter>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────
// CARD TYPE 4 — Full card (header + body + footer)
// Use for: forms inside cards, detailed records, dashboards
// <FullCard title='' subtitle='' actions={} footer={}>  body  </FullCard>
// ─────────────────────────────────────────────────────────────────
export function FullCard({ title, subtitle, actions, footer, children, className = '', hoverable = false }) {
  return (
    <Card hoverable={hoverable} className={className}>
      <CardHeader title={title} subtitle={subtitle} actions={actions} />
      <CardBody>{children}</CardBody>
      <CardFooter>{footer}</CardFooter>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────
// CARD TYPE 5 — Image card (top image + body + optional footer)
// Use for: course cards, teacher profiles, announcements
// <ImageCard src='' alt='' title='' subtitle='' footer={}>  body  </ImageCard>
// ─────────────────────────────────────────────────────────────────
export function ImageCard({ src, alt = '', title, subtitle, footer, children, className = '', hoverable = false }) {
  return (
    <Card hoverable={hoverable} className={className}>
      {src && (
        <div className="w-full h-40 overflow-hidden bg-[var(--bg-muted)]">
          <img src={src} alt={alt} className="w-full h-full object-cover" />
        </div>
      )}
      {/* colored banner fallback when no image */}
      {!src && (
        <div className="w-full h-40 bg-gradient-to-br from-[var(--primary-600)] to-[var(--primary-400)] flex items-center justify-center">
          <span className="text-white text-4xl font-bold opacity-30">
            {title?.[0]?.toUpperCase() ?? '?'}
          </span>
        </div>
      )}
      <CardBody>
        {title    && <h3 className="text-base font-semibold text-[var(--text-heading)]">{title}</h3>}
        {subtitle && <p  className="text-sm text-[var(--text-muted)] mt-0.5">{subtitle}</p>}
        {children && <div className="mt-3">{children}</div>}
      </CardBody>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────
// STAT CARD — metric display with icon and trend
// <StatCard label='' value='' icon={<FiUsers/>} trend={{value:'+8%', up:true}} />
// ─────────────────────────────────────────────────────────────────
export function StatCard({ label, value, icon, trend, className = '' }) {
  return (
    <Card className={className}>
      <CardBody className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-[var(--text-muted)]">{label}</span>
          <span className="text-2xl font-bold text-[var(--text-heading)]">{value}</span>
          {trend && (
            <span className={`text-xs font-medium ${trend.up ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
              {trend.up ? '▲' : '▼'} {trend.value}
            </span>
          )}
        </div>
        {icon && (
          <div className="w-12 h-12 rounded-[var(--radius)] bg-[var(--accent-light)] text-[var(--accent)] flex items-center justify-center text-xl shrink-0">
            {icon}
          </div>
        )}
      </CardBody>
    </Card>
  )
}
