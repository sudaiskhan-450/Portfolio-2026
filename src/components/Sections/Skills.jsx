import { motion } from 'framer-motion'
import { portfolioData } from '../../data/portfolioData'

// Skill website URLs mapping
const skillWebsites = {
  "HTML": "https://developer.mozilla.org/en-US/docs/Web/HTML",
  "CSS": "https://developer.mozilla.org/en-US/docs/Web/CSS",
  "JavaScript": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  "React": "https://react.dev/",
  "Bootstrap": "https://getbootstrap.com/",
  "Node.js": "https://nodejs.org/",
  "Tailwind CSS": "https://tailwindcss.com/",
  "Framer Motion": "https://www.framer.com/motion/",
  "GitHub": "https://github.com/",
  "Git": "https://git-scm.com/"
}

export default function Skills() {
  const openSkillWebsite = (skill) => {
    const url = skillWebsites[skill]
    if (url) {
      window.open(url, '_blank')
    }
  }

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-12 sm:py-20 px-4 bg-gray-50 dark:bg-black"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white text-center mb-8 sm:mb-12"
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          My Skills
        </motion.h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {portfolioData.skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ 
                delay: index * 0.1,
                type: "spring",
                stiffness: 150,
                damping: 12
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 10,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)",
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openSkillWebsite(skill)}
              className="p-2 sm:p-3 md:p-4 text-center bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 cursor-pointer group transition-all"
            >
              <motion.span 
                className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-200 font-semibold inline-block"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                {skill}
              </motion.span>
              
              {/* Optional: Add a small icon indicator */}
              <motion.div
                className="mt-1 sm:mt-2 opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ y: 5 }}
                whileHover={{ y: 0 }}
              >
                <span className="text-[10px] sm:text-xs text-blue-600 dark:text-blue-400">Click to learn →</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}   