import { useEffect } from 'react'

// Confirmation dialog shown before deleting a record.
function ConfirmModal({ isOpen, onConfirm, onClose, title = 'Delete item?', confirmLabel = 'Delete' }) {
  // Close with the Escape key
  useEffect(() => {
    if (!isOpen) return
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
        aria-labelledby="confirm-title"
        className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="confirm-title" className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
          {title}
        </h2>

        <p className="mb-6 text-slate-600 dark:text-slate-300">
          This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 dark:border-slate-600 px-4 py-2 text-slate-900 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg border border-red-500 bg-red-900/40 px-4 py-2 text-red-300 hover:bg-red-900/60 focus-visible:outline-2 focus-visible:outline-red-400"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
