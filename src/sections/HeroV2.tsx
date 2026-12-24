import { useEffect, useState } from 'react'
import heroPhoto from '@/assets/hero-v2.jpg'

/* Hero V2 по макету «Main HeroV2» (Figma 4227:9558):
 * текст слева, фото справа, стеклянная панель с табами-сервисами
 * поверх фото в правом нижнем углу. */
const tabs = ['Activation', 'Rent Number', 'Rent Service', 'Rent Mobile VoIP', 'eSIM'] as const

function ServiceTabs() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  /* Постепенное автопереключение пунктов каждые 3 с.
   * На hover/фокусе — пауза; клик перезапускает отсчёт.
   * При prefers-reduced-motion — без автопрокрутки и без скольжения. */
  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setActive((a) => (a + 1) % tabs.length), 3000)
    return () => clearTimeout(t)
  }, [active, paused])

  return (
    <div
      role="tablist"
      aria-label="Сервисы Anosim"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="hv2-rise absolute bottom-3 right-3 flex w-[202px] flex-col gap-2 rounded-lg border border-white/30 bg-white/30 p-3 backdrop-blur-sm md:bottom-7 md:right-7 md:p-4 lg:top-7"
      style={{ animationDelay: '950ms' }}
    >
      <div className="relative flex flex-col gap-2 lg:h-full lg:justify-between">
        {tabs.map((tab, i) => {
          const isActive = i === active
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(i)}
              className={`relative z-10 flex h-10 items-center gap-2 whitespace-nowrap rounded-lg px-3 text-left text-base font-medium leading-6 text-white transition-colors duration-[900ms] ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                isActive
                  ? 'bg-[#6B5CA5] shadow-[0_8px_24px_rgba(13,19,24,0.24),0_2px_8px_rgba(107,92,165,0.45)]'
                  : 'bg-white/20 backdrop-blur-sm hover:bg-white/30'
              }`}
            >
              {/* Активный: белый круг с фиолетовой точкой; неактивный: белое кольцо 1px */}
              <span
                aria-hidden="true"
                className={`flex h-3 w-3 shrink-0 items-center justify-center rounded-full transition-colors duration-[900ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isActive ? 'bg-white' : 'border border-white'
                }`}
              >
                {isActive && <span className="h-1 w-1 rounded-full bg-[#6B5CA5]" />}
              </span>
              {tab}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function HeroV2() {
  return (
    <section id="top" className="w-full px-4 md:px-20">
      <div className="rounded-[32px] bg-[#DAD6E8] md:rounded-[40px] lg:flex lg:min-h-[720px] lg:flex-col">
        <div className="flex flex-col items-center gap-10 p-6 pt-12 md:p-14 lg:flex-1 lg:flex-row lg:items-center lg:justify-start lg:gap-32 2xl:gap-52">
          {/* Copy: появление каскадом по словам, как в hero Klarna */}
          <div className="flex w-full max-w-[440px] flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <h1 className="text-4xl font-semibold leading-[1.12] text-text-main md:text-[64px] md:leading-[72px]">
              {'One platform. More ways to connect.'.split(' ').map((word, i) => (
                <span key={i} className="hv2-word" style={{ animationDelay: `${i * 80}ms` }}>
                  {word}
                  {i < 5 ? '\u00A0' : ''}
                </span>
              ))}
            </h1>
            <p
              className="hv2-rise text-base leading-7 text-text-main md:text-xl md:leading-7"
              style={{ animationDelay: '550ms' }}
            >
              Receive a verification code, rent a number or find an eSIM plan with Anosim. Explore
              your options and choose the service that fits your needs.
            </p>
            <a
              href="#services"
              className="hv2-rise mt-0 flex h-12 w-full items-center justify-center rounded-full bg-button-enable-bg px-8 text-base font-medium leading-6 text-white transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 md:mt-4 lg:w-auto"
              style={{ animationDelay: '700ms' }}
            >
              Explore services
            </a>
          </div>

          {/* Photo + glass tabs: на больших экранах тянется по ширине
              и заполняет высоту hero */}
          <div className="relative w-full max-w-[600px] shrink-0 lg:w-auto lg:max-w-none lg:flex-1 lg:self-stretch">
            <img
              src={heroPhoto}
              alt="Девушка смотрит в смартфон за столиком кафе"
              className="hv2-photo aspect-[600/608] w-full rounded-3xl object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
              style={{ animationDelay: '250ms' }}
            />
            <ServiceTabs />
          </div>
        </div>
      </div>
    </section>
  )
}
