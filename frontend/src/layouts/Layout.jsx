import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { FiUsers, FiClipboard, FiBookOpen, FiMenu, FiX, FiCode } from 'react-icons/fi'

const navItems = [
  { to: '/students',       label: 'Students',        icon: FiUsers      },
  { to: '/registrations',  label: 'Registrations',   icon: FiClipboard  },
  { to: '/academic-units', label: 'Academic Units',  icon: FiBookOpen   },
  { to: '/reference',      label: 'Reference',       icon: FiCode       },
]

export default function Layout() {
  const [open, setOpen] = useState(true)

  return (
    <div className="min-h-screen flex bg-[#fafafa]">
      {/* Sidebar */}
      <aside className={`${open ? 'w-56' : 'w-16'} shrink-0 bg-white border-r border-[#e4e4e7] flex flex-col transition-all duration-200`}>
        {/* Logo row */}
        <div className="flex items-center justify-between px-4 h-14 border-b border-[#e4e4e7]">
          {open && <span className="text-sm font-bold text-[#8B0000] truncate">SchoolMS</span>}
          <button onClick={() => setOpen(o => !o)} className="p-1.5 rounded-lg hover:bg-[#f4f4f5] text-[#444] cursor-pointer ml-auto">
            {open ? <FiX size={16}/> : <FiMenu size={16}/>}
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col gap-1 p-2 flex-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to} to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                 ${isActive ? 'bg-[#fff0f0] text-[#8B0000]' : 'text-[#444] hover:bg-[#f4f4f5] hover:text-[#000]'}`
              }
            >
              <Icon size={16} className="shrink-0"/>
              {open && <span className="truncate">{label}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-14 bg-white border-b border-[#e4e4e7] flex items-center px-6">
          <p className="text-sm font-semibold text-[#000]">School Management System</p>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet/>
        </main>
      </div>
    </div>
  )
}
