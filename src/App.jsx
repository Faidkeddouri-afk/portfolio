import AuroraBackground from './components/AuroraBackground'
import ScrollProgress from './components/ScrollProgress'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import FeaturedProject from './sections/FeaturedProject'
import OtherProjects from './sections/OtherProjects'
import Skills from './sections/Skills'
import Timeline from './sections/Timeline'
import Contact from './sections/Contact'

export default function App() {
  return (
    <div className="grain relative min-h-screen">
      <AuroraBackground />
      <ScrollProgress />
      <Nav />

      <main className="relative z-10">
        <Hero />
        <About />
        <FeaturedProject />
        <OtherProjects />
        <Skills />
        <Timeline />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
