function FilterBar({ categories, selectedCategory, onCategoryChange, sortOrder, onSortChange }) {
  return (
    <div className="flex flex-wrap gap-3">

      <select
        value={selectedCategory}
        onChange={onCategoryChange}
        className="rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
      >
        <option value="All">All Categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        value={sortOrder}
        onChange={onSortChange}
        className="rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
      >
        <option value="default">Default Order</option>
        <option value="ascending">Ascending</option>
        <option value="descending">Descending</option>
      </select>

    </div>
  )
}

export default FilterBar
