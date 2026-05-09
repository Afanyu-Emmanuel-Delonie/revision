const sizes = {
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
}

function getInitials(name = '') {
  return name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() ?? '')
    .join('')
}

// Deterministic color from name
const bgColors = [
  'bg-[var(--primary-600)]',
  'bg-[var(--info)]',
  'bg-[var(--success)]',
  'bg-[var(--warning)]',
  'bg-[var(--danger)]',
]
function colorFromName(name = '') {
  const i = name.charCodeAt(0) % bgColors.length
  return bgColors[i]
}

export function Avatar({ name, src, size = 'md', className = '' }) {
  return (
    <div
      className={`
        ${sizes[size]} rounded-full flex items-center justify-center
        font-semibold text-white shrink-0 overflow-hidden
        ${src ? '' : colorFromName(name)}
        ${className}
      `}
    >
      {src
        ? <img src={src} alt={name} className="w-full h-full object-cover" />
        : getInitials(name)
      }
    </div>
  )
}

/**
 * AvatarGroup — stacked avatars with overflow count
 */
export function AvatarGroup({ names = [], max = 4, size = 'md' }) {
  const visible = names.slice(0, max)
  const overflow = names.length - max

  return (
    <div className="flex items-center">
      {visible.map((name, i) => (
        <div key={i} className="-ml-2 first:ml-0 ring-2 ring-[var(--surface)] rounded-full">
          <Avatar name={name} size={size} />
        </div>
      ))}
      {overflow > 0 && (
        <div
          className={`
            -ml-2 ring-2 ring-[var(--surface)] rounded-full
            ${sizes[size]} flex items-center justify-center
            bg-[var(--bg-muted)] text-[var(--text)] font-semibold text-xs
          `}
        >
          +{overflow}
        </div>
      )}
    </div>
  )
}
