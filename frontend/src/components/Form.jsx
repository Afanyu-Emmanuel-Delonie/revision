// Form — card wrapper with title
export function Form({ title, description, onSubmit, children }) {
  return (
    <div className="bg-white border border-[#e4e4e7] rounded-xl shadow-sm p-6 flex flex-col gap-6">
      {(title || description) && (
        <div className="pb-4 border-b border-[#e4e4e7]">
          {title       && <h3 className="text-base font-semibold text-[#000]">{title}</h3>}
          {description && <p className="text-sm text-[#444] mt-0.5">{description}</p>}
        </div>
      )}
      <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
        {children}
      </form>
    </div>
  )
}

// FormGroup — responsive grid row
// cols: 1 | 2 | 3
export function FormGroup({ cols=2, children }) {
  const grid = { 1:'grid-cols-1', 2:'grid-cols-1 md:grid-cols-2', 3:'grid-cols-1 md:grid-cols-3' }[cols]
  return <div className={`grid gap-4 ${grid}`}>{children}</div>
}

// FormActions — right-aligned button row
export function FormActions({ children }) {
  return (
    <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#e4e4e7]">
      {children}
    </div>
  )
}
