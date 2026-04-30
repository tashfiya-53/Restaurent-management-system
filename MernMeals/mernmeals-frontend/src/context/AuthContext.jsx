import { createContext, useContext, useState, useEffect } from 'react'
import API from '../api/axios'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null')
    if (userInfo?.token) {
      setUser(userInfo.user)
      // Verify token is still valid
      API.get('/auth/profile').then((res) => {
        setUser(res.data.user)
        localStorage.setItem('userInfo', JSON.stringify({
          token: userInfo.token,
          user: res.data.user
        }))
      }).catch(() => {
        localStorage.removeItem('userInfo')
        setUser(null)
      }).finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const res = await API.post('/auth/login', { email, password })
    const data = res.data
    localStorage.setItem('userInfo', JSON.stringify(data))
    setUser(data.user)
    return data
  }

  const register = async (name, email, password, phone) => {
    const res = await API.post('/auth/register', { name, email, password, phone })
    const data = res.data
    localStorage.setItem('userInfo', JSON.stringify(data))
    setUser(data.user)
    return data
  }

  const logout = () => {
    localStorage.removeItem('userInfo')
    setUser(null)
  }

  const updateProfile = async (profileData) => {
    const res = await API.put('/auth/profile', profileData)
    const updatedUser = res.data.user
    const userInfo = JSON.parse(localStorage.getItem('userInfo'))
    localStorage.setItem('userInfo', JSON.stringify({
      token: userInfo.token,
      user: updatedUser
    }))
    setUser(updatedUser)
    return updatedUser
  }

  const changePassword = async (currentPassword, newPassword) => {
    const res = await API.put('/auth/change-password', { currentPassword, newPassword })
    return res.data
  }

  return (
    <AuthContext.Provider value={{
      user, loading, login, register, logout, updateProfile, changePassword,
      isAdmin: user?.role === 'admin'
    }}>
      {children}
    </AuthContext.Provider>
  )
}