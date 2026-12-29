import { useLang } from './i18n/context'
import { useRef } from 'react'
import { usePageAnimations } from './animations/usePageAnimations'
import { useSmoothScroll } from './animations/useSmoothScroll'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { BeyondHarvest } from './components/sections/BeyondHarvest'
import { Contact } from './components/sections/Contact'
import { FaqSection } from './components/sections/FaqSection'
import { Hero } from './components/sections/Hero'
import { OurCoffee } from './components/sections/OurCoffee'
import { OurFarm } from './components/sections/OurFarm'
import { OurProcess } from './components/sections/OurProcess'
import { OurStory } from './components/sections/OurStory'
import { Testimonials } from './components/sections/Testimonials'
import { VisitUs } from './components/sections/VisitUs'

export default function App() {
  const main = useRef<HTMLElement>(null)
  const { t } = useLang()
  useSmoothScroll()
  usePageAnimations(main)

  return (
    <>
      <a className="skip-link" href="#main">
        {t({ id: 'Langsung ke konten', en: 'Skip to content' })}
      </a>
      <Header />
      <main id="main" ref={main}>
        <Hero />
        <OurStory />
        <OurFarm />
        <OurProcess />
        <BeyondHarvest />
        <OurCoffee />
        <Testimonials />
        <FaqSection />
        <VisitUs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
