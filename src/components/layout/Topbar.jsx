import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../hooks/useAuth.js'
import { roleLabels } from '../../lib/roles.js'
import { Button } from '../common/Button.jsx'
import { AvatarImage } from '../images/AvatarImage.jsx'

export function Topbar() {
  const { logout, role, user } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/auth/login')
  }

  return (
    <header className="flex min-h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {roleLabels[role]} portal
        </p>
        <p className="font-semibold text-slate-950">Welcome, {user?.name}</p>
      </div>
      <div className="flex items-center gap-3">
        <Button as={Link} to={`/${role}/notifications`} variant="ghost">
          Notifications
        </Button>
        <AvatarImage name={user?.name} />
        <Button onClick={handleLogout} type="button" variant="secondary">
          Logout
        </Button>
      </div>
    </header>
  )
}
