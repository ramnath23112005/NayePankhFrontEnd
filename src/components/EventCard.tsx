import { motion } from 'framer-motion'
import { HiCalendar, HiClock, HiLocationMarker } from 'react-icons/hi'

interface Event {
  id: number
  title: string
  date: string
  time?: string
  location: string
  description: string
  image: string
  category: string
}

interface Props {
  event: Event
  index?: number
  onViewDetails?: (event: Event) => void
}

export default function EventCard({ event, index = 0, onViewDetails }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-gray-900/90 text-primary-600 dark:text-primary-400 backdrop-blur-sm">
          {event.category}
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-heading font-semibold text-lg text-gray-900 dark:text-white mb-3 line-clamp-2">
          {event.title}
        </h3>
        <div className="space-y-2 mb-4 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <HiCalendar className="text-primary-500 shrink-0" size={16} />
            <span>{event.date}</span>
          </div>
          {event.time && (
            <div className="flex items-center gap-2">
              <HiClock className="text-primary-500 shrink-0" size={16} />
              <span>{event.time}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <HiLocationMarker className="text-primary-500 shrink-0" size={16} />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>
        <div className="flex gap-2">
          {onViewDetails && (
            <button
              onClick={() => onViewDetails(event)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium transition-colors"
            >
              View Details
            </button>
          )}
          <button className="flex-1 px-4 py-2.5 rounded-xl border-2 border-primary-600 text-primary-600 dark:text-primary-400 hover:bg-primary-600 hover:text-white text-sm font-medium transition-colors">
            Register
          </button>
        </div>
      </div>
    </motion.div>
  )
}
