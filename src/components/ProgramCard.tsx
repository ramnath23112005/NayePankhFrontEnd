import { motion } from 'framer-motion'

interface Props {
  title: string
  description: string
  icon: string
  color: string
  index?: number
}

export default function ProgramCard({ title, description, icon, color, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${color}`} />
      <div className="p-6 sm:p-8">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="font-heading font-semibold text-lg sm:text-xl text-gray-900 dark:text-white mb-3">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
          {description}
        </p>
        <motion.div
          initial={{ width: 0 }}
          whileHover={{ width: '100%' }}
          className="h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 mt-4 rounded-full"
        />
      </div>
    </motion.div>
  )
}
