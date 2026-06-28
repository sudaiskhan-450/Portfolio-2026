import { useState, useEffect } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { scrollY } = useScroll()
  
  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact']
  const sectionIds = ['home', 'about', 'skills', 'projects', 'contact']

  // Track active section based on scroll
  useMotionValueEvent(scrollY, "change", (latest) => {
    for (let i = 0; i < sectionIds.length; i++) {
      const section = document.getElementById(sectionIds[i])
      if (section) {
        const rect = section.getBoundingClientRect()
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(sectionIds[i])
          break
        }
      }
    }
  })

  const navItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }),
    hover: {
      scale: 1.1,
      color: "#3B82F6",
      transition: { type: "spring", stiffness: 400 }
    },
    tap: {
      scale: 0.95
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 dark:bg-black/95 backdrop-blur-sm shadow-md border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div
            className="relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="text-2xl font-bold text-gray-700 dark:text-white cursor-pointer relative z-10 px-3 py-2"
            >
              Sudais K
            </motion.h1>
            
            <motion.div
              className="absolute inset-0 bg-blue-500/20 dark:bg-blue-400/20 rounded-lg blur-xl -z-10"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.2, opacity: 0.8 }}
              transition={{ duration: 0.3 }}
            />
            
            <motion.div
              className="absolute inset-0 rounded-lg border-2 border-blue-500 dark:border-blue-400"
              initial={{ scale: 0, opacity: 1 }}
              whileTap={{ 
                scale: 2, 
                opacity: 0,
                transition: { duration: 0.4 }
              }}
            />
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {navItems.map((item, index) => {
              const sectionId = item.toLowerCase()
              const isActive = activeSection === sectionId
              
              return (
                <motion.a
                  key={item}
                  href={`#${sectionId}`}
                  custom={index}
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  whileTap="tap"
                  className={`relative text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium cursor-pointer ${
                    isActive ? 'text-blue-600 dark:text-blue-400' : ''
                  }`}
                >
                                  {item}
                  {/* Active indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="activeSection"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 dark:bg-blue-400"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  
                  {/* Hover underline */}
                  {!isActive && (
                    <motion.span
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 dark:bg-blue-400"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.a>
              )
            })}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-black dark:text-white text-2xl"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              animate={{ rotate: isOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? '✕' : '☰'}
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-4 overflow-hidden"
          >
            <motion.div 
              className="flex flex-col gap-2 bg-white/95 dark:bg-black/95 backdrop-blur-sm p-4 rounded-lg border border-gray-200 dark:border-gray-700"
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  custom={index}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: (i) => ({
                      opacity: 1,
                      x: 0,
                      transition: { delay: i * 0.1 }
                    }),
                    hover: {
                      x: 10,
                      backgroundColor: "#3B82F6",
                      color: "#FFFFFF",
                      transition: { type: "spring", stiffness: 300 }
                    }
                  }}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  className="text-gray-700 dark:text-gray-200 hover:text-white font-medium py-3 px-4 rounded-lg cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <motion.span
                      initial={{ width: 0 }}
                      whileHover={{ width: 30 }}
                      className="h-0.5 bg-blue-600 dark:bg-blue-400"
                    />
                    {item}
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}