import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import ProgramCard from '../components/ProgramCard'
import { programs } from '../utils/constants'
import { HiAcademicCap, HiLightBulb, HiSpeakerphone } from 'react-icons/hi'

const highlights = [
  {
    icon: <HiAcademicCap size={32} />,
    stat: '15,000+',
    label: 'Students Educated',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: <HiLightBulb size={32} />,
    stat: '8,000+',
    label: 'Youth Skilled',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: <HiSpeakerphone size={32} />,
    stat: '500+',
    label: 'Awareness Drives',
    color: 'from-orange-500 to-orange-600',
  },
]

export default function Programs() {
  return (
    <PageTransition>
      <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 bg-gradient-to-br from-primary-900 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-64 h-64 bg-secondary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-primary-400/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl mb-6">
            Our Programs
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-white/70 max-w-3xl mx-auto">
            Comprehensive initiatives designed to create lasting, meaningful change in communities across the nation.
          </motion.p>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {programs.map((program, i) => (
              <ProgramCard key={program.title} {...program} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 dark:text-white mb-4">Program Impact Highlights</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Numbers that reflect our commitment and dedication.</p>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${h.color} flex items-center justify-center text-white`}>
                  {h.icon}
                </div>
                <div className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-1">{h.stat}</div>
                <div className="text-gray-600 dark:text-gray-400">{h.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 sm:p-12 text-center text-white"
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-4">Want to Make a Difference?</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-6">
              Your support can help us expand our programs and reach more communities. Join us as a volunteer, intern, or donor.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/volunteer" className="px-6 py-3 rounded-xl bg-white text-primary-700 font-semibold hover:bg-gray-100 transition-colors">
                Become a Volunteer
              </a>
              <a href="/internship" className="px-6 py-3 rounded-xl bg-white/10 text-white font-semibold border border-white/30 hover:bg-white/20 transition-colors">
                Apply for Internship
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
