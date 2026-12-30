import { useEffect } from 'react'
import AboutHero from '../components/about/AboutHero'
import OurStory from '../components/about/OurStory'
import OurValues from '../components/about/OurValues'
import BakingProcess from '../components/about/BakingProcess'
import MeetOurBakers from '../components/about/MeetOurBakers'
import QualityPromiseBanner from '../components/about/QualityPromiseBanner'

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main>
      <AboutHero />
      <OurStory />
      <OurValues />
      <BakingProcess />
      <MeetOurBakers />
      <QualityPromiseBanner />
    </main>
  )
}
