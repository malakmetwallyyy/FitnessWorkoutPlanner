function DataCard({ title, value, description }) {
  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
      <p className="text-slate-400">{title}</p>

      <h2 className="text-3xl font-bold text-emerald-400 mt-2">
        {value}
      </h2>

      {description && (
        <p className="text-slate-500 text-sm mt-2">
          {description}
        </p>
      )}
    </div>
  )
}

export default DataCard