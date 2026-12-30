import { useEffect } from 'react'
import ContactHero from '../components/contact/ContactHero'
import ContactInfoCards from '../components/contact/ContactInfoCards'
import ContactFormSection from '../components/contact/ContactFormSection'
import ContactFaq from '../components/contact/ContactFaq'

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main>
      <ContactHero />
      <ContactInfoCards />
      <ContactFormSection />
      <ContactFaq />
    </main>
  )
}
