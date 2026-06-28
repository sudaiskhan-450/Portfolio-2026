import { motion } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext'

export default function DarkModeToggle() {
  const { darkMode, setDarkMode } = useTheme()

  return (
    <motion.button
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      onClick={() => setDarkMode(!darkMode)}
    //   className="fixed top-4 right-1 z-50 px-2 py-1 rounded-full bg-gray-200 dark:bg-gray-800 text-black dark:text-white font-medium shadow-lg hover:scale-105 transition-transform cursor-pointer"
    >
      {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
    </motion.button>
  )
}