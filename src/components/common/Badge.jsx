const variants = {
  amrap: 'bg-purple-100 text-purple-800',
  emom: 'bg-blue-100 text-blue-800',
  fortime: 'bg-green-100 text-green-800',
  fuerza: 'bg-orange-100 text-orange-800',
  default: 'bg-gray-100 text-gray-800',
}

export default function Badge({ children, type }) {
  const variant = variants[type?.toLowerCase()] || variants.default
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variant}`}>
      {children}
    </span>
  )
}