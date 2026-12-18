function DataCard({ title, value, description, icon }) {
  return (
    <article className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 transition duration-200 hover:-translate-y-1 hover:border-emerald-500/60 hover:shadow-lg hover:shadow-emerald-500/5">

      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>

        {icon && (
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-lg"
          >
            {icon}
          </span>
        )}
      </div>

      <p className="mt-3 text-3xl font-bold text-emerald-400">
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
