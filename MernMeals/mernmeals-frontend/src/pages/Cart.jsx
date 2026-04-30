import { Link } from 'react-router-dom'
import { FaTrash, FaMinus, FaPlus, FaShoppingBag, FaArrowLeft } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <FaShoppingBag className="text-6xl text-gray-200 mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold text-dark mb-2">Your cart is empty</h2>
        <p className="font-body text-gray-400 mb-6">Add some delicious items from our menu</p>
        <Link to="/menu" className="btn-primary inline-flex items-center gap-2">
          <FaArrowLeft className="text-sm" /> Browse Menu
        </Link>
      </div>
    )
  }

  const deliveryFee = cartTotal >= 500 ? 0 : 60
  const grandTotal = cartTotal + deliveryFee

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="section-title">Your Cart</h1>
        <button onClick={clearCart} className="font-body text-sm text-red-400 hover:text-red-500 transition-colors">
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map(item => (
            <div key={item._id || item.menuItem} className="bg-white rounded-xl p-4 flex gap-4 shadow-sm">
              <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold text-dark truncate">{item.name}</h3>
                <p className="font-body text-primary-500 font-semibold mt-1">৳{item.price}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item._id || item.menuItem, item.quantity - 1)}
                      className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                    >
                      <FaMinus className="text-xs" />
                    </button>
                    <span className="font-body font-semibold text-dark w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id || item.menuItem, item.quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                    >
                      <FaPlus className="text-xs" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-body font-semibold text-dark">৳{item.price * item.quantity}</span>
                    <button
                      onClick={() => removeFromCart(item._id || item.menuItem)}
                      className="text-gray-300 hover:text-red-400 transition-colors"
                    >
                      <FaTrash className="text-sm" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
            <h3 className="font-display text-lg font-semibold text-dark mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between font-body text-sm">
                <span className="text-gray-400">Subtotal ({cartItems.length} items)</span>
                <span className="text-dark font-medium">৳{cartTotal}</span>
              </div>
              <div className="flex justify-between font-body text-sm">
                <span className="text-gray-400">Delivery Fee</span>
                <span className={`font-medium ${deliveryFee === 0 ? 'text-green-500' : 'text-dark'}`}>
                  {deliveryFee === 0 ? 'Free' : `৳${deliveryFee}`}
                </span>
              </div>
              {deliveryFee > 0 && (
                <p className="font-body text-xs text-accent-500">Add ৳{500 - cartTotal} more for free delivery</p>
              )}
              <hr className="border-gray-100" />
              <div className="flex justify-between font-body">
                <span className="font-semibold text-dark">Total</span>
                <span className="font-display text-xl font-bold text-primary-500">৳{grandTotal}</span>
              </div>
            </div>
            <Link to="/checkout" className="btn-primary w-full block text-center">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart