import { useState, useEffect } from 'react'
import API from '../../api/axios'
import { useToast } from '../../context/ToastContext'

const BookingManagement = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')
  const { showToast } = useToast()

  useEffect(() => {
    fetchBookings()
  }, [filter])

  const fetchBookings = () => {
    setLoading(true)
    API.get(`/bookings${filter ? `?status=${filter}` : ''}`)
      .then(res => setBookings(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  const updateStatus = async (bookingId, status) => {
    try {
      await API.put(`/bookings/${bookingId}/status`, { status })
      showToast(`Booking ${status}`, 'success')
      fetchBookings()
    } catch (error) {
      showToast('Failed to update', 'error')
    }
  }

  const deleteBooking = async (bookingId) => {
    if (!window.confirm('Delete this booking?')) return
    try {
      await API.delete(`/bookings/${bookingId}`)
      showToast('Booking deleted', 'success')
      fetchBookings()
    } catch (error) {
      showToast('Failed to delete', 'error')
    }
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-dark">Booking Management</h1>
          <p className="font-body text-gray-400 text-sm mt-1">{bookings.length} bookings</p>
        </div>
        <select value={filter} onChange={e => setFilter(e.target.value)} className="input-field !w-auto text-sm">
          <option value="">All Statuses</option>
          {['pending', 'confirmed', 'cancelled'].map(s => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><div className="spinner"></div></div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl">
          <p className="font-body text-gray-400">No bookings found</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Name</th>
                  <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Date & Time</th>
                  <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Guests</th>
                  <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Contact</th>
                  <th className="text-left px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-right px-5 py-3 font-body text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bookings.map(booking => (
                  <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <p className="font-body text-sm font-medium text-dark">{booking.name}</p>
                      <p className="font-body text-xs text-gray-400">{booking.email}</p>
                    </td>
                    <td className="px-5 py-3">
                      <p className="font-body text-sm text-dark">{booking.date}</p>
                      <p className="font-body text-xs text-gray-400">{booking.time}</p>
                    </td>
                    <td className="px-5 py-3 font-body text-sm text-dark">{booking.guests}</td>
                    <td className="px-5 py-3 font-body text-sm text-gray-500">{booking.phone}</td>
                    <td className="px-5 py-3">
                      <span className={`badge ${statusColors[booking.status]}`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {booking.status === 'pending' && (
                          <button
                            onClick={() => updateStatus(booking._id, 'confirmed')}
                            className="badge bg-green-100 text-green-700 cursor-pointer hover:opacity-80"
                          >
                            Confirm
                          </button>
                        )}
                        {booking.status !== 'cancelled' && (
                          <button
                            onClick={() => updateStatus(booking._id, 'cancelled')}
                            className="badge bg-red-100 text-red-700 cursor-pointer hover:opacity-80"
                          >
                            Cancel
                          </button>
                        )}
                        <button
                          onClick={() => deleteBooking(booking._id)}
                          className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-colors text-xs"
                        >
                          ✕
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
    </div>
  )
}

export default BookingManagement