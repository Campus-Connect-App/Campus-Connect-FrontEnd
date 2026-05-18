import { Button } from '../../../components/common/Button.jsx'
import { EmptyState } from '../../../components/common/EmptyState.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function ExamManagement() {
  return (
    <>
      <PageHeader
        actions={<Button type="button">New exam</Button>}
        description="Create schedules, assign venues, and publish exam updates."
        title="Exam Management"
      />
      <EmptyState description="Exam creation and publishing workflows can be added here." title="No exam cycles configured" />
    </>
  )
}
