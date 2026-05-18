import { Card } from '../../../components/common/Card.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function StudentDashboard() {
  return (
    <>
      <PageHeader description="Track coursework, attendance, results, and exam updates." title="Student Dashboard" />
      <div className="grid gap-4 md:grid-cols-3">
        {['Enrolled Courses', 'Attendance', 'Pending Exams'].map((label, index) => (
          <Card key={label}>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{[6, '92%', 3][index]}</p>
          </Card>
        ))}
      </div>
    </>
  )
}
