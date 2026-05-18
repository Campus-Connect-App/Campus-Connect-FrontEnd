import { EmptyState } from '../../../components/common/EmptyState.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function ExamResults() {
  return (
    <>
      <PageHeader description="Administrative result publishing and review." title="Exam Results" />
      <EmptyState description="Result publishing flows can be built here." title="Exam results ready" />
    </>
  )
}
