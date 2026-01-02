import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'

const Collections = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  const collections = [
    {
      name: 'Eternal',
      description: 'Classic pieces that transcend time',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Bloom',
      description: 'Nature-inspired delicate designs',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Luxe',
      description: 'Statement pieces for special moments',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80',
    },
  ]

  return (
    <section id="collections" className="py-24 md:py-32 bg-ivory-50 relative">
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rosegold-300/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="section-subheading">Discover</p>
          <h2 className="section-heading">
            Our <span className="text-rosegold-600 italic">Collections</span>
          </h2>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-6">
                {/* Image */}
                <img
                  src={collection.image}
                  alt={`${collection.name} collection`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-tan-900/60 via-tan-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <h3 className="font-display text-3xl md:text-4xl text-ivory-50 mb-2 transform group-hover:-translate-y-2 transition-transform duration-500">
                    {collection.name}
                  </h3>
                  <p className="font-body text-ivory-200 text-sm tracking-wide opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {collection.description}
                  </p>
                </div>
                
                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-ivory-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-ivory-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              {/* Explore link */}
              <div className="flex items-center justify-center">
                <span className="font-body text-sm tracking-[0.2em] uppercase text-tan-500 group-hover:text-rosegold-600 transition-colors duration-300">
                  Explore Collection
                </span>
                <svg 
                  className="w-4 h-4 ml-2 text-tan-400 group-hover:text-rosegold-500 transform group-hover:translate-x-1 transition-all duration-300" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Collections
