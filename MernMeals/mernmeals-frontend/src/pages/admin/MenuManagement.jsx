import { useState, useEffect } from 'react'
import { FaPlus, FaEdit, FaTrash, FaTimes, FaSave } from 'react-icons/fa'
import API from '../../api/axios'
import { useToast } from '../../context/ToastContext'

const MenuManagement = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [saving, setSaving] = useState(false)
  const { showToast } = useToast()

  const emptyForm = {
    name: '', description: '', price: '', category: 'Starters',
    image: '', isVegetarian: false, isAvailable: true, isFeatured: false, rating: 4.5
  }
  const [form, setForm] = useState(emptyForm)

  const categories = ['Starters', 'Main Course', 'Burgers & Sandwiches', 'Pizza', 'Desserts', 'Beverages']

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = () => {
    setLoading(true)
    API.get('/menu/admin/all')
      .then(res => setItems(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const openAdd = () => {
    setEditingItem(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  const openEdit = (item) => {
    setEditingItem(item)
    setForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      image: item.image,
      isVegetarian: item.isVegetarian,
      isAvailable: item.isAvailable,
      isFeatured: item.isFeatured,
      rating: item.rating
    })
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.description || !form.price || !form.image) {
      showToast('Please fill in all required fields', 'error')
      return
    }

    setSaving(true)
    try {
      const payload = { ...form, price: Number(form.price), rating: Number(form.rating) }
      if (editingItem) {
        await API.put(`/menu/${editingItem._id}`, payload)
        showToast('Menu item updated', 'success')
      } else {
        await API.post('/menu', payload)
        showToast('Menu item added', 'success')
      }
      setShowModal(false)
      fetchItems()
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to save', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return
    try {
      await API.delete(`/menu/${id}`)
      showToast('Menu item deleted', 'success')
      fetchItems()
    } catch (error) {
      showToast('Failed to delete', 'error')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-dark">Menu Management</h1>
          <p className="font-body text-gray-400 text-sm mt-1">{items.length} items</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2 text-sm">
          <FaPlus className="text-xs" /> Add Item
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><div className="spinner"></div></div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Item</th>
                  <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Category</th>
                  <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Price</th>
                  <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-right px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map(item => (
                  <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-body text-sm font-medium text-dark">{item.name}</p>
                          <p className="font-body text-xs text-gray-400 truncate max-w-[200px]">{item.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className="badge bg-gray-100 text-gray-600">{item.category}</span>
                    </td>
                    <td className="px-5 py-3 font-body text-sm font-semibold text-dark">৳{item.price}</td>
                    <td className="px-5 py-3">
                      <div className="flex gap-1">
                        <span className={`badge ${item.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {item.isAvailable ? 'Available' : 'Unavailable'}
                        </span>
                        {item.isFeatured && (
                          <span className="badge bg-green-100 text-green-700">Featured</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEdit(item)} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center hover:bg-blue-100 transition-colors">
                          <FaEdit className="text-xs" />
                        </button>
                        <button onClick={() => handleDelete(item._id)} className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-colors">
                          <FaTrash className="text-xs" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="font-display text-lg font-semibold text-dark">
                {editingItem ? 'Edit Item' : 'Add New Item'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block font-body text-sm font-medium text-gray-600 mb-1">Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} className="input-field" />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-gray-600 mb-1">Description *</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="input-field resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-sm font-medium text-gray-600 mb-1">Price (৳) *</label>
                  <input type="number" name="price" value={form.price} onChange={handleChange} min="0" className="input-field" />
                </div>
                <div>
                  <label className="block font-body text-sm font-medium text-gray-600 mb-1">Category *</label>
                  <select name="category" value={form.category} onChange={handleChange} className="input-field">
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-gray-600 mb-1">Image URL *</label>
                <input type="url" name="image" value={form.image} onChange={handleChange} placeholder="https://images.unsplash.com/..." className="input-field" />
                {form.image && (
                  <img src={form.image} alt="Preview" className="mt-2 w-20 h-20 rounded-lg object-cover" onError={e => e.target.style.display = 'none'} />
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-sm font-medium text-gray-600 mb-1">Rating</label>
                  <input type="number" name="rating" value={form.rating} onChange={handleChange} min="0" max="5" step="0.1" className="input-field" />
                </div>
                <div className="flex items-end space-x-4 pb-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" name="isVegetarian" checked={form.isVegetarian} onChange={handleChange} className="accent-green-500 w-4 h-4" />
                    <span className="font-body text-sm text-gray-600">Vegetarian</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} className="accent-green-500 w-4 h-4" />
                    <span className="font-body text-sm text-gray-600">Featured</span>
                  </label>
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="isAvailable" checked={form.isAvailable} onChange={handleChange} className="accent-green-500 w-4 h-4" />
                <span className="font-body text-sm text-gray-600">Available</span>
              </label>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-outline flex-1 text-sm">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm disabled:opacity-60">
                  {saving ? <div className="spinner !w-4 !h-4 !border-2 !border-white/30 !border-t-white"></div> : <FaSave className="text-xs" />}
                  {editingItem ? 'Update' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default MenuManagement