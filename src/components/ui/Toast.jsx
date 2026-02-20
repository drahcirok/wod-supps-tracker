import { CheckCircle, XCircle, AlertCircle } from 'lucide-react'

const icons = {
  success: <CheckCircle className="w-5 h-5 text-green-500" />,
  error: <XCircle className="w-5 h-5 text-red-500" />,
  info: <AlertCircle className="w-5 h-5 text-blue-500" />,
}

export default function Toast({ message, type }) {
  return (
    <div className="flex items-center gap-2 bg-white shadow-lg rounded-lg px-4 py-3 border border-gray-200 animate-slide-up">
      {icons[type]}
      <span className="text-sm text-gray-700">{message}</span>
    </div>
  )
}