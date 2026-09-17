import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Navbar from './components/ichirame/Navbar'
import Hero from './components/ichirame/Hero'
import MarqueeStrip from './components/ichirame/MarqueeStrip'
import About from './components/ichirame/About'
import Menu from './components/ichirame/Menu'
import Features from './components/ichirame/Features'
import Gallery from './components/ichirame/Gallery'
import Testimonials from './components/ichirame/Testimonials'
import Location from './components/ichirame/Location'
import CTA from './components/ichirame/CTA'
import Footer from './components/ichirame/Footer'

export default function App() {
  return (
    <div className="bg-ink">
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <About />
      <Menu />
      <Features />
      <Gallery />
      <Testimonials />
      <Location />
      <CTA />
      <Footer />
      <Analytics />
      <SpeedInsights />
    </div>
  )
}
