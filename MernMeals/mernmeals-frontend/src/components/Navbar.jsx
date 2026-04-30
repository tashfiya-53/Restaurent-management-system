import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaUtensils, FaShoppingCart, FaUser, FaSignInAlt, FaBars, FaTimes, FaCalendarCheck, FaList, FaShieldAlt, FaSignOutAlt } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, isAdmin, logout } = useAuth()
  const { cartCount } = useCart()
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    setMobileOpen(false)
    navigate('/')
  }

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/menu', label: 'Menu' },
    { path: '/book-table', label: 'Book Table' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-dark/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <FaUtensils className="text-primary-500 text-xl group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-display text-xl font-bold text-white">
              Mern<span className="text-primary-500">Meals</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-200
                  ${isActive(link.path)
                    ? 'bg-primary-500/20 text-primary-400'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/cart" className="relative p-2 text-gray-300 hover:text-white transition-colors">
              <FaShoppingCart className="text-lg" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-primary-400 hover:bg-primary-500/10 transition-all"
                  >
                    <FaShieldAlt />
                    <span>Admin</span>
                  </Link>
                )}
                <Link
                  to="/my-orders"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  <FaList />
                  <span>Orders</span>
                </Link>
                <div className="relative group">
                  <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all">
                    <FaUser />
                    <span className="text-sm font-medium">{user.name?.split(' ')[0]}</span>
                  </button>
                  {/* Dropdown */}
                  <div className="absolute right-0 top-full mt-1 w-48 bg-gray-900 rounded-xl shadow-2xl border border-gray-800 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">
                      <FaUser className="text-xs" /> Profile
                    </Link>
                    <Link to="/my-orders" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">
                      <FaList className="text-xs" /> My Orders
                    </Link>
                    <hr className="border-gray-800 my-1" />
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-white/5">
                      <FaSignOutAlt className="text-xs" /> Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm !py-2 !px-4">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <Link to="/cart" className="relative p-2 text-gray-300">
              <FaShoppingCart />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-gray-300">
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800 animate-fade-in-up">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-lg font-body text-sm font-medium transition-all
                  ${isActive(link.path)
                    ? 'bg-primary-500/20 text-primary-400'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
              >
                {link.label}
              </Link>
            ))}

            {user ? (
              <>
                <Link to="/profile" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5">
                  <FaUser className="inline mr-2 text-xs" /> Profile
                </Link>
                <Link to="/my-orders" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5">
                  <FaList className="inline mr-2 text-xs" /> My Orders
                </Link>
                {isAdmin && (
                  <Link to="/admin" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-lg text-sm text-primary-400 hover:bg-primary-500/10">
                    <FaShieldAlt className="inline mr-2 text-xs" /> Admin Dashboard
                  </Link>
                )}
                <button onClick={handleLogout} className="w-full text-left px-4 py-3 rounded-lg text-sm text-red-400 hover:bg-white/5">
                  <FaSignOutAlt className="inline mr-2 text-xs" /> Logout
                </button>
              </>
            ) : (
              <div className="pt-2 space-y-2">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="block w-full text-center btn-outline text-sm !py-2">
                  <FaSignInAlt className="inline mr-2 text-xs" /> Login
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="block w-full text-center btn-primary text-sm !py-2">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar