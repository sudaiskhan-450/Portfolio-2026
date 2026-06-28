import { ThemeProvider } from './context/ThemeContext'
import DarkModeToggle from './components/UI/DarkModeToggle'
import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'
import Hero from './components/Sections/Hero'
import About from './components/Sections/About'
import Skills from './components/Sections/Skills'
import Projects from './components/Sections/Projects'
import Contact from './components/Sections/Contact'

function App() {
  return (
    <ThemeProvider>
      <div className="bg-white dark:bg-black transition-colors duration-300">
        <DarkModeToggle />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App