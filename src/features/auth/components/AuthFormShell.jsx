import { Link } from 'react-router'

export function AuthFormShell({ children, footer, subtitle, title }) {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-96px)] max-w-6xl place-items-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <p className="text-sm font-semibold text-blue-700">Campus Connect</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-950">{title}</h1>
          <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
        </div>
        {children}
        {footer ? <p className="mt-6 text-center text-sm text-slate-600">{footer}</p> : null}
        <Link className="mt-4 block text-center text-sm font-semibold text-blue-700" to="/">
          Back to home
        </Link>
      </div>
    </section>
  )
}
