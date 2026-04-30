const categories = [
  'All',
  'Starters',
  'Main Course',
  'Burgers & Sandwiches',
  'Pizza',
  'Desserts',
  'Beverages'
]

const CategoryFilter = ({ selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-200
            ${selected === cat
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
              : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter