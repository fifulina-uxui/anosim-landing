import { useEffect, useRef, useState } from 'react'
import { SectionLabel, SectionHeading, FadeUp } from './Shared'
import why1 from '@/assets/why-1.jpg'
import why2 from '@/assets/why-2.jpg'
import why3 from '@/assets/why-3.jpg'
import why4 from '@/assets/why-4.jpg'
import why5 from '@/assets/why-5.jpg'
import why6 from '@/assets/why-6.jpg'
import why7 from '@/assets/why-7.jpg'
import why8 from '@/assets/why-8.jpg'

const items = [
  {
    title: 'Global SMS Verification',
    description:
      'Receive SMS codes using numbers worldwide. Explore available locations for your service.',
    image: why1,
  },
  {
    title: '900+ Websites & Apps',
    description:
      'Find verification options for over 900 websites and apps, from popular platforms to specialist services.',
    image: why2,
  },
  {
    title: 'Fee-Free Top-Ups',
    description:
      'Pay by card, Apple Pay, Google Pay or crypto, with no additional top-up fees from Anosim.',
    image: why3,
  },
  {
    title: 'Flexible Rentals',
    description:
      'Get a number for a short task or rent one for longer. Choose services and rental periods to match how you use it.',
    image: why4,
  },
  {
    title: 'API Access',
    description:
      'Automate supported number orders and SMS retrieval via our API, with integration support.',
    image: why5,
  },
  {
    title: 'Referral Rewards',
    description:
      'Refer new customers and earn commissions on their spending for as long as they use Anosim.',
    image: why6,
  },
  {
    title: 'Volume Discounts',
    description:
      'Access volume discounts for regular and enterprise use. Contact our team to discuss your requirements.',
    image: why7,
  },
  {
    title: 'Support 24/7',
    description:
      'Get help on Telegram, 24/7, with choosing a service, answering questions or resolving order issues.',
    image: why8,
  },
]

const N = items.length
/* Доля шага, отведённая под переход (остальное — статичное dwell-состояние).
 * Замерено на klarna.com: переход ≈ 70% шага, dwell ≈ 30%. */
const TRANSITION = 0.7
const DWELL = 1 - TRANSITION

/**
 * Положение фото i при непрерывной позиции x (0..N-1) — точная копия
 * scrub-анимации Klarna «Your everyday money app»:
 * — вход: translateY(100% → 0), новое фото выезжает снизу поверх старого;
 * — выход: scale(1 → 0.7) + opacity(1 → 0), старое уменьшается к центру;
 * — оба движения линейно привязаны к прогрессу скролла, без CSS-переходов,
 *   поэтому любое полусостояние воспроизводится при остановке скролла,
 *   а скролл вверх проигрывает анимацию в обратную сторону.
 */
function photoStyle(x: number, i: number): React.CSSProperties {
  const d = x - i
  if (d < 0) {
    // Ещё не доехала: ждёт снизу / выезжает снизу вверх поверх текущей.
    const f = Math.min(1, Math.max(0, (d + TRANSITION) / TRANSITION)) // 0 → 1
    return {
      transform: `translateY(${(1 - f) * 100}%)`,
      opacity: 1,
      zIndex: 10 + i,
    }
  }
  if (d <= DWELL) {
    // Полностью на месте, статика.
    return { transform: 'translateY(0%)', opacity: 1, zIndex: 10 + i }
  }
  // Уходит: уменьшается и растворяется под въезжающим фото.
  const f = Math.min(1, (d - DWELL) / TRANSITION) // 0 → 1
  return {
    transform: `scale(${1 - 0.3 * f})`,
    opacity: 1 - f,
    zIndex: i,
  }
}

