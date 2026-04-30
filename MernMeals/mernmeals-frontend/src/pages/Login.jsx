import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaUtensils, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      showToast('Please fill in all fields', 'error')
      return
    }
    setLoading(true)
    try {
      await login(form.email, form.password)
      showToast('Welcome back!', 'success')
      navigate('/')
    } catch (error) {
      showToast(error.response?.data?.message || 'Login failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <FaUtensils className="text-accent-500 text-2xl" />
            <span className="font-display text-2xl font-bold text-dark">
              Mern<span className="text-accent-500">Meals</span>
            </span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-dark">Welcome Back</h1>
          <p className="font-body text-gray-400 mt-1">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
          <div>
            <label className="block font-body text-sm font-medium text-gray-600 mb-1">Email</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="input-field !pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block font-body text-sm font-medium text-gray-600 mb-1">Password</label>
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
              <input
                type={showPass ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="input-field !pl-10 !pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500"
              >
                {showPass ? <FaEyeSlash className="text-sm" /> : <FaEye className="text-sm" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? <div className="spinner !w-5 !h-5 !border-2 !border-white/30 !border-t-white"></div> : 'Sign In'}
          </button>
        </form>

        <p className="text-center font-body text-sm text-gray-400 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-500 font-semibold hover:text-primary-600">Create one</Link>
        </p>
      </div>
    </div>
  )
}

export default Login