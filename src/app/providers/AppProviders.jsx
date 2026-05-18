import { AuthProvider } from '../../contexts/AuthContext.jsx'
import { ChatProvider } from '../../contexts/ChatContext.jsx'
import { NotificationProvider } from '../../contexts/NotificationContext.jsx'

export function AppProviders({ children }) {
  return (
    <AuthProvider>
      <NotificationProvider>
        <ChatProvider>{children}</ChatProvider>
      </NotificationProvider>
    </AuthProvider>
  )
}
