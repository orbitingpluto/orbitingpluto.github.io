import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Writing from './components/Writing'
import Skills from './components/Skills'
import Footer from './components/Footer'
import Accessibility from './pages/Accessibility'
import Speech from './pages/Speech'
import Linguistics from './pages/Linguistics'
import FunProjects from './pages/FunProjects'

function App() {
  const path = window.location.pathname

  if (path === '/projects/accessibility') {
    return <Accessibility />
  }
  if (path == '/projects/speech') {
    return <Speech />
  }
  if (path == '/projects/linguistics') {
    return <Linguistics />
  }
  if (path == '/projects/fun') {
    return <FunProjects />
  }


  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#171717] overflow-x-hidden">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Writing />
      </main>

      <Footer />
    </div>
  )
}

export default App