import { APP_NAME } from '../../lib/constants.js'

export function LogoImage() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid size-10 place-items-center rounded-lg bg-blue-700 text-lg font-black text-white">
        CC
      </div>
      <span className="text-lg font-bold text-slate-950">{APP_NAME}</span>
    </div>
  )
}
