import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://www.cameronhouse.co.uk/content/uploads/2025/08/Cameron-House-Restaurant-LOMA-DiningRoom-007.jpg"
          alt="Restaurant ambiance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/80 to-dark/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/30 rounded-full px-4 py-1.5 mb-6 animate-fade-in-up">
            <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></span>
            <span className="font-body text-sm text-accent-400 font-medium">Now Open for Dine-in & Delivery</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Experience
            <span className="block text-accent-400">Exquisite</span>
            Dining
          </h1>

          <p className="font-body text-lg text-gray-300 leading-relaxed mb-8 max-w-lg animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Discover a world of flavors crafted by our master chefs. From sizzling starters to decadent desserts, every dish tells a story.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/menu" className="btn-accent flex items-center gap-2 text-base">
              Explore Menu
              <FaArrowRight className="text-sm" />
            </Link>
            <Link to="/book-table" className="btn-outline !border-white/30 !text-white hover:!bg-white/10 flex items-center gap-2 text-base">
              Book a Table
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            {[
              { number: '50+', label: 'Dishes' },
              { number: '10K+', label: 'Happy Customers' },
              { number: '4.9', label: 'Rating' }
            ].map((stat, i) => (
              <div key={i}>
                <p className="font-display text-2xl font-bold text-white">{stat.number}</p>
                <p className="font-body text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection