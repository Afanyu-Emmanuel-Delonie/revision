import { useEffect } from 'react'
import { FiX } from 'react-icons/fi'
import { BtnGhost } from './Button'

// size: 'sm' | 'md' | 'lg'
export function Modal({ open, onClose, title, description, size='md', footer, children }) {
  useEffect(() => {
    if (!open) return
    const handler = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  const maxW = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' }[size]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}/>
      <div className={`relative w-full ${maxW} bg-white rounded-xl shadow-xl border border-[#e4e4e7] flex flex-col max-h-[90vh]`}>
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#e4e4e7] shrink-0">
          <div>
            {title       && <h3 className="text-base font-semibold text-[#000]">{title}</h3>}
            {description && <p className="text-sm text-[#444] mt-0.5">{description}</p>}
          </div>
          <BtnGhost size="sm" onClick={onClose}><FiX size={16}/></BtnGhost>
        </div>
        <div className="px-6 py-5 overflow-y-auto flex-1">{children}</div>
        {footer && (
          <div className="px-6 py-4 border-t border-[#e4e4e7] flex items-center justify-end gap-3 shrink-0 bg-[#fafafa] rounded-b-xl">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
