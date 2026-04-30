import { FaStar, FaLeaf, FaPlus } from 'react-icons/fa'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

const MenuCard = ({ item }) => {
  const { addToCart } = useCart()
  const { showToast } = useToast()

  const handleAddToCart = () => {
    addToCart({
      _id: item._id,
      menuItem: item._id,
      name: item.name,
      price: item.price,
      image: item.image
    })
    showToast(`${item.name} added to cart`, 'success')
  }

  return (
    <div className="card group">
      <div className="relative overflow-hidden h-48">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="badge bg-white/90 text-dark backdrop-blur-sm">{item.category}</span>
          {item.isVegetarian && (
            <span className="badge bg-green-500 text-white flex items-center gap-1">
              <FaLeaf className="text-xs" /> Veg
            </span>
          )}
        </div>

        {/* Add to cart button */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 w-10 h-10 bg-accent-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-accent-600 shadow-lg"
        >
          <FaPlus className="text-sm" />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-display text-lg font-semibold text-dark leading-snug">{item.name}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <FaStar className="text-accent-500 text-xs" />
            <span className="font-body text-sm text-gray-500">{item.rating}</span>
          </div>
        </div>
        <p className="font-body text-sm text-gray-400 leading-relaxed mb-3 line-clamp-2">{item.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-display text-xl font-bold text-primary-500">৳{item.price}</span>
          <button
            onClick={handleAddToCart}
            className="text-sm font-body font-semibold text-accent-600 hover:text-accent-700 transition-colors flex items-center gap-1"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default MenuCard