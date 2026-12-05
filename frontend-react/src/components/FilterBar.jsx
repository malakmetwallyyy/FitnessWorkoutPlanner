function FilterBar({
  categories,
  selectedCategory,
  onCategoryChange,
  sortOrder,
  onSortChange
}) {
  return (
    <div className="flex flex-wrap gap-4">

      <select
        value={selectedCategory}
        onChange={onCategoryChange}
        className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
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
        className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      >
        <option value="default">Default Order</option>
        <option value="ascending">Ascending</option>
        <option value="descending">Descending</option>
      </select>

    </div>
  )
}

export default FilterBar