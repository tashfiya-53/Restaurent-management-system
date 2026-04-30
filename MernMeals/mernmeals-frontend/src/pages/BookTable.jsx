import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCalendarAlt, FaClock, FaUsers, FaUser, FaEnvelope, FaPhone, FaCommentDots } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import API from '../api/axios'

const BookTable = () => {
  const { user } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone || !form.date || !form.time || !form.guests) {
      showToast('Please fill in all required fields', 'error')
      return
    }

    const today = new Date().toISOString().split('T')[0]
    if (form.date < today) {
      showToast('Please select a future date', 'error')
      return
    }

    setLoading(true)
    try {
      await API.post('/bookings', form)
      showToast('Table booked successfully! We will confirm shortly.', 'success')
      navigate('/my-orders')
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to book table', 'error')
    } finally {
      setLoading(false)
    }
  }

  const timeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="section-title">Reserve a Table</h1>
        <p className="section-subtitle">Book your perfect dining experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Info Side */}
        <div className="lg:col-span-2">
          <div className="bg-dark rounded-2xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-accent-500/20 rounded-full blur-2xl"></div>
            <div className="relative">
              <h3 className="font-display text-2xl font-bold mb-4">Dining with us</h3>
              <div className="space-y-4 font-body text-sm text-gray-300">
                <div className="flex items-start gap-3">
                  <FaClock className="text-accent-500 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Opening Hours</p>
                    <p>Mon-Fri: 10AM - 11PM</p>
                    <p>Sat: 9AM - 12AM</p>
                    <p>Sun: 11AM - 10PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaUsers className="text-accent-500 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Capacity</p>
                    <p>We can accommodate groups up to 50 guests</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaPhone className="text-accent-500 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Call Us</p>
                    <p>+880 1700-000000</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="font-body text-sm text-gray-300">
                  <span className="text-accent-400 font-semibold">Note:</span> Reservations are held for 15 minutes past the booking time. For parties of 10+, please call us directly.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-body text-sm font-medium text-gray-600 mb-1">Full Name *</label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                  <input type="text" name="name" value={form.name} onChange={handleChange} className="input-field !pl-10" />
                </div>
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-gray-600 mb-1">Email *</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                  <input type="email" name="email" value={form.email} onChange={handleChange} className="input-field !pl-10" />
                </div>
              </div>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Phone *</label>
              <div className="relative">
                <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="01XXXXXXXXX" className="input-field !pl-10" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-body text-sm font-medium text-gray-600 mb-1">Date *</label>
                <div className="relative">
                  <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                  <input type="date" name="date" value={form.date} onChange={handleChange} className="input-field !pl-10" />
                </div>
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-gray-600 mb-1">Time *</label>
                <div className="relative">
                  <FaClock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                  <select name="time" value={form.time} onChange={handleChange} className="input-field !pl-10">
                    <option value="">Select</option>
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-gray-600 mb-1">Guests *</label>
                <div className="relative">
                  <FaUsers className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                  <select name="guests" value={form.guests} onChange={handleChange} className="input-field !pl-10">
                    {[1,2,3,4,5,6,7,8,9,10,15,20,30,40,50].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Special Requests</label>
              <div className="relative">
                <FaCommentDots className="absolute left-3 top-3 text-gray-300 text-sm" />
                <textarea name="specialRequests" value={form.specialRequests} onChange={handleChange} rows={3} placeholder="Any dietary requirements, celebrations, etc." className="input-field !pl-10 resize-none" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
              {loading ? (
                <div className="spinner !w-5 !h-5 !border-2 !border-white/30 !border-t-white"></div>
              ) : 'Confirm Reservation'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BookTable