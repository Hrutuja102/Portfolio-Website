import { useLayoutEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import { initScrollEngine } from './utils/scrollEngine'
import './App.css'

export default function App() {
  const main = useRef(null)
  useLayoutEffect(() => {
    return initScrollEngine(main.current)
  }, [])
  return <>
    <div className="scroll-progress-bar" aria-hidden="true"/>
    <Navbar/>
    <main ref={main}>
      <Hero/><About/><Skills/><Experience/><Projects/><Certifications/><Achievements/><Contact/>
    </main>
    <Footer/><BackToTop/>
  </>
}
