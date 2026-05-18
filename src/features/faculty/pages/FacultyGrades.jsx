import { EmptyState } from '../../../components/common/EmptyState.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function FacultyGrades() {
  return (
    <>
      <PageHeader description="Review submissions and publish grades." title="Grades" />
      <EmptyState description="Gradebook tables can be integrated here." title="Gradebook route ready" />
    </>
  )
}
