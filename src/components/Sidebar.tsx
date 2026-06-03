import { NavLink } from 'react-router-dom'
import { LayoutDashboard, CheckSquare, Flame, Settings, Zap } from 'lucide-react'

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/tasks', icon: CheckSquare, label: 'Tasks' },
  { to: '/habits', icon: Flame, label: 'Habits' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="flex flex-col items-center w-16 min-h-screen py-6 gap-8 border-r border-[#2A2A35] bg-[#141418] fixed left-0 top-0 z-40">
      {/* Logo */}
      <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#6C63FF] text-white">
        <Zap size={18} fill="white" />
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            title={label}
            className={({ isActive }) =>
              `relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 group
              ${isActive
                ? 'bg-[#6C63FF]/15 text-[#6C63FF]'
                : 'text-[#4A4A5A] hover:bg-[#1C1C23] hover:text-[#8B8A99]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full bg-[#6C63FF]" />
                )}
                <Icon size={18} />
                <span className="sr-only">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