export default function Advantages() {
  /* Непрерывная позиция: 0..N-1. Целая часть — активный пункт. */
  const [pos, setPos] = useState(0)
  const posRef = useRef(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  /* Заголовок остаётся вместе с закреплённой группой (не отъезжает).
   * На экранах поменьше фото слегка уменьшается по высоте, чтобы заголовок,
   * фото и все пункты списка помещались во вьюпорт без обрезки снизу.
   * При этом при скролле вниз пункты переключаются как прежде. */
  const [stickyTop, setStickyTop] = useState(24)
  const [photoH, setPhotoH] = useState(544)
  useEffect(() => {
    const updatePhoto = () => {
      const vh = window.innerHeight
      const hh = headerRef.current?.offsetHeight ?? 124
      setPhotoH(Math.max(360, Math.min(544, vh - hh - 120)))
    }
    const updateTop = () => {
      const h = stickyRef.current?.offsetHeight ?? 0
      if (h > 0) setStickyTop(Math.max(16, Math.round((window.innerHeight - h) / 2)))
    }
    updatePhoto()
    updateTop()
    window.addEventListener('resize', updatePhoto)
    const ro = new ResizeObserver(updateTop)
    if (stickyRef.current) ro.observe(stickyRef.current)
    return () => {
      window.removeEventListener('resize', updatePhoto)
      ro.disconnect()
    }
  }, [])

  const active = Math.min(N - 1, Math.max(0, Math.round(pos)))

  /*
   * Как у Klarna: ряд «фото + пункты» закреплён (sticky) внутри высокого
   * трека, а прогресс скролла по треку непрерывно двигает анимацию.
   * Трек и sticky — только на десктопе (lg+); на мобильном блок статичный.
   */
  useEffect(() => {
    let raf = 0
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const track = trackRef.current
        if (!track || window.innerWidth < 1024) return
        const sticky = track.firstElementChild as HTMLElement | null
        const stickyH = sticky?.offsetHeight ?? 0
        const rect = track.getBoundingClientRect()
        const total = rect.height - stickyH
        if (total <= 0) return
        const progress = Math.min(1, Math.max(0, -rect.top / total))
        let x = progress * (N - 1)
        if (reduced.matches) x = Math.round(x)
        if (Math.abs(x - posRef.current) > 0.0005) {
          posRef.current = x
          setPos(x)
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  /* Клик по пункту — плавный скролл страницы до его позиции (как у Klarna):
   * scrub-анимация сама проигрывается в нужную сторону. */
  const handleClick = (i: number) => {
    const track = trackRef.current
    if (!track || window.innerWidth < 1024) {
      posRef.current = i
      setPos(i)
      return
    }
    const sticky = track.firstElementChild as HTMLElement | null
    const stickyH = sticky?.offsetHeight ?? 0
    const rect = track.getBoundingClientRect()
    const total = rect.height - stickyH
    if (total <= 0) return
    const docTop = rect.top + window.scrollY
    const targetX = Math.min(N - 1, i + 0.02)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: docTop + total * (targetX / (N - 1)),
      behavior: reduced ? 'instant' : 'smooth',
    })
  }

  return (
    <section id="advantages" className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-12 px-4">
      <div ref={trackRef} className="w-full lg:h-[320vh]">
      {/* Заголовок, фото и список закреплены вместе; фото адаптируется по высоте окна */}
      <div
        ref={stickyRef}
        style={{ top: stickyTop, '--photo-h': `${photoH}px` } as React.CSSProperties}
        className="flex w-full flex-col items-center gap-12 lg:sticky"
      >
      <div ref={headerRef} className="flex flex-col items-center">
        <FadeUp className="flex flex-col items-center gap-2">
          <SectionLabel>ADVANTAGES</SectionLabel>
          <SectionHeading
            title="Why Choose Anosim?"
            description="From a single SMS code to a rental or an eSIM plan, find your next service here."
          />
        </FadeUp>
      </div>

      <div className="flex w-full flex-col items-center gap-14 lg:flex-row">
        <div className="flex w-full items-center justify-center gap-8 lg:w-[475px] lg:shrink-0">
          <div className="hidden flex-col gap-2 sm:flex" aria-hidden="true">
            {items.map((_, i) =>
              i === active ? (
                <span key={i} className="h-[25px] w-2 rounded-full bg-purple-500 transition-all duration-300" />
              ) : (
                <span key={i} className="h-2 w-2 rounded-full bg-card-border transition-all duration-300" />
              ),
            )}
          </div>
          <div className="relative aspect-[435/544] w-full max-w-[435px] overflow-hidden rounded-3xl lg:h-[var(--photo-h)] lg:w-auto lg:max-w-none">
            {items.map((item, i) => (
              <img
                key={item.title}
                src={item.image}
                alt={i === active ? item.title : ''}
                aria-hidden={i === active ? undefined : true}
                style={photoStyle(pos, i)}
                className="absolute inset-0 h-full w-full rounded-3xl object-cover will-change-[transform,opacity]"
              />
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col justify-center gap-6 lg:flex-1">
          {items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => handleClick(i)}
              aria-pressed={i === active}
              className="rounded-lg text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            >
              <span
                className={`block text-[32px] font-semibold leading-10 transition-colors ${
                  i === active ? 'text-text-main' : 'text-text-secondary hover:text-text-main'
                }`}
              >
                {item.title}
              </span>
              <span
                className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${
                  i === active ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <span className="block overflow-hidden text-base leading-6 text-text-main">
                  {item.description}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      </div>
      </div>
    </section>
  )
}
