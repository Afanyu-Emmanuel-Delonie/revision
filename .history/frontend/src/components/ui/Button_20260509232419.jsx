function getButtonText(children) {
  if (typeof children === 'string' || typeof children === 'number') return children
  if (Array.isArray(children)) return children.map(getButtonText).join('').trim()
  return ''
}

export default function Button({
  name,
  color = 'filled',
  variant,
  children,
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  fullWidth = false,
  className = '',
}) {
  const buttonColor = variant ?? color
  const text = name ?? getButtonText(children) ?? 'Button'

  const colors = {
    filled: 'bg-[var(--accent)] hover:bg-[var(--accent-hover)]',
    primary: 'bg-[var(--accent)] hover:bg-[var(--accent-hover)]',
    outline: 'bg-[var(--accent)] hover:bg-[var(--accent-hover)]',
    ghost: 'bg-[var(--accent)] hover:bg-[var(--accent-hover)]',
    danger: 'bg-[var(--danger)] hover:bg-[var(--danger-dark)]',
    success: 'bg-[var(--success)] hover:bg-[var(--success-dark)]',
    secondary: 'bg-[var(--accent)] hover:bg-[var(--accent-hover)]',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex h-10 items-center justify-center rounded-[var(--radius)]
        border border-transparent px-4 py-2 text-sm font-medium text-white transition-colors
        disabled:cursor-not-allowed disabled:opacity-50
        ${colors[buttonColor] ?? colors.filled}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {loading ? 'Loading...' : text}
    </button>
  )
}

export const FilledButton = Button
export const OutlineButton = Button
export const GhostButton = Button
export const DangerButton = Button
export const SuccessButton = Button
export const SecondaryButton = Button
export const IconButton = Button

export const BtnPrimary = Button
export const BtnOutline = Button
export const BtnGhost = Button
export const BtnDanger = Button
export const BtnSuccess = Button
export const BtnSecondary = Button
export const BtnIcon = Button
