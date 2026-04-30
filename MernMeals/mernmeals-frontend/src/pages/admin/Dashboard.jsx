import { useState, useEffect } from 'react'
import { FaUsers, FaClipboardList, FaCalendarAlt, FaUtensils, FaDollarSign } from 'react-icons/fa'
import API from '../../api/axios'

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.get('/admin/stats')
      .then(res => setStats(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="flex justify-center py-16"><div className="spinner"></div></div>
  }

  if (!stats) {
    return <p className="text-center text-gray-400 py-16">Failed to load dashboard data</p>
  }

  const statCards = [
    { icon: FaUsers, label: 'Total Users', value: stats.totalUsers, color: 'bg-blue-500', bgLight: 'bg-blue-50' },
    { icon: FaClipboardList, label: 'Total Orders', value: stats.totalOrders, color: 'bg-accent-500', bgLight: 'bg-accent-50' },
    { icon: FaCalendarAlt, label: 'Total Bookings', value: stats.totalBookings, color: 'bg-purple-500', bgLight: 'bg-purple-50' },
    { icon: FaUtensils, label: 'Menu Items', value: stats.totalMenuItems, color: 'bg-green-500', bgLight: 'bg-green-50' },
    { icon: FaDollarSign, label: 'Total Revenue', value: `৳${stats.totalRevenue.toLocaleString()}`, color: 'bg-primary-500', bgLight: 'bg-primary-50' }
  ]

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    preparing: 'bg-orange-100 text-orange-700',
    ready: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-dark">Dashboard</h1>
        <p className="font-body text-gray-400 text-sm mt-1">Welcome back, Admin</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {statCards.map((card, i) => (
          <div key={i} className="bg-white rounded-xl p-5 shadow-sm">
            <div className={`w-10 h-10 ${card.bgLight} rounded-xl flex items-center justify-center mb-3`}>
              <card.icon className={`${card.color.replace('bg-', 'text-')} text-lg`} />
            </div>
            <p className="font-body text-xs text-gray-400">{card.label}</p>
            <p className="font-display text-xl font-bold text-dark mt-0.5">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-display text-lg font-semibold text-dark">Recent Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase tracking-wider">Order</th>
                <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stats.recentOrders?.map(order => (
                <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 font-body text-sm text-dark font-medium">#{order._id?.slice(-8).toUpperCase()}</td>
                  <td className="px-5 py-3 font-body text-sm text-gray-600">{order.user?.name || 'Unknown'}</td>
                  <td className="px-5 py-3 font-body text-sm font-semibold text-dark">৳{order.totalAmount}</td>
                  <td className="px-5 py-3">
                    <span className={`badge ${statusColors[order.status]}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-body text-sm text-gray-400">
                    {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </td>
                </tr>
              ))}
              {stats.recentOrders?.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-5 py-8 text-center font-body text-gray-400">No orders yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard