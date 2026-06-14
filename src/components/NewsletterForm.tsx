import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { HiMail } from 'react-icons/hi'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 sm:p-12 text-center text-white"
    >
      <HiMail size={40} className="mx-auto mb-4 opacity-80" />
      <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-3">Stay Updated</h2>
      <p className="text-white/80 mb-6 max-w-md mx-auto text-sm sm:text-base">
        Subscribe to our newsletter for the latest updates on our programs, events, and impact stories.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="flex-1 px-4 py-3 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-white text-primary-700 font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap"
        >
          {submitted ? 'Subscribed!' : 'Subscribe'}
        </button>
      </form>
      {submitted && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-sm text-white/90"
        >
          Thank you for subscribing!
        </motion.p>
      )}
    </motion.div>
  )
}
