import { useState } from 'react'
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLock, FaSave, FaCheckCircle } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const Profile = () => {
  const { user, updateProfile, changePassword } = useAuth()
  const { showToast } = useToast()

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || ''
  })
  const [passForm, setPassForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [passLoading, setPassLoading] = useState(false)

  const handleProfileChange = (e) => setProfileForm({ ...profileForm, [e.target.name]: e.target.value })

  const handleProfileSubmit = async (e) => {
    e.preventDefault()
    if (!profileForm.name || !profileForm.email) {
      showToast('Name and email are required', 'error')
      return
    }
    setLoading(true)
    try {
      await updateProfile(profileForm)
      showToast('Profile updated successfully', 'success')
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to update profile', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handlePassChange = (e) => setPassForm({ ...passForm, [e.target.name]: e.target.value })

  const handlePassSubmit = async (e) => {
    e.preventDefault()
    if (!passForm.currentPassword || !passForm.newPassword) {
      showToast('Please fill in all password fields', 'error')
      return
    }
    if (passForm.newPassword.length < 6) {
      showToast('New password must be at least 6 characters', 'error')
      return
    }
    if (passForm.newPassword !== passForm.confirmPassword) {
      showToast('Passwords do not match', 'error')
      return
    }
    setPassLoading(true)
    try {
      await changePassword(passForm.currentPassword, passForm.newPassword)
      showToast('Password changed successfully', 'success')
      setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to change password', 'error')
    } finally {
      setPassLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="section-title mb-8">My Profile</h1>

      {/* Profile Info Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
          <div className="w-16 h-16 rounded-full bg-primary-500 flex items-center justify-center text-white text-xl font-display font-bold">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-dark">{user?.name}</h2>
            <p className="font-body text-sm text-gray-400">{user?.email}</p>
            <span className="badge bg-accent-100 text-accent-700 mt-1">
              {user?.role === 'admin' ? 'Administrator' : 'Customer'}
            </span>
          </div>
        </div>

        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Full Name</label>
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                <input type="text" name="name" value={profileForm.name} onChange={handleProfileChange} className="input-field !pl-10" />
              </div>
            </div>
            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                <input type="email" name="email" value={profileForm.email} onChange={handleProfileChange} className="input-field !pl-10" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Phone</label>
              <div className="relative">
                <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                <input type="tel" name="phone" value={profileForm.phone} onChange={handleProfileChange} className="input-field !pl-10" />
              </div>
            </div>
            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Address</label>
              <div className="relative">
                <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                <input type="text" name="address" value={profileForm.address} onChange={handleProfileChange} className="input-field !pl-10" />
              </div>
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-60">
            {loading ? <div className="spinner !w-4 !h-4 !border-2 !border-white/30 !border-t-white"></div> : <FaSave className="text-sm" />}
            Save Changes
          </button>
        </form>
      </div>

      {/* Change Password */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="font-display text-lg font-semibold text-dark mb-4 flex items-center gap-2">
          <FaLock className="text-gray-400" /> Change Password
        </h3>
        <form onSubmit={handlePassSubmit} className="space-y-4">
          <div>
            <label className="block font-body text-sm font-medium text-gray-600 mb-1">Current Password</label>
            <input type="password" name="currentPassword" value={passForm.currentPassword} onChange={handlePassChange} placeholder="Enter current password" className="input-field" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">New Password</label>
              <input type="password" name="newPassword" value={passForm.newPassword} onChange={handlePassChange} placeholder="Min 6 characters" className="input-field" />
            </div>
            <div>
              <label className="block font-body text-sm font-medium text-gray-600 mb-1">Confirm New Password</label>
              <input type="password" name="confirmPassword" value={passForm.confirmPassword} onChange={handlePassChange} placeholder="Confirm new password" className="input-field" />
            </div>
          </div>
          <button type="submit" disabled={passLoading} className="btn-outline flex items-center gap-2 disabled:opacity-60">
            {passLoading ? <div className="spinner !w-4 !h-4 !border-2 !border-primary-500/30 !border-t-primary-500"></div> : <FaCheckCircle className="text-sm" />}
            Update Password
          </button>
        </form>
      </div>
    </div>
  )
}

export default Profile