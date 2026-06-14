import { motion } from 'framer-motion'

interface Props {
  type: string
  name: string
  title: string
  content: string
  image: string
  index?: number
}

export default function SuccessStoryCard({ type, name, title, content, image, index = 0 }: Props) {
  const typeColors: Record<string, string> = {
    Beneficiary: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    Volunteer: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
    Intern: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-heading font-bold text-lg mb-1">{name}</h3>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${typeColors[type] || typeColors.Beneficiary}`}>
            {type}
          </span>
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <h4 className="font-heading font-semibold text-primary-600 dark:text-primary-400 mb-2">{title}</h4>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{content}</p>
      </div>
    </motion.div>
  )
}
