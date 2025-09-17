import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import StatsSection from './components/StatsSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import SkillsShowcase from './components/SkillsShowcase'
import ProjectsSection from './components/ProjectsSection'
import TimelineSection from './components/TimelineSection'
import CertificatesSection from './components/CertificatesSection'
import MarketingSection from './components/MarketingSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import LoadingAnimation from './components/LoadingAnimation'
import BackToTop from './components/BackToTop'
import Breadcrumbs from './components/Breadcrumbs'
import KeyboardShortcuts from './components/KeyboardShortcuts'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-theme')
    } else {
      document.body.classList.remove('dark-theme')
    }
  }, [darkMode])

  if (isLoading) {
    return <LoadingAnimation onComplete={() => setIsLoading(false)} />
  }

  return (
    <div className={`App ${darkMode ? 'dark' : 'light'}`}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Breadcrumbs />
      <main>
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <SkillsSection />
        <SkillsShowcase />
        <ProjectsSection />
        <TimelineSection />
        <CertificatesSection />
        <MarketingSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
      <KeyboardShortcuts />
    </div>
  )
}

export default App
