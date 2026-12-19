function DataCard({ title, value, description, icon }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>

        {icon && (
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-lg"
          >
            {icon}
          </span>
        )}
      </div>

      <p className="mt-2 text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
        {value}
      </p>

      {description && (
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {description}
        </p>
      )}
    </article>
  )
}

export default DataCard
