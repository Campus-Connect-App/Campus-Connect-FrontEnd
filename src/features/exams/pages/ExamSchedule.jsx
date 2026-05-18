import { Card } from '../../../components/common/Card.jsx'
import { PageHeader } from '../../../components/common/PageHeader.jsx'
import { titleCase } from '../../../lib/utils.js'

export function ExamSchedule({ audience }) {
  return (
    <>
      <PageHeader description={`${titleCase(audience)} exam timetable and hall information.`} title="Exam Schedule" />
      <div className="grid gap-4 md:grid-cols-2">
        {['Mid Semester Assessment', 'Lab Practical'].map((exam) => (
          <Card key={exam}>
            <h2 className="font-semibold text-slate-950">{exam}</h2>
            <p className="mt-2 text-sm text-slate-600">Schedule, venue, and instructions will load from the exams API.</p>
          </Card>
        ))}
      </div>
    </>
  )
}
