import { useEffect } from 'react'

function Modal({ isOpen, onClose, title, children }) {

  // Close with the Escape key
  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handleKey(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6"
        onClick={(event) => event.stopPropagation()}
      >

        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="modal-title" className="text-xl font-bold text-slate-900 dark:text-white">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded px-2 text-2xl text-slate-500 dark:text-slate-400 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            ×
          </button>
        </div>

        {children}

      </div>

    </div>
  )
}

export default Modal
