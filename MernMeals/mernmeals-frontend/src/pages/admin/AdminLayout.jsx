import { NavLink, Outlet } from 'react-router-dom'
import { FaChartBar, FaUtensils, FaClipboardList, FaCalendarAlt, FaArrowLeft, FaSignOutAlt } from 'react-icons/fa'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const AdminLayout = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const sidebarLinks = [
    { to: '/admin', icon: FaChartBar, label: 'Dashboard', end: true },
    { to: '/admin/menu', icon: FaUtensils, label: 'Menu Management' },
    { to: '/admin/orders', icon: FaClipboardList, label: 'Orders' },
    { to: '/admin/bookings', icon: FaCalendarAlt, label: 'Bookings' }
  ]

  return (
    <div className="min-h-[80vh] flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-dark border-r border-dark-lighter shrink-0">
        <div className="p-5 border-b border-dark-lighter">
          <p className="font-body text-xs text-gray-500 uppercase tracking-wider">Admin Panel</p>
          <p className="font-display text-lg font-bold text-white mt-1">MernMeals</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {sidebarLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg font-body text-sm font-medium transition-all
                ${isActive
                  ? 'bg-accent-500/15 text-accent-400'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <link.icon className="text-base" />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 space-y-1 border-t border-dark-lighter">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-body text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <FaArrowLeft className="text-base" />
            Back to Site
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-body text-sm text-red-400 hover:text-red-300 hover:bg-white/5 transition-all"
          >
            <FaSignOutAlt className="text-base" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Admin Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-dark border-t border-dark-lighter z-50 px-2 py-1">
        <div className="flex items-center justify-around">
          {sidebarLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-2 rounded-lg font-body text-[10px] transition-all
                ${isActive ? 'text-accent-400' : 'text-gray-500'}`
              }
            >
              <link.icon className="text-base" />
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8 overflow-auto">
        <Outlet />
      </div>
    </div>
  )
}

export default AdminLayout