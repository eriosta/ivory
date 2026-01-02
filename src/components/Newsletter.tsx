import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'

const Newsletter = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 })
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-tan-800 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rosegold-400/30 to-transparent" />
      <div className="absolute -top-40 right-0 w-96 h-96 bg-rosegold-900/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-20 w-80 h-80 bg-tan-700/50 rounded-full blur-3xl" />
      
      {/* Subtle pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-rosegold-400 mb-4">
            Join Our World
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-ivory-100 tracking-wide mb-6">
            Be the First to <span className="text-rosegold-400 italic">Know</span>
          </h2>
          <p className="font-body text-lg text-tan-300 leading-relaxed max-w-2xl mx-auto mb-10">
            Subscribe to receive exclusive previews of new collections, styling tips, 
            and special offers crafted just for you.
          </p>

          {/* Newsletter Form */}
          {!isSubmitted ? (
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-md mx-auto"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-6 py-4 bg-tan-700/50 border border-tan-600 rounded-sm text-ivory-100 placeholder:text-tan-400 font-body tracking-wide focus:outline-none focus:border-rosegold-400 focus:ring-1 focus:ring-rosegold-400 transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-rosegold-500 text-ivory-50 font-body text-sm tracking-widest uppercase rounded-sm border border-rosegold-500 hover:bg-transparent hover:text-rosegold-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rosegold-400 focus:ring-offset-2 focus:ring-offset-tan-800"
                >
                  Subscribe
                </button>
              </div>
              <p className="mt-4 font-body text-xs text-tan-500 tracking-wide">
                By subscribing, you agree to receive marketing emails. Unsubscribe anytime.
              </p>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto py-8"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rosegold-500/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-rosegold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-display text-2xl text-ivory-100 mb-2">Welcome to Ivory</h3>
              <p className="font-body text-tan-400">
                Thank you for subscribing. We'll be in touch soon with beautiful things.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default Newsletter
