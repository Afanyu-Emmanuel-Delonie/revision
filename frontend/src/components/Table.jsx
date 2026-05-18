import { useState, useMemo } from 'react'
import { FiSearch, FiChevronUp, FiChevronDown } from 'react-icons/fi'

// columns: [{ key, label, render?: (row)=>node, sortable?: bool }]
// data:    array of objects
// actions: (row) => node
// loading: bool
// searchable: bool
export function Table({ columns=[], data=[], actions, loading=false, searchable=false, emptyMessage='No records found.' }) {
  const [query, setQuery] = useState('')
  const [sort,  setSort]  = useState({ key: null, dir: 'asc' })

  function toggleSort(key) {
    setSort(prev => prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' })
  }

  const rows = useMemo(() => {
    let r = [...data]
    if (searchable && query.trim()) {
      const q = query.toLowerCase()
      r = r.filter(row => Object.values(row).some(v => v != null && String(v).toLowerCase().includes(q)))
    }
    if (sort.key) {
      r.sort((a, b) => {
        const cmp = String(a[sort.key] ?? '').localeCompare(String(b[sort.key] ?? ''), undefined, { numeric: true })
        return sort.dir === 'asc' ? cmp : -cmp
      })
    }
    return r
  }, [data, query, sort, searchable])

  return (
    <div className="flex flex-col gap-3">
      {searchable && (
        <div className="relative w-64">
          <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#444] pointer-events-none"/>
          <input
            value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-full pl-8 pr-3 py-2 text-sm rounded-lg border border-[#e4e4e7] bg-white text-[#000] placeholder:text-[#888] outline-none focus:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20"
          />
        </div>
      )}

      <div className="w-full overflow-x-auto rounded-xl border border-[#e4e4e7] shadow-sm">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[#fafafa] border-b border-[#e4e4e7]">
              {columns.map(col => (
                <th key={col.key}
                  onClick={col.sortable ? () => toggleSort(col.key) : undefined}
                  className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#000] ${col.sortable ? 'cursor-pointer select-none hover:text-[#8B0000]' : ''}`}>
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {col.sortable && (
                      <span className="flex flex-col leading-none">
                        <FiChevronUp   size={10} className={sort.key===col.key && sort.dir==='asc'  ? 'text-[#8B0000]' : 'opacity-30'}/>
                        <FiChevronDown size={10} className={sort.key===col.key && sort.dir==='desc' ? 'text-[#8B0000]' : 'opacity-30'}/>
                      </span>
                    )}
                  </span>
                </th>
              ))}
              {actions && <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#000]">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <tr key={i} className="border-b border-[#e4e4e7] last:border-0">
                  {columns.map(col => (
                    <td key={col.key} className="px-4 py-3">
                      <div className="h-4 bg-[#f4f4f5] rounded animate-pulse w-3/4"/>
                    </td>
                  ))}
                  {actions && <td className="px-4 py-3"><div className="h-4 bg-[#f4f4f5] rounded animate-pulse w-16 ml-auto"/></td>}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (actions ? 1 : 0)} className="px-4 py-12 text-center text-[#444]">
                  {query ? `No results for "${query}"` : emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row, i) => (
                <tr key={row.id ?? i} className="border-b border-[#e4e4e7] last:border-0 hover:bg-[#fafafa] transition-colors">
                  {columns.map(col => (
                    <td key={col.key} className="px-4 py-3 text-[#000]">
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
        <p className="text-xs text-[#444]">Showing {rows.length} of {data.length} records</p>
      )}
    </div>
  )
}
