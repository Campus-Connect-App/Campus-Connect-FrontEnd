import { Card } from '../../../components/common/Card.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'

export function FacultyCourses() {
  return (
    <>
      <PageHeader description="Course assignments and class sections." title="Faculty Courses" />
      <div className="grid gap-4 md:grid-cols-2">
        {['Software Engineering', 'Cloud Computing'].map((course) => (
          <Card key={course}>
            <h2 className="font-semibold text-slate-950">{course}</h2>
            <p className="mt-2 text-sm text-slate-600">Manage lessons, attendance, and evaluation workflows.</p>
          </Card>
        ))}
      </div>
    </>
  )
}
