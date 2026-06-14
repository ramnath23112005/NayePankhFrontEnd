import { Link } from 'react-router-dom'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaHeart } from 'react-icons/fa'
import { navLinks, contactInfo } from '../utils/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center text-white font-bold">
                NP
              </div>
              <span className="font-heading font-bold text-xl text-white">
                Naye<span className="text-primary-400">Pankh</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Empowering communities through education, youth development, and social initiatives. Together, we can make a difference.
            </p>
            <div className="flex gap-3">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors"
                  aria-label="Social media"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Programs</h3>
            <ul className="space-y-2.5">
              {['Education', 'Youth Development', 'Skill Development', 'Awareness Campaigns', 'Community Support'].map((p) => (
                <li key={p}>
                  <Link to="/programs" className="text-sm hover:text-primary-400 transition-colors">
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <span className="text-primary-400 mt-0.5 shrink-0">📍</span>
                <span>{contactInfo.address}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary-400 mt-0.5 shrink-0">📞</span>
                <span>{contactInfo.phone}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary-400 mt-0.5 shrink-0">✉️</span>
                <span>{contactInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {currentYear} NayePankh Foundation. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <FaHeart className="text-red-500" /> for a better tomorrow
          </p>
        </div>
      </div>
    </footer>
  )
}
