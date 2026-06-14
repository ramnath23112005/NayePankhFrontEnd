import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-white dark:bg-gray-900 flex items-center justify-center"
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          className="w-16 h-16 mx-auto mb-6 border-4 border-gray-200 dark:border-gray-700 border-t-primary-500 rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-lg flex items-center justify-center text-white font-bold text-xs">
            NP
          </div>
          <span className="font-heading font-bold text-xl text-gray-900 dark:text-white">
            Naye<span className="text-primary-600 dark:text-primary-400">Pankh</span>
          </span>
        </motion.div>
      </div>
    </motion.div>
  )
}
