import { useCallback, useEffect, useRef, useState } from 'react'
import { dsButtonClass } from '@/components/ui/ds-button'
import { SectionLabel, SectionHeading, Reveal, FadeUp } from './Shared'

interface Service {
  name: string
  description: string
  cta: string
  href: string
}

// Тексты и состояния — из Figma component set «eSIM Section» / «Services Content»
const services: Service[] = [
  {
    name: 'Activation',
    description:
      'Choose an app or website and a country to find a number for one-time SMS verification',
    cta: 'Explore activations',
    href: 'https://anosim.net/receive-sms-online',
  },
  {
    name: 'Rent Number',
    description:
      'Rent a number for messages from supported services during your rental period',
    cta: 'Find a number',
    href: 'https://anosim.net/rent-number',
  },
  {
    name: 'Rent Service',
    description:
      'Choose a number rental for one selected app or website when you need more than a single verification code',
    cta: 'Choose a service',
    href: 'https://anosim.net/rent-service',
  },
  {
    name: 'Rent Mobile VoIP',
    description:
      'Explore available rental options and choose a plan with the features you need for your daily tasks',
    cta: 'Explore Mobile VoIP',
    href: 'https://anosim.net/rent-mobile-voip',
  },
  {
    name: 'eSIM',
    description:
      'Explore eSIM plans and choose the right option for you by coverage, data allowance and validity',
    cta: 'Find an eSIM',
    href: 'https://anosim.net/esim',
  },
]

/*
 * Анимация — точная копия блока Klarna «Explore our offering»:
 * заголовок всегда 48/56, размер меняется transform: scale с transform-origin: top center,
 * контент раскрывается через grid-template-rows + opacity + отступы, у активного пункта
 * анимируется padding 12px → 24px. Все свойства — одной пружиной (~620 мс, --ease-klarna).
 *
 * Hover-эффект Klarna: пункты увеличиваются по близости к курсору мыши.
 * Замерено на klarna.com: одно значение близости p(d) = exp(-(d/255)^6)
 * (d — расстояние от центра пункта до фокусной точки по вертикали, px) управляет сразу
 * scale, цветом заголовка (mix secondary → main) и вертикальным padding пункта:
 * p=1 → 0.96 на ~150px → 0.44 на ~245px → ~0 от 320px.
 *
 * Scroll-эффект Klarna: когда мыши нет, фокусная точка — фиксированная линия
 * на ~40% высоты вьюпорта; при прокрутке страницы пункты, проходящие через
 * фокусную зону, увеличиваются и потом затухают по той же кривой.
 */
const D = '620ms'
const E = 'var(--ease-klarna)'
/* По макету: базовый кегль 32/40; на десктопе активный пункт — H2 (48/56),
 * что достигается scale 1.5 от 32px (32 × 1.5 = 48). На мобильном все 32/40. */
const SCALE_OFF = 1
const SCALE_ACTIVE_DESKTOP = 1.5
const TITLE_H_OFF = 40
const TITLE_H_ON = 56
const PAD_OFF = 12
const PAD_ON = 24
// Линия фокуса при скролле — доля высоты вьюпорта (замерено на klarna.com ~0.33–0.4)
const SCROLL_FOCAL = 0.4

// p(d) — кривая близости Klarna (super-gaussian, радиус ~255px)
const proximity = (d: number) => Math.exp(-((d / 255) ** 6))

