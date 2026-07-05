import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Timeline from './components/Timeline'
import Relationships from './components/Relationships'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ClickSpark from './components/ClickSpark'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <ClickSpark 
      sparkColor="#e8a04a"
      sparkSize={12}
      sparkRadius={25}
      sparkCount={10}
      duration={500}
    >
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Timeline />
        <Relationships />
        <Contact />
      </main>
      <Footer />
    </ClickSpark>
  )
}

export default App
