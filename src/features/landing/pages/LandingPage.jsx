import { Link } from 'react-router'
import { Button } from '../../../components/common/Button.jsx'
import { Card } from '../../../components/common/Card.jsx'
import { HeroImage } from '../../../components/images/HeroImage.jsx'

const highlights = ['Role-aware dashboards', 'Exam operations', 'Notifications and chat']

export function LandingPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_420px] lg:items-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-blue-700">
          University Management Portal
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black text-slate-950 sm:text-5xl">
          Campus Connect
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600">
          A scalable frontend foundation for students, faculty, and administrators to manage academic workflows from one portal.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button as={Link} to="/auth/login">
            Open portal
          </Button>
          <Button as={Link} to="/auth/register" variant="secondary">
            Create account
          </Button>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {highlights.map((item) => (
            <Card className="p-4" key={item}>
              <p className="text-sm font-semibold text-slate-800">{item}</p>
            </Card>
          ))}
        </div>
      </div>
      <div className="h-72 rounded-lg border border-slate-200 bg-white p-8 shadow-sm sm:h-96">
        <HeroImage />
      </div>
    </section>
  )
}
