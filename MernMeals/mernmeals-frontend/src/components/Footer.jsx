import { Link } from 'react-router-dom'
import { FaUtensils, FaFacebookF, FaInstagram, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt, FaHeart } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaUtensils className="text-primary-500 text-xl" />
              <span className="font-display text-xl font-bold text-white">
                Mern<span className="text-primary-500">Meals</span>
              </span>
            </div>
            <p className="font-body text-sm text-gray-400 leading-relaxed">
              Experience the finest dining with our curated menu of exquisite dishes, crafted with passion and the freshest ingredients.
            </p>
            <div className="flex gap-3 mt-5">
              {[FaFacebookF, FaInstagram, FaTwitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all duration-200">
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Our Menu' },
                { to: '/book-table', label: 'Book a Table' },
                { to: '/cart', label: 'Your Cart' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="font-body text-sm text-gray-400 hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-500 mt-1 text-sm" />
                <span className="font-body text-sm text-gray-400">123 Food Street, Dhaka 1205, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-primary-500 text-sm" />
                <span className="font-body text-sm text-gray-400">+880 1700-000000</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-primary-500 text-sm" />
                <span className="font-body text-sm text-gray-400">info@mernmeals.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-white font-semibold mb-4">Opening Hours</h4>
            <ul className="space-y-2.5">
              {[
                { day: 'Monday - Friday', time: '10:00 AM - 11:00 PM' },
                { day: 'Saturday', time: '9:00 AM - 12:00 AM' },
                { day: 'Sunday', time: '11:00 AM - 10:00 PM' },
              ].map(item => (
                <li key={item.day}>
                  <p className="font-body text-sm text-white">{item.day}</p>
                  <p className="font-body text-xs text-gray-500">{item.time}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-sm text-gray-500">
            &copy; {new Date().getFullYear()} MernMeals. All rights reserved.
          </p>
          <p className="font-body text-sm text-gray-500 flex items-center gap-1">
            Made with <FaHeart className="text-primary-500 text-xs animate-pulse" /> by Tashfiya, Towhida & Monisha
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer