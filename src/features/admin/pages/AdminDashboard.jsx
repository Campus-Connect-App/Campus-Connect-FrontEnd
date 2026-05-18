import { Card } from '../../../components/common/Card.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function AdminDashboard() {
  return (
    <>
      <PageHeader description="Oversee users, departments, exams, and campus communications." title="Admin Dashboard" />
      <div className="grid gap-4 md:grid-cols-3">
        {['Active Users', 'Departments', 'Open Exam Cycles'].map((label, index) => (
          <Card key={label}>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{[1240, 12, 2][index]}</p>
          </Card>
        ))}
      </div>
    </>
  )
}
