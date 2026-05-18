import { NavLink } from 'react-router'
import { sidebarNav } from '../../lib/constants.js'
import { cn } from '../../lib/utils.js'
import { LogoImage } from '../images/LogoImage.jsx'

export function Sidebar({ role }) {
  const navItems = sidebarNav[role] || []

  return (
    <aside className="hidden min-h-screen w-72 border-r border-slate-200 bg-white px-4 py-5 lg:block">
      <LogoImage />
      <nav className="mt-8 space-y-1">
        {navItems.map((item) => (
          <NavLink
            className={({ isActive }) =>
              cn(
                'block rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100',
                isActive && 'bg-blue-50 text-blue-800',
              )
            }
            end={item.path.split('/').length === 2}
            key={item.path}
            to={item.path}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
