import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from './hooks/useInView'

const Testimonials = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 })
  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      quote: "The craftsmanship is absolutely exquisite. My pearl earrings have become my everyday treasure, and I receive compliments constantly. Ivory has truly captured what timeless elegance means.",
      author: "Sarah M.",
      location: "New York, NY",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    },
    {
      quote: "I bought the golden leaf necklace for my daughter's graduation, and she hasn't taken it off since. The attention to detail is remarkable, and the customer service was exceptional.",
      author: "Jennifer L.",
      location: "Los Angeles, CA",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    },
    {
      quote: "Finally, jewelry that feels both luxurious and meaningful. Each piece tells a story, and I love that they're ethically sourced. This is my go-to for gifts now.",
      author: "Amanda R.",
      location: "Austin, TX",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    },
  ]

  return (
    <section className="py-24 md:py-32 bg-ivory-100 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-px h-32 bg-gradient-to-b from-transparent via-rosegold-300 to-transparent" />
      <div className="absolute top-1/2 right-0 w-px h-32 bg-gradient-to-b from-transparent via-rosegold-300 to-transparent" />
      
      {/* Large quote mark */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 font-display text-[200px] md:text-[300px] text-rosegold-100/50 leading-none pointer-events-none select-none">
        "
      </div>
      
      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="section-subheading">Kind Words</p>
          <h2 className="section-heading">
            What Our <span className="text-rosegold-600 italic">Customers</span> Say
          </h2>
        </motion.div>

        {/* Testimonial Content */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Quote */}
              <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl font-light text-tan-700 leading-relaxed mb-8 italic">
                "{testimonials[activeIndex].quote}"
              </blockquote>
              
              {/* Author */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full overflow-hidden mb-4 ring-2 ring-rosegold-200 ring-offset-2 ring-offset-ivory-100">
                  <img
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-display text-xl text-tan-800">
                  {testimonials[activeIndex].author}
                </p>
                <p className="font-body text-sm text-tan-500 tracking-wide">
                  {testimonials[activeIndex].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex 
                  ? 'bg-rosegold-500 w-8' 
                  : 'bg-tan-300 hover:bg-tan-400'
              }`}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
