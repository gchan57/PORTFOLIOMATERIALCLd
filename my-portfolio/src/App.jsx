import React, { useState, useEffect } from 'react'
import { ThemeProvider } from 'next-themes'
import Header from './components/Header'
import { Footer } from './components/Footer'
import Loader from './components/Loader'
import { HeroSection } from './components/HeroSection'
import { ProfileSection } from './components/ProfileSection'
import { AboutSection } from './components/AboutSection'
import { AchievementsSection } from './components/AchievementsSection'
import { ProjectsSection } from './components/ProjectsSection'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1550)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) return <Loader />

  return (
    <ThemeProvider attribute="class" defaultTheme="light" storageKey="color-mode">
      <div className="min-h-screen flex flex-col bg-background text-on-background antialiased transition-colors duration-300">

        {/* Fixed frosted-glass navbar */}
        <Header />

        {/* Page sections */}
        <main className="grow flex flex-col">
          <HeroSection />
          <ProfileSection />
          <AboutSection />
          <AchievementsSection />
          <ProjectsSection />
        </main>

        {/* Frosted-glass footer */}
        <Footer />

      </div>
    </ThemeProvider>
  )
}