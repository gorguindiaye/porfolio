import React from 'react'
import Hero from '../components/Hero'
import Profile from '../components/Profile'
import Skills from '../components/Skills'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Services from '../components/Services'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div className="max-w-7xl mx-auto px-6 space-y-24">
        <Profile />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Contact />
      </div>
      <Footer />
    </main>
  )
}
