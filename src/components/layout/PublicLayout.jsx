import { Link, Outlet } from 'react-router'
import { Button } from '../common/Button.jsx'
import { LogoImage } from '../images/LogoImage.jsx'

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link to="/" aria-label="Campus Connect home">
          <LogoImage />
        </Link>
        <nav className="flex items-center gap-2">
          <Button as={Link} to="/auth/login" variant="ghost">
            Login
          </Button>
          <Button as={Link} to="/auth/register">
            Register
          </Button>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
