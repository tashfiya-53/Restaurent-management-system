import { useState, useEffect } from 'react'
import { FaBox, FaCalendar, FaMapMarkerAlt, FaPhone, FaCreditCard } from 'react-icons/fa'
import API from '../api/axios'

const OrderTracking = () => {
  const [orders, setOrders] = useState([])
  const [bookings, setBookings] = useState([])
  const [activeTab, setActiveTab] = useState('orders')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, bookingsRes] = await Promise.all([
          API.get('/orders/my-orders'),
          API.get('/bookings/my-bookings')
        ])
        setOrders(ordersRes.data.data)
        setBookings(bookingsRes.data.data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    preparing: 'bg-orange-100 text-orange-700',
    ready: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  }

  const orderSteps = ['pending', 'confirmed', 'preparing', 'ready', 'delivered']
  const getStepIndex = (status) => orderSteps.indexOf(status)

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="section-title mb-8">My Orders & Bookings</h1>

      {/* Tabs */}
      <div className="flex gap-2 mb-8">
        {[
          { key: 'orders', label: `Orders (${orders.length})` },
          { key: 'bookings', label: `Bookings (${bookings.length})` }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2.5 rounded-lg font-body text-sm font-medium transition-all
              ${activeTab === tab.key
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl">
              <FaBox className="text-5xl text-gray-200 mx-auto mb-3" />
              <p className="font-body text-gray-400">No orders yet. Start ordering!</p>
            </div>
          ) : (
            orders.map(order => {
              const stepIdx = getStepIndex(order.status)
              const isCancelled = order.status === 'cancelled'
              return (
                <div key={order._id} className="bg-white rounded-2xl p-6 shadow-sm">
                  {/* Order Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-gray-100">
                    <div>
                      <p className="font-body text-xs text-gray-400">Order ID</p>
                      <p className="font-body text-sm font-semibold text-dark">#{order._id?.slice(-8).toUpperCase()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-body text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                      <span className={`badge mt-1 ${statusColors[order.status]}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {!isCancelled && (
                    <div className="mb-5">
                      <div className="flex items-center justify-between mb-2">
                        {['Pending', 'Confirmed', 'Preparing', 'Ready', 'Delivered'].map((label, i) => (
                          <div key={i} className="flex flex-col items-center">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
                              ${i <= stepIdx ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                              {i < stepIdx ? '✓' : i + 1}
                            </div>
                            <span className="font-body text-[10px] text-gray-400 mt-1 hidden sm:block">{label}</span>
                          </div>
                        ))}
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary-500 rounded-full transition-all duration-500"
                          style={{ width: `${(stepIdx / 4) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Items */}
                  <div className="space-y-2 mb-4">
                    {order.items?.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                        <span className="font-body text-sm text-dark flex-1">{item.name} x{item.quantity}</span>
                        <span className="font-body text-sm font-medium text-dark">৳{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Order Details */}
                  <div className="flex flex-wrap gap-4 text-xs text-gray-400 font-body">
                    <span className="flex items-center gap-1"><FaMapMarkerAlt /> {order.deliveryAddress}</span>
                    <span className="flex items-center gap-1"><FaPhone /> {order.phone}</span>
                    <span className="flex items-center gap-1"><FaCreditCard /> {order.paymentMethod?.replace(/_/g, ' ')}</span>
                  </div>

                  <div className="text-right mt-3 pt-3 border-t border-gray-100">
                    <span className="font-display text-lg font-bold text-primary-500">৳{order.totalAmount}</span>
                  </div>
                </div>
              )
            })
          )}
        </div>
      )}

      {/* Bookings Tab */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl">
              <FaCalendar className="text-5xl text-gray-200 mx-auto mb-3" />
              <p className="font-body text-gray-400">No bookings yet. Reserve a table!</p>
            </div>
          ) : (
            bookings.map(booking => (
              <div key={booking._id} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <p className="font-display font-semibold text-dark">{booking.name}</p>
                    <p className="font-body text-sm text-gray-400">{booking.email}</p>
                  </div>
                  <span className={`badge ${statusColors[booking.status]}`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <p className="font-body text-xs text-gray-400">Date</p>
                    <p className="font-body text-sm font-medium text-dark">{booking.date}</p>
                  </div>
                  <div>
                    <p className="font-body text-xs text-gray-400">Time</p>
                    <p className="font-body text-sm font-medium text-dark">{booking.time}</p>
                  </div>
                  <div>
                    <p className="font-body text-xs text-gray-400">Guests</p>
                    <p className="font-body text-sm font-medium text-dark">{booking.guests}</p>
                  </div>
                  <div>
                    <p className="font-body text-xs text-gray-400">Phone</p>
                    <p className="font-body text-sm font-medium text-dark">{booking.phone}</p>
                  </div>
                </div>
                {booking.specialRequests && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="font-body text-xs text-gray-400">Special Requests:</p>
                    <p className="font-body text-sm text-dark">{booking.specialRequests}</p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default OrderTracking