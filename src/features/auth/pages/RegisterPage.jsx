import { Link, useNavigate } from 'react-router'
import { Button } from '../../../components/common/Button.jsx'
import { useAuth } from '../../../hooks/useAuth.js'
import { ROLES } from '../../../lib/roles.js'
import { AuthFormShell } from '../components/AuthFormShell.jsx'

export function RegisterPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const redirectTo = login({
      email: formData.get('email'),
      role: formData.get('role'),
    })

    navigate(redirectTo, { replace: true })
  }

  return (
    <AuthFormShell
      footer={
        <>
          Already registered?{' '}
          <Link className="font-semibold text-blue-700" to="/auth/login">
            Login
          </Link>
        </>
      }
      subtitle="Create a mock account for frontend routing and dashboard testing."
      title="Register"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input className="w-full rounded-md border border-slate-300 px-3 py-2" name="name" placeholder="Full name" />
        <input className="w-full rounded-md border border-slate-300 px-3 py-2" name="email" placeholder="Email" type="email" />
        <select className="w-full rounded-md border border-slate-300 px-3 py-2" name="role">
          <option value={ROLES.student}>Student</option>
          <option value={ROLES.faculty}>Faculty</option>
          <option value={ROLES.admin}>Admin</option>
        </select>
        <Button className="w-full" type="submit">
          Create account
        </Button>
      </form>
    </AuthFormShell>
  )
}
