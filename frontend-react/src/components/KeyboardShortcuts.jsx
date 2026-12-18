import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

// Global keyboard shortcuts:
//   Ctrl/Cmd + K -> open Exercise Library (quick search)
//   Escape       -> handled by individual modals
function KeyboardShortcuts() {
  const navigate = useNavigate()

  useEffect(() => {
    function handleKey(event) {
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault()
        navigate('/exercises')
      }
    }

    document.addEventListener('keydown', handleKey)

    return () => document.removeEventListener('keydown', handleKey)
  }, [navigate])

  return null
}

export default KeyboardShortcuts
