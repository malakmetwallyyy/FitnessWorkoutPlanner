import { Link } from 'react-router-dom'

const styles = {
  primary: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 hover:shadow-lg hover:shadow-emerald-500/25',
  outline: 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800',
  danger: 'bg-red-600 hover:bg-red-500 text-white hover:shadow-lg hover:shadow-red-600/20'
}

// Pass "to" and the button becomes a link to another page
function Button({ children, type = 'button', variant = 'primary', to, className = '', ...props }) {
  const classes = `inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-center font-semibold transition duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${styles[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
