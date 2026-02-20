import { useState } from 'react'
import { Menu, X, Home } from 'lucide-react'

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  // Dejamos únicamente el Dashboard
  const menuItems = [
    { icon: Home, label: 'Dashboard', active: true },
  ]

  return (
    <aside
      className={`bg-gray-900 text-white h-screen transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      } flex flex-col`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {!collapsed && <span className="font-bold text-xl">WOD Tracker</span>}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded hover:bg-gray-700"
        >
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      <nav className="flex-1 py-6">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`flex items-center px-4 py-3 mb-1 transition-colors ${
              item.active
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            {!collapsed && <span className="ml-3">{item.label}</span>}
          </a>
        ))}
      </nav>
    </aside>
  )
}