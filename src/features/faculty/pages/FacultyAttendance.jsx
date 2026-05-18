import { EmptyState } from '../../../components/common/EmptyState.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function FacultyAttendance() {
  return (
    <>
      <PageHeader description="Mark and review class attendance." title="Faculty Attendance" />
      <EmptyState description="Attendance capture components can plug into this route." title="Attendance tools ready" />
    </>
  )
}
