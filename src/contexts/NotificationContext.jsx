import { useMemo, useState } from 'react'
import { NotificationContext } from './notificationContext.js'

const initialNotifications = [
  { id: 1, title: 'Exam schedule published', unread: true },
  { id: 2, title: 'Attendance report updated', unread: false },
]

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(initialNotifications)

  const value = useMemo(
    () => ({
      notifications,
      unreadCount: notifications.filter((item) => item.unread).length,
      markAllRead: () =>
        setNotifications((items) =>
          items.map((item) => ({ ...item, unread: false })),
        ),
    }),
    [notifications],
  )

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}
