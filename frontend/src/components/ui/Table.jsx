import { useState, useMemo } from 'react'
import { FiChevronUp, FiChevronDown, FiSearch, FiColumns } from 'react-icons/fi'

// ─────────────────────────────────────────────────────────────────
// TABLE TYPE 1 — SimpleTable
// No search, no sort, no column toggle. Just data in a table.
//
// columns: [{ key, label, render?: (row) => node }]
// data:    array of objects
// actions: (row) => node   — optional right-aligned column
// loading: bool
// emptyMessage: string
//
// COPY THIS when you just need to display data.
// ─────────────────────────────────────────────────────────────────
export function SimpleTable({ columns = [], data = [], actions, loading = false, emptyMessage = 'No records found.' }) {
  return (
    <div className="w-full overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border)] shadow-[var(--shadow-sm)]">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-[var(--bg-subtle)] border-b border-[var(--border)]">
            {columns.map(col => (
              <th key={col.key} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#000000]">
                {col.label}
              </th>
            ))}
            {actions && <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#000000]">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <tr key={i} className="border-b border-[var(--border)] last:border-0">
                {columns.map(col => (
                  <td key={col.key} className="px-4 py-3">
                    <div className="h-4 bg-[var(--bg-muted)] rounded animate-pulse w-3/4" />
                  </td>
                ))}
                {actions && <td className="px-4 py-3"><div className="h-4 bg-[var(--bg-muted)] rounded animate-pulse w-16 ml-auto" /></td>}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="px-4 py-12 text-center text-[#444444]">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={row.id ?? i} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg-subtle)] transition-colors">
                {columns.map(col => (
                  <td key={col.key} className="px-4 py-3 text-[#000000]">
                    {col.render ? col.render(row) : row[col.key] ?? '—'}
                  </td>
                ))}
                {actions && <td className="px-4 py-3 text-right">{actions(row)}</td>}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// TABLE TYPE 2 — FullTable
// Has search bar, sortable columns, column visibility toggle.
//
// columns: [{
//   key:       string           — matches data field name
//   label:     string           — header text
//   render?:   (row) => node    — custom cell renderer
//   sortable?: bool             — click header to sort asc/desc
//   hidden?:   bool             — hidden by default, user can toggle
// }]
// data:    array of objects
// actions: (row) => node
// loading: bool
// searchable: bool
// emptyMessage: string
//
// COPY THIS when you need search + sort + column toggle.
// ─────────────────────────────────────────────────────────────────
export function FullTable({ columns = [], data = [], actions, loading = false, searchable = false, emptyMessage = 'No records found.' }) {
  const [hiddenCols,  setHiddenCols]  = useState(() => new Set(columns.filter(c => c.hidden).map(c => c.key)))
  const [colMenuOpen, setColMenuOpen] = useState(false)
  const [sort,        setSort]        = useState({ key: null, dir: 'asc' })
  const [query,       setQuery]       = useState('')

  function toggleCol(key) {
    setHiddenCols(prev => { const n = new Set(prev); n.has(key) ? n.delete(key) : n.add(key); return n })
  }
  function handleSort(key) {
    setSort(prev => prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' })
  }

  const visibleCols = columns.filter(c => !hiddenCols.has(c.key))

  const processed = useMemo(() => {
    let rows = [...data]
    if (searchable && query.trim()) {
      const q = query.toLowerCase()
      rows = rows.filter(row => Object.values(row).some(v => v != null && String(v).toLowerCase().includes(q)))
    }
    if (sort.key) {
      rows.sort((a, b) => {
        const cmp = String(a[sort.key] ?? '').localeCompare(String(b[sort.key] ?? ''), undefined, { numeric: true })
        return sort.dir === 'asc' ? cmp : -cmp
      })
    }
    return rows
  }, [data, query, sort, searchable])

  return (
    <div className="flex flex-col gap-3">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3">
        {searchable && (
          <div className="relative flex items-center w-64">
            <FiSearch size={14} className="absolute left-3 text-[#444444] pointer-events-none" />
            <input
              type="text" placeholder="Search..." value={query} onChange={e => setQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-sm rounded-[var(--radius)] border border-[var(--border)] bg-white text-[#000000] placeholder:text-[#444444] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
            />
          </div>
        )}
        {/* Column toggle */}
        <div className="relative ml-auto">
          <button
            onClick={() => setColMenuOpen(o => !o)}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-[var(--radius)] border border-[var(--border)] bg-white text-[#000000] hover:bg-[var(--bg-muted)] cursor-pointer"
          >
            <FiColumns size={14} /> Columns
          </button>
          {colMenuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setColMenuOpen(false)} />
              <div className="absolute right-0 top-full mt-1 z-20 min-w-[160px] bg-white border border-[var(--border)] rounded-[var(--radius)] shadow-[var(--shadow-md)] py-1">
                {columns.map(col => (
                  <label key={col.key} className="flex items-center gap-2 px-3 py-2 text-sm text-[#000000] hover:bg-[var(--bg-subtle)] cursor-pointer">
                    <input type="checkbox" checked={!hiddenCols.has(col.key)} onChange={() => toggleCol(col.key)} className="accent-[var(--accent)]" />
                    {col.label}
                  </label>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border)] shadow-[var(--shadow-sm)]">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[var(--bg-subtle)] border-b border-[var(--border)]">
              {visibleCols.map(col => (
                <th
                  key={col.key}
                  onClick={col.sortable ? () => handleSort(col.key) : undefined}
                  className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#000000] ${col.sortable ? 'cursor-pointer select-none hover:text-[var(--accent)]' : ''}`}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {col.sortable && (
                      <span className="flex flex-col leading-none">
                        <FiChevronUp   size={10} className={sort.key === col.key && sort.dir === 'asc'  ? 'text-[var(--accent)]' : 'opacity-30'} />
                        <FiChevronDown size={10} className={sort.key === col.key && sort.dir === 'desc' ? 'text-[var(--accent)]' : 'opacity-30'} />
                      </span>
                    )}
                  </span>
                </th>
              ))}
              {actions && <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#000000]">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <tr key={i} className="border-b border-[var(--border)] last:border-0">
                  {visibleCols.map(col => <td key={col.key} className="px-4 py-3"><div className="h-4 bg-[var(--bg-muted)] rounded animate-pulse w-3/4" /></td>)}
                  {actions && <td className="px-4 py-3"><div className="h-4 bg-[var(--bg-muted)] rounded animate-pulse w-16 ml-auto" /></td>}
                </tr>
              ))
            ) : processed.length === 0 ? (
              <tr>
                <td colSpan={visibleCols.length + (actions ? 1 : 0)} className="px-4 py-12 text-center text-[#444444]">
                  {query ? `No results for "${query}"` : emptyMessage}
                </td>
              </tr>
            ) : (
              processed.map((row, i) => (
                <tr key={row.id ?? i} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg-subtle)] transition-colors">
                  {visibleCols.map(col => (
                    <td key={col.key} className="px-4 py-3 text-[#000000]">
                      {col.render ? col.render(row) : row[col.key] ?? '—'}
                    </td>
                  ))}
                  {actions && <td className="px-4 py-3 text-right">{actions(row)}</td>}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!loading && data.length > 0 && (
        <p className="text-xs text-[#444444]">Showing {processed.length} of {data.length} records</p>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// DEFAULT EXPORT — keeps all existing pages working (uses FullTable)
// ─────────────────────────────────────────────────────────────────
export default function Table(props) {
  return <FullTable {...props} />
}
