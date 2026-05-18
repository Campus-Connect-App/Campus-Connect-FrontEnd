import { Link, useLocation, useNavigate } from 'react-router'
import { Button } from '../../../components/common/Button.jsx'
import { useAuth } from '../../../hooks/useAuth.js'
import { ROLES } from '../../../lib/roles.js'
import { AuthFormShell } from '../components/AuthFormShell.jsx'

export function LoginPage() {
  const { login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const redirectTo =
      location.state?.from?.pathname ||
      login({
        email: formData.get('email'),
        role: formData.get('role'),
      })

    navigate(redirectTo, { replace: true })
  }

  return (
    <AuthFormShell
      footer={
        <>
          New to Campus Connect?{' '}
          <Link className="font-semibold text-blue-700" to="/auth/register">
            Create an account
          </Link>
        </>
      }
      subtitle="Choose a role to test protected dashboards until backend authentication is connected."
      title="Login"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Email</span>
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            defaultValue="student@campusconnect.edu"
            name="email"
            type="email"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Role</span>
          <select className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" name="role">
            <option value={ROLES.student}>Student</option>
            <option value={ROLES.faculty}>Faculty</option>
            <option value={ROLES.admin}>Admin</option>
          </select>
        </label>
        <Button className="w-full" type="submit">
          Continue
        </Button>
        <Link className="block text-center text-sm font-semibold text-blue-700" to="/auth/forgot-password">
          Forgot password?
        </Link>
      </form>
    </AuthFormShell>
  )
}
