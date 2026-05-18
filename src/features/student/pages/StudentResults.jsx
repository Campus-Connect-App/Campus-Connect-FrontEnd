import { PageHeader } from '../../../components/common/PageHeader.jsx'
import { EmptyState } from '../../../components/common/EmptyState.jsx'

export function StudentResults() {
  return (
    <>
      <PageHeader description="Semester and exam result snapshots." title="Results" />
      <EmptyState description="Result data will load from the exams API integration." title="Results module ready" />
    </>
  )
}
