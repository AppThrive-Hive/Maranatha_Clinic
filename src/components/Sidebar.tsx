import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard,
  Users,
  UserCheck,
  Pill,
  CreditCard,
  FileText,
  Settings,
  Activity
} from 'lucide-react'
import { clsx } from 'clsx'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Patients', href: '/patients', icon: Users },
  { name: 'Doctors', href: '/doctors', icon: UserCheck },
  { name: 'Medicines', href: '/medicines', icon: Pill },
  { name: 'Transactions', href: '/transactions', icon: CreditCard },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Sidebar() {
  const location = useLocation()

  return (
    <div className="flex flex-col w-64 bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="flex flex-col items-center px-6 py-4 border-b border-gray-200">
        <img 
          src="/images/maranatha_logo.jpg" 
          alt="Maranatha Medical Services" 
          className="h-12 w-auto mb-2"
        />
        <p className="text-xs text-teal-600 font-medium text-center leading-tight">
          Your Health, Our Heart
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href || 
            (item.href !== '/' && location.pathname.startsWith(item.href))
          
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={clsx(
                'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                isActive
                  ? 'bg-teal-50 text-teal-700 border-r-2 border-teal-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <item.icon 
                className={clsx(
                  'mr-3 h-5 w-5 flex-shrink-0',
                  isActive ? 'text-teal-600' : 'text-gray-400 group-hover:text-gray-500'
                )} 
              />
              {item.name}
            </NavLink>
          )
        })}
      </nav>

      {/* Menu label */}
      <div className="px-6 py-4 border-t border-gray-200">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          Menu
        </p>
      </div>
    </div>
  )
}