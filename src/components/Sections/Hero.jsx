import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { portfolioData } from '../../data/portfolioData'
import profileImage from '../../assets/Portfolio.jpg'

export default function Hero() {
  const [displayText, setDisplayText] = useState("")
  const [textIndex, setTextIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  
  const rotatingTexts = [
  "React Developer (Jr)",
  "Frontend Developer",
  "UI/UX Enthusiast",
  "Web Application Builder",
  "Responsive Design Lover",
  "Continuous Learner"
  ]

  useEffect(() => {
    const currentText = rotatingTexts[textIndex]
    
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1))
        } else {
          setIsDeleting(true)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentText.slice(0, displayText.length - 1))
        } else {
          setIsDeleting(false)
          setTextIndex((prev) => (prev + 1) % rotatingTexts.length)
        }
      }
    }, isDeleting ? 100 : 150)
    
    return () => clearTimeout(timer)
  }, [displayText, isDeleting, textIndex])

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects')
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const openLinkedIn = () => {
    window.open(portfolioData.socialLinks.linkedin, '_blank')
  }

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center px-4 bg-white dark:bg-black">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-4 border-2 border-black dark:border-white shadow-xl hover:scale-105 transition-transform cursor-pointer"
        onClick={scrollToAbout}
      >
        <img 
          src={profileImage} 
          alt={portfolioData.name}
          className="w-full h-full object-cover"
        />
      </motion.div>
      
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-6xl font-bold text-black dark:text-white text-center mb-3"
      >
        {portfolioData.name}
      </motion.h1>
      
      {/* Typewriter Text with Blinking Cursor */}
      <div className="h-12 mb-4 flex items-center justify-center">
        <div className="text-lg md:text-xl text-gray-700 dark:text-gray-300 text-center font-mono">
          {displayText}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            className="inline-block w-0.5 h-5 bg-gray-700 dark:bg-gray-300 ml-1"
          />
        </div>
      </div>
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex gap-4"
      >
        <button 
          onClick={scrollToProjects}
          className="px-6 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-full font-semibold hover:scale-105 transition-transform cursor-pointer shadow-lg"
        >
          View Work
        </button>
        
        <button 
          onClick={openLinkedIn}
          className="px-6 py-2.5 border-2 border-black dark:border-white text-black dark:text-white rounded-full font-semibold hover:scale-105 transition-transform cursor-pointer bg-white dark:bg-black"
        >
          Contact Me
        </button>
      </motion.div>
    </section>
  )
}