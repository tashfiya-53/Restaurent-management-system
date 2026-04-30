import { useState, useEffect } from 'react'
import API from '../../api/axios'
import { useToast } from '../../context/ToastContext'

const OrderManagement = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')
  const { showToast } = useToast()

  useEffect(() => {
    fetchOrders()
  }, [filter])

  const fetchOrders = () => {
    setLoading(true)
    API.get(`/orders${filter ? `?status=${filter}` : ''}`)
      .then(res => setOrders(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  const updateStatus = async (orderId, status) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status })
      showToast(`Order status updated to ${status}`, 'success')
      fetchOrders()
    } catch (error) {
      showToast('Failed to update status', 'error')
    }
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    preparing: 'bg-orange-100 text-orange-700',
    ready: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  }

  const allStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled']

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-dark">Order Management</h1>
          <p className="font-body text-gray-400 text-sm mt-1">{orders.length} orders</p>
        </div>
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="input-field !w-auto text-sm"
        >
          <option value="">All Statuses</option>
          {allStatuses.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><div className="spinner"></div></div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl">
          <p className="font-body text-gray-400">No orders found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <p className="font-body text-sm text-gray-400">#{order._id?.slice(-8).toUpperCase()}</p>
                  <p className="font-body text-sm font-medium text-dark mt-0.5">{order.user?.name || 'Unknown'} — {order.user?.email}</p>
                  <p className="font-body text-xs text-gray-400 mt-0.5">{order.user?.phone || order.phone}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-lg font-bold text-primary-500">৳{order.totalAmount}</p>
                  <span className={`badge mt-1 ${statusColors[order.status]}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              </div>

              {/* Items */}
              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                {order.items?.map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-1">
                    <span className="font-body text-sm text-dark">{item.name} x{item.quantity}</span>
                    <span className="font-body text-sm text-gray-500">৳{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-body text-xs text-gray-400">
                  <p>Delivery: {order.deliveryAddress}</p>
                  <p>Payment: {order.paymentMethod?.replace(/_/g, ' ')}</p>
                  <p>{new Date(order.createdAt).toLocaleString()}</p>
                </div>

                {/* Status Update Buttons */}
                {order.status !== 'delivered' && order.status !== 'cancelled' && (
                  <div className="flex gap-1.5 flex-wrap">
                    {allStatuses
                      .filter(s => s !== order.status && s !== 'cancelled')
                      .map(s => {
                        const idx = allStatuses.indexOf(order.status)
                        const targetIdx = allStatuses.indexOf(s)
                        if (targetIdx !== idx + 1 && s !== 'delivered') return null
                        return (
                          <button
                            key={s}
                            onClick={() => updateStatus(order._id, s)}
                            className={`badge ${statusColors[s]} cursor-pointer hover:opacity-80 transition-opacity`}
                          >
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </button>
                        )
                      })
                    }
                    <button
                      onClick={() => updateStatus(order._id, 'cancelled')}
                      className="badge bg-red-100 text-red-700 cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default OrderManagement