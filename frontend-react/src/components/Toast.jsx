// A single toast notification item.
function Toast({ toast, onRemove }) {
  const typeClasses = {
    success: 'border-emerald-500/70 bg-emerald-600 text-white dark:bg-emerald-950/95 dark:text-emerald-100',
    error: 'border-red-500/70 bg-red-600 text-white dark:bg-red-950/95 dark:text-red-100',
    info: 'border-sky-500/70 bg-sky-600 text-white dark:bg-sky-950/95 dark:text-sky-100'
  }

  return (
    <div
      key={toast.id}
      role="alert"
      aria-live="polite"
      className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg ${typeClasses[toast.type] || typeClasses.info}`}
    >
      <span className="shrink-0 rounded-full bg-white/20 p-1">{toast.icon}</span>

      <div className="flex-1">
        <p className="text-sm font-medium">{toast.message}</p>
      </div>

      <button
        type="button"
        onClick={onRemove}
        aria-label="Dismiss notification"
        className="rounded p-1 text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
      >
        ×
      </button>
    </div>
  )
}

export default Toast
