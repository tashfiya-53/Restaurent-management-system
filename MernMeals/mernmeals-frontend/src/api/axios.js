import axios from 'axios'

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Attach token to every request
API.interceptors.request.use((config) => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null')
  if (userInfo?.token) {
    config.headers.Authorization = `Bearer ${userInfo.token}`
  }
  return config
})

// Handle 401 errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('userInfo')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default API