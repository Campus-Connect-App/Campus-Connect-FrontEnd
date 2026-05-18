import { EmptyState } from '../../../components/common/EmptyState.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function DepartmentManagement() {
  return (
    <>
      <PageHeader description="Manage departments, programs, and academic ownership." title="Department Management" />
      <EmptyState description="Department CRUD workflows can be connected here." title="Department module ready" />
    </>
  )
}
