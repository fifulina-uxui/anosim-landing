import { useState } from 'react'
import Header from '@/sections/Header'
import Footer from '@/sections/Footer'
import OnlineSms from '@/sections/OnlineSms'
import HeroSms from '@/sections/online-sms/HeroSms'
import HowToSms from '@/sections/online-sms/HowToSms'
import CountriesSms from '@/sections/online-sms/CountriesSms'
import PrivacySms from '@/sections/online-sms/PrivacySms'
import PrivateOptionsSms from '@/sections/online-sms/PrivateOptionsSms'
import FaqSms from '@/sections/online-sms/FaqSms'
import CtaPrivateSms from '@/sections/online-sms/CtaPrivateSms'

/* Страница Online SMS (макет Figma 4087:10319).
 * Отличается от главной набором секций; хедер, таблица номеров и футер общие. */
export default function OnlineSmsPage() {
  const [countryPick, setCountryPick] = useState<{ code: string; tick: number } | null>(null)

  const handleSelectCountry = (code: string) => {
    setCountryPick((prev) => ({ code, tick: (prev?.tick ?? 0) + 1 }))
    const table = document.getElementById('online-sms')
    if (table) {
      // Отступ сверху с запасом под липкий хедер (88px) + небольшой воздух
      const top = table.getBoundingClientRect().top + window.scrollY - 104
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-dvh bg-global-bg font-sans text-text-main">
      <Header />
      <main className="flex flex-col gap-20 pb-20 lg:gap-40 lg:pb-40">
        <HeroSms />
        {/* Обёртка px-2 компенсирует внутренний px-4 таблицы, давая мобильные 24px из Figma */}
        <div className="w-full px-2 lg:px-0">
          <OnlineSms
            label="FREE SMS"
            title="Choose a Free Phone Number"
            description="Choose a country and number to read incoming SMS. Use the full international number when requesting a code."
            freePageHeading
            selectedCountryCode={countryPick?.code ?? null}
            selectionTick={countryPick?.tick ?? 0}
          />
        </div>
        <HowToSms />
        <CountriesSms onSelectCountry={handleSelectCountry} />
        <PrivacySms />
        <PrivateOptionsSms />
        <FaqSms />
        <CtaPrivateSms />
      </main>
      <Footer />
    </div>
  )
}
