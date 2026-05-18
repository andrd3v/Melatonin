import { useEffect } from 'react'
import Lenis from 'lenis'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Statement from './components/Statement'
import Showcase from './components/Showcase'
import Environment from './components/Environment'
import Features from './components/Features'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <>
      <Nav />
      <Hero />
      <Statement />
      <Showcase />
      <Environment />
      <Features />
      <CTA />
      <Footer />
    </>
  )
}
