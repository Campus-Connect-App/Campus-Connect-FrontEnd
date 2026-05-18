export function AvatarImage({ name = 'Campus User' }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="grid size-10 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-800">
      {initials}
    </div>
  )
}
