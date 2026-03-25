import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'

export const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const socialLinks = [
    {
      icon: FaGithub,
      href: 'https://github.com/eslavathkalyan',
      label: 'GitHub'
    },
    {
      icon: FaLinkedin,
      href: 'https://linkedin.com/in/eslavath-kalyan',
      label: 'LinkedIn'
    },
    {
      icon: FaEnvelope,
      href: 'mailto:eslavathkalyannn@gmail.com',
      label: 'Email'
    },
    {
      icon: FaPhone,
      href: 'tel:+919701150526',
      label: 'Phone'
    }
  ]

  const currentYear = new Date().getFullYear()

  return (
    <>
      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white flex items-center justify-center shadow-lg hover:shadow-primary-500/25 transition-all duration-300 ${
          showScrollTop ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Scroll to top"
      >
        <FaArrowUp className="w-5 h-5" />
      </motion.button>

      {/* Footer */}
      <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-4">
                <span className="text-gradient">Eslavath Kalyan</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                Passionate full-stack developer and AI enthusiast building innovative solutions 
                for a better tomorrow.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label={social.label}
                    whileHover={{ y: -3 }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <social.icon className="w-4 h-4 text-primary-400" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  { href: '#about', label: 'About' },
                  { href: '#skills', label: 'Skills' },
                  { href: '#projects', label: 'Projects' },
                  { href: '#experience', label: 'Experience' },
                  { href: '#achievements', label: 'Achievements' },
                  { href: '#contact', label: 'Contact' }
                ].map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <motion.a
                      href={link.href}
                      className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      {link.label}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <motion.a
                  href="mailto:eslavathkalyannn@gmail.com"
                  className="flex items-center gap-3 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <FaEnvelope className="w-4 h-4" />
                  eslavathkalyannn@gmail.com
                </motion.a>
                <motion.a
                  href="tel:+919701150526"
                  className="flex items-center gap-3 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <FaPhone className="w-4 h-4" />
                  +91 9701150526
                </motion.a>
                <motion.div
                  className="flex items-center gap-3 text-gray-600 dark:text-gray-300"
                  whileHover={{ x: 5 }}
                >
                  <span className="w-4 h-4 flex items-center justify-center text-primary-400">📍</span>
                  Hyderabad, India
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Section */}
          <motion.div
            className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-gray-600 dark:text-gray-300">
              © {currentYear} Eslavath Kalyan. All rights reserved.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Built with ❤️ using React, Tailwind CSS, and Framer Motion
            </p>
          </motion.div>
        </div>
      </footer>
    </>
  )
}
