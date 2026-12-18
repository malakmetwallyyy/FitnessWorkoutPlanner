import { createContext, useState, useCallback, useEffect } from 'react'

import Toast from './Toast'

export const ToastContext = createContext()

const icons = {
  success: '✔',
  error: '✖',
  info: 'ℹ'
}

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  // Show a toast notification
  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current, { id, message, type, icon: icons[type] }])
    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((t) => t.id !== id))
  }, [])

  // Auto-remove each toast after 5 seconds
  useEffect(() => {
    const timers = toasts.map((toast) => {
      return setTimeout(() => {
        removeToast(toast.id)
      }, 5000)
    })
    return () => {
      timers.forEach((timer) => clearTimeout(timer))
    }
  }, [toasts, removeToast])

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}

      {/* Toast container positioned at top-right */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <Toast toast={toast} onRemove={removeToast} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export default ToastProvider
