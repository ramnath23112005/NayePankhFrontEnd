import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import ContactForm from '../components/ContactForm'
import { contactInfo, socialLinks } from '../utils/constants'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa'

const iconMap: Record<string, React.ReactNode> = {
  FaFacebook: <FaFacebook size={20} />,
  FaTwitter: <FaTwitter size={20} />,
  FaInstagram: <FaInstagram size={20} />,
  FaLinkedin: <FaLinkedin size={20} />,
  FaYoutube: <FaYoutube size={20} />,
}

export default function Contact() {
  return (
    <PageTransition>
      <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 bg-gradient-to-br from-primary-900 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-64 h-64 bg-secondary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-primary-400/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl mb-6">
            Contact Us
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-white/70 max-w-3xl mx-auto">
            We would love to hear from you. Reach out to us for any inquiries, partnerships, or support.
          </motion.p>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-gray-900 dark:text-white mb-6">Get in Touch</h2>
              <ContactForm />
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-gray-900 dark:text-white mb-6">Contact Information</h2>
              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <span className="text-2xl">📍</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Address</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{contactInfo.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <span className="text-2xl">📞</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Phone</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{contactInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <span className="text-2xl">✉️</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Email</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{contactInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <span className="text-2xl">🕐</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Working Hours</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{contactInfo.workingHours}</p>
                  </div>
                </div>
              </div>

              <h3 className="font-heading font-semibold text-lg text-gray-900 dark:text-white mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    className="w-11 h-11 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-primary-600 dark:hover:bg-primary-600 text-gray-600 dark:text-gray-400 hover:text-white flex items-center justify-center transition-all"
                    aria-label={link.name}
                  >
                    {iconMap[link.icon]}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-lg h-64 sm:h-80 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center"
          >
            <div className="text-center">
              <span className="text-4xl mb-2 block">🗺️</span>
              <p className="text-gray-600 dark:text-gray-300 font-medium">Map Placeholder</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">123, Social Impact Tower, New Delhi</p>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
