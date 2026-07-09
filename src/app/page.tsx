'use client'

import { useTranslation } from '@/i18n/useTranslation'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { ProcessSection } from '@/components/ProcessSection'
import { ProductsSection } from '@/components/ProductsSection'
import { BandSection } from '@/components/BandSection'
import { WhyUsSection } from '@/components/WhyUsSection'
import { MarketsSection } from '@/components/MarketsSection'
import { InquirySection } from '@/components/InquirySection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'
import { FloatingContact } from '@/components/FloatingContact'

export default function Home() {
  const { t, locale, setLocale } = useTranslation()

  return (
    <>
      <Navbar t={t} locale={locale} setLocale={setLocale} />
      <main>
        <HeroSection t={t} />
        <AboutSection t={t} />
        <ProcessSection t={t} />
        <ProductsSection t={t} />
        <BandSection t={t} />
        <WhyUsSection t={t} />
        <MarketsSection t={t} />
        <InquirySection t={t} />
        <ContactSection t={t} />
      </main>
      <Footer t={t} />
      <FloatingContact />
    </>
  )
}