export default function ServicesList() {
  // Первый блок открыт по умолчанию (как на klarna.com)
  const [active, setActive] = useState<number | null>(0)
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)
  const [proximities, setProximities] = useState<number[]>(() => services.map(() => 0))
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const mouseYRef = useRef<number | null>(null)
  const rafRef = useRef(0)

  const measure = useCallback(() => {
    setIsDesktop(window.innerWidth >= 768)
    // Фокусная точка: курсор над списком, иначе линия скролл-фокуса
    const focalY = mouseYRef.current ?? window.innerHeight * SCROLL_FOCAL
    const next = services.map((_, i) => {
      const el = itemRefs.current[i]
      if (!el) return 0
      const r = el.getBoundingClientRect()
      const center = r.top + r.height / 2
      return proximity(Math.abs(focalY - center))
    })
    setProximities((prev) =>
      prev.length === next.length && next.every((v, i) => Math.abs(v - prev[i]) < 0.002)
        ? prev
        : next,
    )
  }, [])

  const scheduleMeasure = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(measure)
  }, [measure])

  useEffect(() => {
    scheduleMeasure()
    window.addEventListener('scroll', scheduleMeasure, { passive: true })
    window.addEventListener('resize', scheduleMeasure)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('scroll', scheduleMeasure)
      window.removeEventListener('resize', scheduleMeasure)
    }
  }, [scheduleMeasure])

  // Пока пункты анимируют высоту/отступы после переключения активного пункта,
  // отслеживаем их центры в течение длительности перехода (~650 мс).
  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      measure()
      if (now - start < 650) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, measure])

  return (
    <section id="services" className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-12 px-4">
      {/* Заголовок блока: лёгкое проявление по позиции и прозрачности */}
      <FadeUp className="flex flex-col items-center gap-2">
        <SectionLabel>SERVICES</SectionLabel>
        <SectionHeading
          title="What do you need today?"
          description="From a single SMS code to a rental or an eSIM plan, find your next service here."
        />
      </FadeUp>

      <Reveal delay={150} className="w-full">
      <ul
        className="flex w-full flex-col items-center"
        onMouseMove={(e) => {
          mouseYRef.current = e.clientY
          scheduleMeasure()
        }}
        onMouseLeave={() => {
          mouseYRef.current = null
          scheduleMeasure()
        }}
      >
        {services.map((s, i) => {
          const isActive = i === active
          // Активный пункт всегда в полном размере; закрытые — по близости к курсору
          const p = isActive ? 1 : proximities[i]
          const scale = isDesktop ? SCALE_OFF + (SCALE_ACTIVE_DESKTOP - SCALE_OFF) * p : 1
          const titleH = isDesktop ? TITLE_H_OFF + (TITLE_H_ON - TITLE_H_OFF) * p : TITLE_H_OFF
          const pad = PAD_OFF + (PAD_ON - PAD_OFF) * p
          return (
            <li key={s.name} className="flex w-full flex-col items-center">
              <div
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(isActive ? null : i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActive(isActive ? null : i)
                  }
                }}
                className="flex w-full cursor-pointer flex-col items-center rounded-lg outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
                style={{
                  paddingTop: pad,
                  paddingBottom: pad,
                  transition: `padding ${D} ${E}`,
                }}
              >
                {/* Заголовок: фиксированный кегль, размер меняется через scale — как у Klarna */}
                <div
                  className="max-w-full"
                  style={{
                    height: titleH,
                    transition: `height ${D} ${E}`,
                  }}
                >
                  <div
                    style={{
                      transform: `scale(${scale})`,
                      transformOrigin: 'center center',
                      transition: `transform ${D} ${E}`,
                    }}
                  >
                    <h3
                      className="whitespace-nowrap text-[32px] font-semibold leading-10"
                      style={{
                        color: `color-mix(in srgb, var(--text-main) ${Math.round(p * 100)}%, var(--text-secondary))`,
                        transition: `color ${D} ${E}`,
                      }}
                    >
                      {s.name}
                    </h3>
                  </div>
                </div>

                {/* Контент: grid-rows + opacity + отступы — всё той же пружиной */}
                <div
                  className="grid w-full overflow-hidden"
                  style={{
                    gridTemplateRows: isActive ? '1fr' : '0fr',
                    opacity: isActive ? 1 : 0,
                    paddingTop: isActive ? 8 : 0,
                    paddingBottom: isActive ? 8 : 0,
                    transition: `grid-template-rows ${D} ${E}, opacity ${D} ${E}, padding ${D} ${E}`,
                  }}
                >
                  <div className="flex min-h-0 flex-col items-center">
                    <div className="flex max-w-[600px] flex-col items-center gap-4">
                      <p className="text-center text-base leading-6 text-text-main">{s.description}</p>
                      <a
                        href={s.href}
                        tabIndex={isActive ? 0 : -1}
                        className={dsButtonClass('md', 'mt-2 justify-center md:h-12 md:px-8 md:text-base md:leading-6')}
                      >
                        {s.cta}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      </Reveal>
    </section>
  )
}
