import { motion } from 'framer-motion'
import { HiStar } from 'react-icons/hi'

interface Props {
  name: string
  role: string
  content: string
  avatar: string
  rating: number
  index?: number
}

export default function TestimonialCard({ name, role, content, avatar, rating, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
    >
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <HiStar key={i} className="text-yellow-400" size={18} />
        ))}
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 italic">
        &ldquo;{content}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-sm font-bold">
          {avatar}
        </div>
        <div>
          <div className="font-semibold text-sm text-gray-900 dark:text-white">{name}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{role}</div>
        </div>
      </div>
    </motion.div>
  )
}
