import { Navigate } from 'react-router'
import { useAuth } from '../../hooks/useAuth.js'
import { roleDashboardPaths } from '../../lib/roles.js'
import { routePaths } from './routePaths.js'

export function RoleBasedRoute({ allowedRoles, children }) {
  const { role } = useAuth()

  if (!allowedRoles.includes(role)) {
    return <Navigate replace to={roleDashboardPaths[role] || routePaths.home} />
  }

  return children
}
