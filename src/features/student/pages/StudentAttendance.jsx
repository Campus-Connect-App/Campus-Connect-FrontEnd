import { PageHeader } from '../../../components/common/PageHeader.jsx'
import { EmptyState } from '../../../components/common/EmptyState.jsx'

export function StudentAttendance() {
  return (
    <>
      <PageHeader description="Subject-wise attendance summary and alerts." title="Attendance" />
      <EmptyState description="Attendance charts can be connected once backend records are available." title="No live attendance records yet" />
    </>
  )
}
