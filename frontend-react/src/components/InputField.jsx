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
      <label htmlFor={inputId} className="text-slate-600 dark:text-slate-300 font-medium">
        {label}
      </label>

      <div className="relative">
        <input
          id={inputId}
          type={isPassword && visible ? 'text' : type}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy}
          className={`w-full rounded-lg border bg-slate-100 dark:bg-slate-800 p-3 text-slate-900 dark:text-white outline-none focus:border-emerald-500 ${
            error ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'
          } ${isPassword ? 'pr-16' : ''}`}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-pressed={visible}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 dark:text-slate-400 hover:text-emerald-400"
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
        <p id={`${inputId}-error`} role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

export default InputField
