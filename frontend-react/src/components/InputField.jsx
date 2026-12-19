import { useId, useState } from 'react'

function InputField({ label, type = 'text', error, hint, id, ...props }) {
  const autoId = useId()
  const inputId = id || autoId

  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'

  // Links the input to its error or hint for screen readers
  let describedBy
  if (error) {
    describedBy = `${inputId}-error`
  } else if (hint) {
    describedBy = `${inputId}-hint`
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>

      <div className="relative">
        <input
          id={inputId}
          type={isPassword && visible ? 'text' : type}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy}
          className={`w-full rounded-lg border bg-white p-3 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 ${
            error ? 'border-red-400 dark:border-red-500' : 'border-slate-300 dark:border-slate-600'
          } ${isPassword ? 'pr-16' : ''}`}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-pressed={visible}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            {visible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>

      {hint && !error && (
        <p id={`${inputId}-hint`} className="text-sm text-slate-500 dark:text-slate-400">
          {hint}
        </p>
      )}

      {error && (
        <p id={`${inputId}-error`} role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

export default InputField
