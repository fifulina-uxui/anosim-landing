import Header from '@/sections/Header'
import Hero from '@/sections/Hero'
import Advantages from '@/sections/Advantages'
import ServicesList from '@/sections/ServicesList'
import HowItWorks from '@/sections/HowItWorks'
import OnlineSms from '@/sections/OnlineSms'
import Convenience from '@/sections/Convenience'
import Coverage from '@/sections/Coverage'
import Blog from '@/sections/Blog'
import Faq from '@/sections/Faq'
import Footer from '@/sections/Footer'

export default function Home() {
  return (
    <div className="min-h-dvh bg-global-bg font-sans text-text-main">
      <Header />
      <main className="flex flex-col gap-24 pb-24 md:gap-40 md:pb-40">
        <Hero />
        <Advantages />
        <ServicesList />
        {/* Анимация появления живёт внутри секций: заголовок и контент
            проявляются отдельно (подъём снизу + прозрачность). */}
        <HowItWorks />
        <OnlineSms />
        <Convenience />
        <Coverage />
        <Blog />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
