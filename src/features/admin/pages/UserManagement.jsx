import { EmptyState } from '../../../components/common/EmptyState.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function UserManagement() {
  return (
    <>
      <PageHeader description="Create, edit, and deactivate student, faculty, and admin accounts." title="User Management" />
      <EmptyState description="User tables and filters can be added against the admin API." title="User management ready" />
    </>
  )
}
