import Header from '@/sections/Header'
import HeroV2 from '@/sections/HeroV2'
import Advantages from '@/sections/Advantages'
import ServicesList from '@/sections/ServicesList'
import HowItWorks from '@/sections/HowItWorks'
import OnlineSms from '@/sections/OnlineSms'
import Convenience from '@/sections/Convenience'
import Coverage from '@/sections/Coverage'
import Blog from '@/sections/Blog'
import Faq from '@/sections/Faq'
import Footer from '@/sections/Footer'

/* Вторая версия главной: отличается только hero-экраном (Hero V2). */
export default function HomeV2() {
  return (
    <div className="min-h-dvh bg-global-bg font-sans text-text-main">
      <Header />
      <main className="flex flex-col gap-24 pb-24 md:gap-40 md:pb-40">
        <HeroV2 />
        <Advantages />
        <ServicesList />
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
