import { useNavigate } from 'react-router-dom'
import { FiLayout, FiMenu } from 'react-icons/fi'

export default function LayoutPicker() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[var(--bg-subtle)] flex flex-col items-center justify-center gap-10 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-[var(--text-heading)]">SchoolMS</h1>
        <p className="text-[var(--text-muted)] mt-2">Choose a layout to explore</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Dashboard Layout */}
        <button
          onClick={() => navigate('/dashboard')}
          className="group flex flex-col items-center gap-4 bg-[var(--surface)] border-2 border-[var(--border)] hover:border-[var(--accent)] rounded-[var(--radius-lg)] p-8 w-64 cursor-pointer transition-all duration-200 hover:shadow-[var(--shadow-md)]"
        >
          {/* Mini preview */}
          <div className="w-full h-32 rounded-[var(--radius)] bg-[var(--bg-muted)] overflow-hidden flex border border-[var(--border)]">
            <div className="w-10 bg-[var(--accent)] flex flex-col gap-1 p-1.5">
              {[1,2,3,4].map(i => <div key={i} className="h-1.5 bg-white/40 rounded-full" />)}
            </div>
            <div className="flex-1 flex flex-col">
              <div className="h-5 bg-[var(--surface)] border-b border-[var(--border)]" />
              <div className="flex-1 p-2 flex flex-col gap-1.5">
                <div className="grid grid-cols-3 gap-1">
                  {[1,2,3].map(i => <div key={i} className="h-5 bg-[var(--accent-light)] rounded" />)}
                </div>
                <div className="h-12 bg-[var(--border)] rounded" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[var(--text-heading)] font-semibold group-hover:text-[var(--accent)] transition-colors">
            <FiLayout size={18} />
            Dashboard Layout
          </div>
          <p className="text-xs text-[var(--text-muted)] text-center">Sidebar + topbar. For admin panels and management systems.</p>
        </button>

        {/* Header Layout */}
        <button
          onClick={() => navigate('/home')}
          className="group flex flex-col items-center gap-4 bg-[var(--surface)] border-2 border-[var(--border)] hover:border-[var(--accent)] rounded-[var(--radius-lg)] p-8 w-64 cursor-pointer transition-all duration-200 hover:shadow-[var(--shadow-md)]"
        >
          {/* Mini preview */}
          <div className="w-full h-32 rounded-[var(--radius)] bg-[var(--bg-muted)] overflow-hidden flex flex-col border border-[var(--border)]">
            <div className="h-6 bg-[var(--accent)] flex items-center px-2 gap-1.5">
              <div className="w-8 h-2 bg-white/60 rounded-full" />
              <div className="flex gap-1 ml-2">
                {[1,2,3].map(i => <div key={i} className="w-5 h-1.5 bg-white/40 rounded-full" />)}
              </div>
            </div>
            <div className="flex-1 p-2 flex flex-col gap-1.5">
              <div className="h-8 bg-[var(--accent-light)] rounded" />
              <div className="grid grid-cols-3 gap-1">
                {[1,2,3].map(i => <div key={i} className="h-10 bg-[var(--border)] rounded" />)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[var(--text-heading)] font-semibold group-hover:text-[var(--accent)] transition-colors">
            <FiMenu size={18} />
            Header Layout
          </div>
          <p className="text-xs text-[var(--text-muted)] text-center">Topbar only. For public-facing pages and landing pages.</p>
        </button>
      </div>
    </div>
  )
}
