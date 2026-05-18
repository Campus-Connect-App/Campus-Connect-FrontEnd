import { useCallback, useMemo, useState } from 'react'
import { authSessionKey } from '../lib/constants.js'
import { ROLES, roleDashboardPaths } from '../lib/roles.js'
import { storage } from '../lib/storage.js'
import { AuthContext } from './authContext.js'

const defaultSession = storage.get(authSessionKey)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(defaultSession)

  const login = useCallback(({ email, role }) => {
    const normalizedRole = role || ROLES.student
    const nextSession = {
      token: `mock-${normalizedRole}-token`,
      user: {
        id: 'mock-user',
        name: email?.split('@')[0] || 'Campus User',
        email: email || `${normalizedRole}@campusconnect.edu`,
        role: normalizedRole,
      },
    }

    storage.set(authSessionKey, nextSession)
    setSession(nextSession)
    return roleDashboardPaths[normalizedRole]
  }, [])

  const logout = useCallback(() => {
    storage.remove(authSessionKey)
    setSession(null)
  }, [])

  const value = useMemo(
    () => ({
      session,
      user: session?.user || null,
      token: session?.token || null,
      role: session?.user?.role || null,
      isAuthenticated: Boolean(session?.token),
      login,
      logout,
    }),
    [login, logout, session],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
