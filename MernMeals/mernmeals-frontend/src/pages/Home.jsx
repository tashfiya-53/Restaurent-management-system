import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaTruck, FaClock, FaHeadset, FaCreditCard, FaArrowRight } from 'react-icons/fa'
import HeroSection from '../components/HeroSection'
import MenuCard from '../components/MenuCard'
import API from '../api/axios'

const Home = () => {
  const [featuredItems, setFeaturedItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.get('/menu?featured=true')
      .then(res => setFeaturedItems(res.data.data.slice(0, 6)))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const features = [
    { icon: FaTruck, title: 'Fast Delivery', desc: 'Hot food at your doorstep within 45 minutes' },
    { icon: FaClock, title: 'Fresh & Quality', desc: 'Every dish prepared with fresh, premium ingredients' },
    { icon: FaHeadset, title: '24/7 Support', desc: 'Our team is always ready to assist you' },
    { icon: FaCreditCard, title: 'Easy Payment', desc: 'Multiple secure payment options available' }
  ]

  return (
    <div>
      <HeroSection />

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => (
              <div key={i} className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors duration-200 group">
                <div className="w-14 h-14 bg-primary-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-500/20 transition-colors">
                  <feat.icon className="text-primary-500 text-xl" />
                </div>
                <h3 className="font-display text-lg font-semibold text-dark mb-1">{feat.title}</h3>
                <p className="font-body text-sm text-gray-400">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="section-title">Our Signature Dishes</h2>
            <p className="font-body text-gray-500 text-center max-w-2xl mx-auto">Handpicked favorites that our customers love the most</p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.map(item => (
                <MenuCard key={item._id} item={item} />
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link to="/menu" className="btn-primary inline-flex items-center gap-2">
              View Full Menu <FaArrowRight className="text-sm" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA - Book Table */}
      <section className="py-16 bg-dark relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Reserve Your Perfect Table
          </h2>
          <p className="font-body text-gray-400 text-lg mb-8 leading-relaxed">
            Whether it's a romantic dinner for two or a celebration with friends, book your table now and let us make your evening unforgettable.
          </p>
          <Link to="/book-table" className="bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold py-3 px-8 rounded-xl inline-flex items-center gap-2 transition-all duration-300 text-base">
            Book a Table Now <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home