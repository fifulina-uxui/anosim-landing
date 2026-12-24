import { useRef } from 'react'
import { ArrowRight, Lock } from 'lucide-react'
import { dsButtonClass } from '@/components/ui/ds-button'
import heroPhoto from '@/assets/online-sms/hero-photo.jpg'
import ic1 from '@/assets/online-sms/sms-ic-1.svg'
import ic2 from '@/assets/online-sms/sms-ic-2.svg'
import ic3 from '@/assets/online-sms/sms-ic-3.svg'
import icTg from '@/assets/online-sms/sms-tg.svg'

/* Hero страницы Online SMS — макет Figma 4124:4228 (Web) / 4269:2212 (Mobile).
 * Кадрирование фото выгружено прямо из Figma (учтена матрица imageTransform).
 * Стеклянные плашки реагируют на курсор как на главном экране V1:
 * индивидуально отталкиваются от курсора и слегка увеличиваются (.hero-float). */
export default function HeroSms() {
  const cardRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef(0)

  const onMouseMove = (e: React.MouseEvent) => {
    const el = cardRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const mx = e.clientX
    const my = e.clientY
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      const RADIUS = 420
      el.querySelectorAll<HTMLElement>('.hero-float').forEach((f) => {
        const r = f.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const dx = mx - cx
        const dy = my - cy
        const dist = Math.hypot(dx, dy)
        const influence = Math.max(0, 1 - dist / RADIUS)
        const depth = parseFloat(f.dataset.depth || '10')
        const nx = dist > 1 ? dx / dist : 0
        const ny = dist > 1 ? dy / dist : 0
        f.style.setProperty('--tx', `${(-nx * influence * depth).toFixed(1)}px`)
        f.style.setProperty('--ty', `${(-ny * influence * depth).toFixed(1)}px`)
        f.style.setProperty('--sc', (1 + influence * 0.05).toFixed(3))
      })
    })
  }

  const onMouseLeave = () => {
    const el = cardRef.current
    if (!el) return
    cancelAnimationFrame(rafRef.current)
    el.querySelectorAll<HTMLElement>('.hero-float').forEach((f) => {
      f.style.setProperty('--tx', '0px')
      f.style.setProperty('--ty', '0px')
      f.style.setProperty('--sc', '1')
    })
  }

  return (
    <section className="w-full px-4 md:px-20 lg:pt-10">
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="hv2-card hv2-card-sms flex w-full flex-col items-center gap-6 rounded-[24px] bg-[#C7DDEE] p-6 lg:min-h-[720px] lg:flex-row lg:items-center lg:gap-32 lg:rounded-[40px] lg:p-14 2xl:gap-52"
      >
        {/* Текст */}
        <div className="flex w-full max-w-[310px] flex-col items-center gap-6 text-center lg:w-[597px] lg:max-w-none lg:shrink-0 lg:items-start lg:text-left">
          <div className="flex flex-col gap-4 lg:gap-6">
            <h1 className="text-[48px] font-semibold leading-[56px] tracking-normal text-text-main md:text-[72px] md:leading-[80px]">
              Receive SMS Online with Free Phone Numbers
            </h1>
            <p className="text-base leading-6 text-text-main lg:text-xl lg:leading-7">
              Receive SMS codes on {'{{free_numbers_count}}'} free real SIM numbers in{' '}
              {'{{free_countries}}'} countries. No sign-up.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-4">
            <a href="#online-sms" className={dsButtonClass('lg', 'w-full justify-center gap-1 lg:w-auto')}>
              Choose a free number
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="flex items-center gap-1 text-left text-sm leading-5 text-text-main lg:text-base lg:leading-6">
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>All messages are public. Avoid sensitive accounts.</span>
            </div>
          </div>
        </div>

        {/* Фото с точным кадром Figma (десктоп и мобильный) + стеклянные плашки */}
        <div className="relative w-full rounded-3xl lg:w-auto lg:flex-1 lg:self-stretch">
          <img
            src={heroPhoto}
            alt="Мужчина в рубашке с бабочкой смотрит в смартфон"
            className="hv2-photo block h-[320px] w-full rounded-3xl object-cover object-[center_18%] lg:absolute lg:inset-0 lg:h-full"
          />

          {/* Иконка 1 — нижне-левая на десктопе, средняя слева на мобильном */}
          <div
            data-depth="10"
            className="hero-float glass-plate absolute left-[9%] top-[32.5%] flex h-[46px] w-[46px] items-center justify-center rounded-full lg:left-[6.03%] lg:top-[40.8%] lg:h-[66px] lg:w-[66px]"
          >
            <img src={ic1} alt="" className="h-5 w-5 lg:h-8 lg:w-8" aria-hidden="true" />
          </div>

          {/* Иконка 2 (WeChat) — верхняя */}
          <div
            data-depth="14"
            className="hero-float glass-plate absolute left-[23.9%] top-[6.9%] flex h-[46px] w-[46px] items-center justify-center rounded-full lg:left-[23.8%] lg:top-[14.1%] lg:h-[66px] lg:w-[66px]"
          >
            <img src={ic2} alt="" className="h-5 w-5 lg:h-8 lg:w-8" aria-hidden="true" />
          </div>

          {/* Иконка 3 — нижняя слева */}
          <div
            data-depth="12"
            className="hero-float glass-plate absolute left-[9%] top-[70.6%] flex h-[46px] w-[46px] items-center justify-center rounded-full lg:left-[13.65%] lg:top-[70.9%] lg:h-[66px] lg:w-[66px]"
          >
            <img src={ic3} alt="" className="h-5 w-5 lg:h-8 lg:w-8" aria-hidden="true" />
          </div>

          {/* Уведомление Telegram — в правом нижнем углу фото */}
          <div
            data-depth="18"
            className="hero-float glass-plate absolute bottom-[4.4%] right-[4.2%] flex w-[167px] items-center gap-[9px] rounded-xl p-3 text-left lg:bottom-[5.4%] lg:right-[8.5%] lg:w-[270px] lg:gap-3 lg:rounded-2xl lg:p-4"
          >
            <img src={icTg} alt="" className="h-[18px] w-[18px] shrink-0 lg:h-6 lg:w-6" aria-hidden="true" />
            <div className="flex min-w-0 flex-col gap-0 lg:gap-1">
              <span className="text-[9px] font-normal leading-3 text-white lg:text-sm lg:font-semibold lg:leading-[19px]">
                Telegram
              </span>
              <span className="text-[9px] leading-3 text-white lg:text-xs lg:leading-4">
                Code for: 321-781
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
