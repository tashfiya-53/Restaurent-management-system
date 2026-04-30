import { useState, useEffect } from 'react'
import MenuCard from '../components/MenuCard'
import CategoryFilter from '../components/CategoryFilter'
import { FaSearch } from 'react-icons/fa'
import API from '../api/axios'

const Menu = () => {
  const [items, setItems] = useState([])
  const [filtered, setFiltered] = useState([])
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.get('/menu')
      .then(res => {
        setItems(res.data.data)
        setFiltered(res.data.data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let result = items
    if (category !== 'All') {
      result = result.filter(item => item.category === category)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(item =>
        item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
      )
    }
    setFiltered(result)
  }, [category, search, items])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="section-title">Our Menu</h1>
        <p className="section-subtitle">Explore our carefully crafted selection of dishes</p>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto mb-6">
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dishes..."
            className="input-field !pl-10"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <CategoryFilter selected={category} onSelect={setCategory} />
      </div>

      {/* Menu Grid */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="spinner"></div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-body text-gray-400 text-lg">No dishes found matching your criteria.</p>
        </div>
      ) : (
        <>
          <p className="font-body text-sm text-gray-400 mb-4">{filtered.length} dishes found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(item => (
              <MenuCard key={item._id} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Menu