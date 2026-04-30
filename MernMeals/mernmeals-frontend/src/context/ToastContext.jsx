import { createContext, useContext, useState, useCallback } from 'react'
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa'

const ToastContext = createContext(null)

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}

const iconMap = {
  success: <FaCheckCircle className="text-green-500 text-lg" />,
  error: <FaExclamationCircle className="text-red-500 text-lg" />,
  info: <FaInfoCircle className="text-accent-500 text-lg" />
}

const bgMap = {
  success: 'border-green-200',
  error: 'border-red-200',
  info: 'border-accent-200'
}

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type, exiting: false }])
    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t))
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id))
      }, 300)
    }, duration)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast container */}
      <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 max-w-sm">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`${toast.exiting ? 'toast-exit' : 'toast-enter'}
                       flex items-center gap-3 bg-white border-l-4 ${bgMap[toast.type]}
                       rounded-lg shadow-xl px-4 py-3`}
          >
            {iconMap[toast.type]}
            <p className="font-body text-sm text-dark flex-1">{toast.message}</p>
            <button
              onClick={() => {
                setToasts(prev => prev.map(t => t.id === toast.id ? { ...t, exiting: true } : t))
                setTimeout(() => {
                  setToasts(prev => prev.filter(t => t.id !== toast.id))
                }, 300)
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              <FaTimes className="text-sm" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}