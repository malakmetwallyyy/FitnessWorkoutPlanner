// Simple spinning loader shown while data is being fetched from the API.
function LoadingSpinner({ size = 'large', text = 'Loading...' }) {
  const sizeClasses = {
    small: 'h-5 w-5',
    large: 'h-10 w-10'
  }

  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-8"
      role="status"
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        className={`${sizeClasses[size] || sizeClasses.large} rounded-full border-4 border-slate-300 dark:border-slate-600 border-t-emerald-500 animate-spin`}
      ></span>

      <p className="text-sm text-slate-500 dark:text-slate-400">{text}</p>
    </div>
  )
}

export default LoadingSpinner
