import { motion } from 'framer-motion'
import { useAnimatedCounter } from '../hooks/useAnimatedCounter'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface Props {
  label: string
  value: number
  suffix: string
  icon: string
  index?: number
}

export default function StatCard({ label, value, suffix, icon, index = 0 }: Props) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const count = useAnimatedCounter(value, 2000, isInView)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative p-6 sm:p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
    >
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <div className="text-3xl sm:text-4xl font-heading font-bold text-primary-600 dark:text-primary-400 mb-1">
        {count}{suffix}
      </div>
      <div className="text-gray-600 dark:text-gray-400 text-sm sm:text-base font-medium">{label}</div>
    </motion.div>
  )
}
