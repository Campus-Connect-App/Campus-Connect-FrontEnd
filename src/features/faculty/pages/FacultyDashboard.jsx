import { Card } from '../../../components/common/Card.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function FacultyDashboard() {
  return (
    <>
      <PageHeader description="Manage classes, attendance, grading, and exam duties." title="Faculty Dashboard" />
      <div className="grid gap-4 md:grid-cols-3">
        {['Assigned Courses', 'Pending Grades', 'Exam Duties'].map((label, index) => (
          <Card key={label}>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{[4, 28, 2][index]}</p>
          </Card>
        ))}
      </div>
    </>
  )
}
