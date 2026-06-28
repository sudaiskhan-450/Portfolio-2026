import { motion } from 'framer-motion'
import { portfolioData } from '../../data/portfolioData'

export default function Contact() {
  // Check if the link is an email (mailto:)
  const isEmailLink = (link) => link.startsWith('mailto:')
  
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-20 px-4 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-black dark:text-white mb-6">Get In Touch</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Have a project in mind? Let's work together!
        </p> 
        <div className="flex justify-center gap-4 flex-wrap">
          {Object.entries(portfolioData.socialLinks).map(([platform, link]) => (
            <motion.a
              key={platform}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={link}
              target={isEmailLink(link) ? undefined : "_blank"}
              rel={isEmailLink(link) ? undefined : "noopener noreferrer"}
              className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-semibold cursor-pointer hover:bg-gray-800 dark:hover:bg-gray-800 transition"
            >
              {platform === 'email' ? 'Email' : platform.charAt(0).toUpperCase() + platform.slice(1)}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.section>
  )
}