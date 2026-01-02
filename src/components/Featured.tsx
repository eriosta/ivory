import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'

const Featured = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  const products = [
    {
      name: 'Pearl Drop Earrings',
      price: '$245',
      image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=400&q=80',
      tag: 'Bestseller',
    },
    {
      name: 'Golden Leaf Necklace',
      price: '$385',
      image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=400&q=80',
      tag: 'New',
    },
    {
      name: 'Rose Signet Ring',
      price: '$195',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=400&q=80',
      tag: null,
    },
    {
      name: 'Twisted Gold Bangle',
      price: '$425',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=400&q=80',
      tag: 'Limited',
    },
  ]

  return (
    <section id="featured" className="py-24 md:py-32 bg-cream-50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute -top-20 -left-20 w-60 h-60 bg-rosegold-100/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-cream-200/50 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16"
        >
          <div>
            <p className="section-subheading">Curated Selection</p>
            <h2 className="section-heading">
              Featured <span className="text-rosegold-600 italic">Pieces</span>
            </h2>
          </div>
          <a 
            href="#" 
            className="mt-6 md:mt-0 inline-flex items-center font-body text-sm tracking-[0.15em] uppercase text-tan-600 hover:text-rosegold-600 transition-colors group"
          >
            View All
            <svg 
              className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              {/* Product Image */}
              <div className="relative aspect-square mb-4 overflow-hidden rounded-sm bg-ivory-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Tag */}
                {product.tag && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-rosegold-600 text-ivory-50 text-xs tracking-wider uppercase rounded-sm">
                    {product.tag}
                  </span>
                )}
                
                {/* Quick view overlay */}
                <div className="absolute inset-0 bg-tan-900/0 group-hover:bg-tan-900/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="font-body text-sm tracking-wider uppercase text-ivory-50 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    Quick View
                  </span>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="text-center">
                <h3 className="font-display text-lg md:text-xl text-tan-800 mb-1 group-hover:text-rosegold-600 transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="font-body text-sm text-tan-500 tracking-wide">
                  {product.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12 md:mt-16"
        >
          <a href="#contact" className="btn-primary">
            Shop All Jewelry
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Featured
