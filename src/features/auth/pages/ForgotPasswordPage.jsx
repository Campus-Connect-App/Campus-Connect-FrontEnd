import { Button } from '../../../components/common/Button.jsx'
import { AuthFormShell } from '../components/AuthFormShell.jsx'

export function ForgotPasswordPage() {
  return (
    <AuthFormShell
      subtitle="Enter your institutional email to start the password reset flow."
      title="Forgot password"
    >
      <form className="space-y-4">
        <input className="w-full rounded-md border border-slate-300 px-3 py-2" placeholder="Email address" type="email" />
        <Button className="w-full" type="button">
          Send reset link
        </Button>
      </form>
    </AuthFormShell>
  )
}
