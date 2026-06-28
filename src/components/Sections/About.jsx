import { motion } from 'framer-motion'
import { portfolioData } from '../../data/portfolioData'
import profileImage from '../../assets/Portfolio.jpg'

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-20 px-4 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left Side - Text */}
          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">About Me</h2>
            <p className="text-gray-700 dark:text-gray-200 text-lg leading-relaxed">
              {portfolioData.bio}
            </p>
          </motion.div>

          {/* Right Side - Rectangular Photo */}
          <motion.div
            className="flex-1 flex justify-center"
            initial={{ x: 50, opacity: 0, rotateY: 90 }}
            whileInView={{ x: 0, opacity: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
          >
            <motion.img
              src={profileImage}
              alt="Profile"
              whileHover={{ scale: 1.05, boxShadow: "0 25px 40px rgba(0,0,0,0.2)" }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md h-auto object-cover rounded-2xl shadow-2xl border-4 border-white dark:border-gray-700"
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}