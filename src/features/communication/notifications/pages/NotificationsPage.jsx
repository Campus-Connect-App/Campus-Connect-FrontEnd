import { useContext } from 'react'
import { Button } from '../../../../components/common/Button.jsx'
import { Card } from '../../../../components/common/Card.jsx'
import { PageHeader } from '../../../../components/common/PageHeader.jsx'
import { NotificationContext } from '../../../../contexts/notificationContext.js'

export function NotificationsPage() {
  const { markAllRead, notifications, unreadCount } = useContext(NotificationContext)

  return (
    <>
      <PageHeader
        actions={<Button onClick={markAllRead} type="button" variant="secondary">Mark all read</Button>}
        description={`${unreadCount} unread campus updates.`}
        title="Notifications"
      />
      <div className="space-y-3">
        {notifications.map((item) => (
          <Card className={item.unread ? 'border-blue-200 bg-blue-50' : ''} key={item.id}>
            <p className="font-semibold text-slate-950">{item.title}</p>
          </Card>
        ))}
      </div>
    </>
  )
}
