import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'

const About = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  const values = [
    {
      title: 'Artisan Craft',
      description: 'Every piece is handcrafted with meticulous attention to detail by skilled artisans.',
    },
    {
      title: 'Ethically Sourced',
      description: 'We partner with responsible suppliers to ensure our materials are sustainably sourced.',
    },
    {
      title: 'Timeless Design',
      description: 'Our designs blend classic elegance with modern sensibility, created to last generations.',
    },
  ]

  return (
    <section id="about" className="py-24 md:py-32 bg-cream-100 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-tan-300 to-transparent" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-rosegold-100/30 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] overflow-hidden rounded-sm">
                  <img
                    src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=400&q=80"
                    alt="Jewelry crafting process"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-sm">
                  <img
                    src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=400&q=80"
                    alt="Gold jewelry detail"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="pt-8 space-y-4">
                <div className="aspect-square overflow-hidden rounded-sm">
                  <img
                    src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=400&q=80"
                    alt="Elegant ring"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-[3/4] overflow-hidden rounded-sm">
                  <img
                    src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80"
                    alt="Pearl necklace"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-rosegold-300/50 rounded-full hidden md:block" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="section-subheading">Our Story</p>
            <h2 className="section-heading mb-6">
              Crafted with
              <br />
              <span className="text-rosegold-600 italic">Heart & Soul</span>
            </h2>
            
            <div className="space-y-6 text-tan-600 leading-relaxed">
              <p>
                Ivory was born from a shared passion for beautiful, meaningful jewelry. 
                Founded by two friends who believe that every piece of jewelry should 
                tell a story, we create designs that celebrate life's precious moments.
              </p>
              <p>
                Our journey began with a simple idea: to craft jewelry that combines 
                timeless elegance with modern sensibility. Each piece is thoughtfully 
                designed and meticulously crafted, meant to become a treasured part 
                of your personal collection.
              </p>
            </div>

            {/* Values */}
            <div className="mt-12 space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-rosegold-100 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-rosegold-500" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-tan-800 mb-1">{value.title}</h3>
                    <p className="text-tan-600 text-sm">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
