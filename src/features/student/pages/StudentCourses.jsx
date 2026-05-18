import { Card } from '../../../components/common/Card.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function StudentCourses() {
  return (
    <>
      <PageHeader description="Current semester learning plan and course progress." title="My Courses" />
      <div className="grid gap-4 md:grid-cols-2">
        {['Data Structures', 'Database Systems', 'Operating Systems', 'Web Engineering'].map((course) => (
          <Card key={course}>
            <h2 className="font-semibold text-slate-950">{course}</h2>
            <p className="mt-2 text-sm text-slate-600">Course materials, faculty notes, and progress tracking.</p>
          </Card>
        ))}
      </div>
    </>
  )
}
