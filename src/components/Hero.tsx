import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-ivory-100 via-cream-100 to-ivory-200" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-rosegold-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-cream-300/30 rounded-full blur-3xl" />
      
      {/* Floating decorative ring */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-32 h-32 border border-rosegold-300/40 rounded-full hidden lg:block"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 15,
          repeat: Infinity,
          ease: 'linear'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32 md:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="section-subheading"
            >
              Handcrafted Fine Jewelry
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-tan-800 leading-[1.1] tracking-wide mb-6"
            >
              Timeless
              <br />
              <span className="text-rosegold-600 italic">Elegance</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-body text-lg md:text-xl text-tan-600 leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10"
            >
              Discover jewelry that tells your story. Each piece is thoughtfully 
              designed and crafted with love, creating heirlooms meant to be 
              treasured for generations.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a href="#collections" className="btn-primary">
                Explore Collections
              </a>
              <a href="#about" className="btn-outline">
                Our Story
              </a>
            </motion.div>
          </div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative order-1 lg:order-2"
          >
            {/* Main image container */}
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none">
              {/* Decorative frame */}
              <div className="absolute -inset-4 border border-rosegold-300/30 rounded-sm" />
              <div className="absolute -inset-8 border border-tan-300/20 rounded-sm hidden md:block" />
              
              {/* Image */}
              <div className="relative h-full overflow-hidden rounded-sm bg-cream-200">
                <img
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80"
                  alt="Elegant gold jewelry pieces"
                  className="w-full h-full object-cover"
                />
                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-tan-900/20 via-transparent to-transparent" />
              </div>
              
              {/* Floating accent */}
              <motion.div
                className="absolute -bottom-6 -left-6 bg-ivory-50 px-6 py-4 shadow-xl rounded-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <p className="font-display text-2xl text-rosegold-600 italic">Since 2024</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-px h-16 bg-gradient-to-b from-tan-400 to-transparent" />
      </motion.div>
    </section>
  )
}

export default Hero
