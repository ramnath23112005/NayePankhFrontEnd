import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import SuccessStoryCard from '../components/SuccessStoryCard'
import { successStories } from '../utils/constants'

const categories = ['All', 'Beneficiary', 'Volunteer', 'Intern']

const galleryImages = [
  'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=300&q=80',
  'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=300&q=80',
  'https://images.unsplash.com/photo-1593113598332-cd59a0c3a9a1?w=300&q=80',
  'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=300&q=80',
  'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=300&q=80',
  'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=300&q=80',
]

export default function SuccessStories() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? successStories
    : successStories.filter((s) => s.type === activeCategory)

  return (
    <PageTransition>
      <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 bg-gradient-to-br from-primary-900 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-64 h-64 bg-secondary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-primary-400/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl mb-6">
            Success Stories
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-white/70 max-w-3xl mx-auto">
            Real stories of transformation and hope from the people we serve and work with.
          </motion.p>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center gap-2 mb-10 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {filtered.map((story, i) => (
                <SuccessStoryCard key={story.name} {...story} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 dark:text-white mb-4">Our Moments Gallery</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Capturing the essence of our journey through photographs.</p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="relative group overflow-hidden rounded-xl aspect-square"
              >
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
