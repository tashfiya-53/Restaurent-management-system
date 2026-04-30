import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import API from '../api/axios'

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    deliveryAddress: user?.address || '',
    phone: user?.phone || '',
    paymentMethod: 'cash_on_delivery',
    notes: ''
  })
  const [loading, setLoading] = useState(false)

  const deliveryFee = cartTotal >= 500 ? 0 : 60
  const grandTotal = cartTotal + deliveryFee

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.deliveryAddress || !form.phone) {
      showToast('Please fill in delivery address and phone', 'error')
      return
    }
    if (cartItems.length === 0) {
      showToast('Your cart is empty', 'error')
      navigate('/menu')
      return
    }

    setLoading(true)
    try {
      const orderData = {
        items: cartItems.map(item => ({
          menuItem: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        deliveryAddress: form.deliveryAddress,
        phone: form.phone,
        paymentMethod: form.paymentMethod,
        notes: form.notes
      }

      await API.post('/orders', orderData)
      clearCart()
      showToast('Order placed successfully!', 'success')
      navigate('/my-orders')
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to place order', 'error')
    } finally {
      setLoading(false)
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h2 className="font-display text-2xl font-bold text-dark mb-2">Nothing to checkout</h2>
        <p className="font-body text-gray-400 mb-6">Your cart is empty. Add some items first.</p>
        <button onClick={() => navigate('/menu')} className="btn-primary">Browse Menu</button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="section-title mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
            <h3 className="font-display text-lg font-semibold text-dark">Delivery Information</h3>

            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Delivery Address *</label>
              <textarea
                name="deliveryAddress"
                value={form.deliveryAddress}
                onChange={handleChange}
                rows={3}
                placeholder="House no, Road, Area, City..."
                className="input-field resize-none"
              />
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="01XXXXXXXXX"
                className="input-field"
              />
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Payment Method</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { value: 'cash_on_delivery', label: 'Cash on Delivery' },
                  { value: 'card', label: 'Card Payment' },
                  { value: 'mobile_payment', label: 'Mobile Payment' }
                ].map(pm => (
                  <label
                    key={pm.value}
                    className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all font-body text-sm
                      ${form.paymentMethod === pm.value
                        ? 'border-primary-500 bg-primary-50 text-primary-600'
                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                      }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={pm.value}
                      checked={form.paymentMethod === pm.value}
                      onChange={handleChange}
                      className="accent-primary-500"
                    />
                    {pm.label}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Special Notes</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={2}
                placeholder="Any special instructions..."
                className="input-field resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <div className="spinner !w-5 !h-5 !border-2 !border-white/30 !border-t-white"></div>
              ) : (
                `Place Order — ৳${grandTotal}`
              )}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
            <h3 className="font-display text-lg font-semibold text-dark mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
              {cartItems.map(item => (
                <div key={item._id} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm text-dark font-medium truncate">{item.name}</p>
                    <p className="font-body text-xs text-gray-400">x{item.quantity}</p>
                  </div>
                  <span className="font-body text-sm font-semibold text-dark">৳{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <hr className="border-gray-100 my-4" />
            <div className="space-y-2">
              <div className="flex justify-between font-body text-sm">
                <span className="text-gray-400">Subtotal</span>
                <span className="text-dark">৳{cartTotal}</span>
              </div>
              <div className="flex justify-between font-body text-sm">
                <span className="text-gray-400">Delivery</span>
                <span className={deliveryFee === 0 ? 'text-green-500 font-medium' : 'text-dark'}>
                  {deliveryFee === 0 ? 'Free' : `৳${deliveryFee}`}
                </span>
              </div>
              <hr className="border-gray-100" />
              <div className="flex justify-between">
                <span className="font-body font-semibold text-dark">Total</span>
                <span className="font-display text-xl font-bold text-primary-500">৳{grandTotal}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout