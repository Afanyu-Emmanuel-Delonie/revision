import { NavLink, Outlet } from 'react-router-dom'
import { FiAward } from 'react-icons/fi'
import { Avatar } from '../components/ui/Avatar'
import Button from '../components/ui/Button'

// ── Top nav links — add/remove items here ─────────────────────
const navItems = [
  { to: '/',          label: 'Home'       },
  { to: '/about',     label: 'About'      },
  { to: '/courses',   label: 'Courses'    },
  { to: '/contact',   label: 'Contact'    },
]

export default function HeaderLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg-subtle)]">

      {/* ── Header ──────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-[var(--surface)] border-b border-[var(--border)] shadow-[var(--shadow-sm)]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-[var(--radius)] bg-[var(--accent)] flex items-center justify-center">
              <FiAward size={16} className="text-white" />
            </div>
            <span className="font-bold text-[var(--text-heading)]">SchoolMS</span>
          </div>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-1 flex-1">
            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) => `
                  px-3 py-1.5 rounded-[var(--radius)] text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-[var(--accent-light)] text-[var(--accent)]'
                    : 'text-[var(--text)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-heading)]'
                  }
                `}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3 shrink-0">
            <Button variant="outline" size="sm">Log in</Button>
            <Button size="sm">Sign up</Button>
          </div>
        </div>
      </header>

      {/* ── Page content — Outlet renders the matched child route ── */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="bg-[var(--surface)] border-t border-[var(--border)] py-6">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-sm text-[var(--text-muted)]">
          <span>© 2025 SchoolMS. All rights reserved.</span>
          <span>Built with React + Spring Boot</span>
        </div>
      </footer>
    </div>
  )
}
