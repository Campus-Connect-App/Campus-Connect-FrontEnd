import { Outlet } from 'react-router'
import { useAuth } from '../../hooks/useAuth.js'
import { Sidebar } from './Sidebar.jsx'
import { Topbar } from './Topbar.jsx'

export function DashboardLayout() {
  const { role } = useAuth()

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar role={role} />
      <div className="min-w-0 flex-1">
        <Topbar />
        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
