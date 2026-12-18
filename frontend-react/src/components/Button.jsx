import { Link } from 'react-router-dom'

const styles = {
  primary: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 dark:text-slate-900 hover:shadow-lg hover:shadow-emerald-500/20',
  outline: 'border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-800 hover:border-slate-400 dark:hover:border-slate-500',
  danger: 'bg-red-600 hover:bg-red-500 text-white'
}

// Pass "to" and the button becomes a link to another page
function Button({ children, type = 'button', variant = 'primary', to, className = '', ...props }) {
  const classes = `inline-block rounded-lg px-5 py-2.5 text-center font-semibold transition duration-150 active:scale-95 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${styles[variant]} ${className}`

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
