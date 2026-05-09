import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  FiHome, FiUsers, FiBook, FiAward, FiMapPin,
  FiMenu, FiX, FiBell, FiChevronRight, FiLayers, FiClipboard,
} from 'react-icons/fi'
import { Avatar } from '../components/ui/Avatar'

// ── Sidebar nav links — add/remove items here ──────────────────
const navItems = [
  { to: '/dashboard',                icon: FiHome,      label: 'Dashboard'   },
  { to: '/dashboard/students',       icon: FiUsers,     label: 'Students'    },
  { to: '/dashboard/courses',        icon: FiBook,      label: 'Courses'     },
  { to: '/dashboard/teachers',       icon: FiAward,     label: 'Teachers'    },
  { to: '/dashboard/departments',    icon: FiLayers,    label: 'Departments' },
  { to: '/dashboard/enrollments',    icon: FiClipboard, label: 'Enrollments' },
  { to: '/dashboard/locations',      icon: FiMapPin,    label: 'Locations'   },
]

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-[var(--bg-subtle)] overflow-hidden">

      {/* ── Sidebar ─────────────────────────────────────────────── */}
      <aside
        className={`
          flex flex-col shrink-0 bg-[var(--surface)] border-r border-[var(--border)]
          transition-all duration-200 overflow-hidden
          ${sidebarOpen ? 'w-56' : 'w-16'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-16 border-b border-[var(--border)] shrink-0">
          <div className="w-8 h-8 rounded-[var(--radius)] bg-[var(--accent)] flex items-center justify-center shrink-0">
            <FiAward size={16} className="text-white" />
          </div>
          {sidebarOpen && (
            <span className="font-bold text-[var(--text-heading)] text-sm whitespace-nowrap">
              SchoolMS
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 p-2 flex-1 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius)]
                text-sm font-medium transition-colors duration-100
                ${isActive
                  ? 'bg-[var(--accent-light)] text-[var(--accent)]'
                  : 'text-[var(--text)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-heading)]'
                }
              `}
            >
              <Icon size={18} className="shrink-0" />
              {sidebarOpen && <span className="whitespace-nowrap">{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom user */}
        <div className="p-2 border-t border-[var(--border)] shrink-0">
          <div className="flex items-center gap-3 px-3 py-2 rounded-[var(--radius)] hover:bg-[var(--bg-muted)] cursor-pointer">
            <Avatar name="Admin User" size="sm" />
            {sidebarOpen && (
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-[var(--text-heading)] truncate">Admin User</span>
                <span className="text-xs text-[var(--text-muted)] truncate">admin@school.rw</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* ── Main area ───────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 overflow-hidden">

        {/* Topbar */}
        <header className="flex items-center justify-between px-6 h-16 bg-[var(--surface)] border-b border-[var(--border)] shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(o => !o)}
              className="p-2 rounded-[var(--radius)] hover:bg-[var(--bg-muted)] text-[var(--text)] cursor-pointer transition-colors"
            >
              {sidebarOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
            {/* Breadcrumb from nested route */}
            <Breadcrumb />
          </div>

          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-[var(--radius)] hover:bg-[var(--bg-muted)] text-[var(--text)] cursor-pointer transition-colors">
              <FiBell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--danger)] rounded-full" />
            </button>
            <Avatar name="Admin User" size="sm" />
          </div>
        </header>

        {/* Page content — Outlet renders the matched child route */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

// Simple breadcrumb reading the current URL
function Breadcrumb() {
  const segments = window.location.pathname.split('/').filter(Boolean)
  return (
    <nav className="flex items-center gap-1 text-sm text-[var(--text-muted)]">
      {segments.map((seg, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <FiChevronRight size={12} />}
          <span className={i === segments.length - 1 ? 'text-[var(--text-heading)] font-medium capitalize' : 'capitalize'}>
            {seg}
          </span>
        </span>
      ))}
    </nav>
  )
}
