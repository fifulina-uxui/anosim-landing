import { useEffect, useRef, useState } from 'react'
import { FadeUp } from '../Shared'
import { dsButtonClass } from '@/components/ui/ds-button'
import { PageLabel, PageHeading } from './common'
import { offers } from './data'
import offer1 from '@/assets/online-sms/offer-1.jpg'
import offer2 from '@/assets/online-sms/offer-2.jpg'
import offer3 from '@/assets/online-sms/offer-3.jpg'

const images = [offer1, offer2, offer3]
const hrefs = ['https://anosim.net/activation', 'https://anosim.net/rentservice', 'https://anosim.net/rentnumber']

/* Параметры физической пружины (затухающий пружинный интегратор):
 * критический коэффициент демпфирования c_crit = 2√k; ζ ≈ 0.96 — без перелёта,
 * но с живым мягким инерционным откликом как у Framer Motion на Klarna. */
const STIFFNESS = 150
const DAMPING = 2 * Math.sqrt(STIFFNESS) * 0.96

export default function PrivateOptionsSms() {
  const [hovered, setHovered] = useState<number | null>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const vals = useRef<number[]>([1, 1, 1])
  const vels = useRef<number[]>([0, 0, 0])
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      vals.current = offers.map((_, i) => (hovered === i ? 2 : 1))
      itemRefs.current.forEach((el, i) => el?.style.setProperty('--fg', String(vals.current[i])))
      return
    }

    const targets = offers.map((_, i) => (hovered === i ? 2 : 1))
    let last = performance.now()

    const step = (now: number) => {
      // Шаг интеграции ограничен 32 мс — устойчивость при фоновой вкладке
      const dt = Math.min(0.032, Math.max(0.001, (now - last) / 1000))
      last = now
      let settled = true

      for (let i = 0; i < offers.length; i++) {
        const x = vals.current[i]
        const v = vels.current[i]
        const force = -STIFFNESS * (x - targets[i]) - DAMPING * v
        const nv = v + force * dt
        let nx = x + nv * dt

        if (Math.abs(nx - targets[i]) < 0.0004 && Math.abs(nv) < 0.002) {
          nx = targets[i]
          vels.current[i] = 0
        } else {
          settled = false
        }
        vals.current[i] = nx
        vels.current[i] = nx === targets[i] && vels.current[i] === 0 ? 0 : nv
        itemRefs.current[i]?.style.setProperty('--fg', nx.toFixed(5))
      }

      if (!settled) rafRef.current = requestAnimationFrame(step)
    }

    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [hovered])

  return (
    <section
      id="private-numbers"
      className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-8 px-6 lg:gap-12 lg:px-0"
    >
      <FadeUp className="flex flex-col items-center gap-2">
        <PageLabel>PRIVATE NUMBERS</PageLabel>
        <PageHeading
          title="Private Numbers for SMS Verification"
          description="Keep codes in your Anosim account with one-time SMS activation or a private number rental."
        />
      </FadeUp>

      <FadeUp delay={100} className="w-full">
        <div
          className="flex w-full flex-col gap-6 lg:flex-row"
          onMouseLeave={() => setHovered(null)}
        >
          {offers.map((o, i) => {
            const isNarrow = hovered !== null && hovered !== i
            return (
              <div
                key={o.title}
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
                onMouseEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovered(null)
                }}
                style={{ '--fg': 1 } as React.CSSProperties}
                className="w-full will-change-[flex-grow] lg:min-w-0 lg:basis-0 lg:[flex-grow:var(--fg)]"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white lg:h-[596px]">
                  <img
                    src={images[i]}
                    alt={o.title.replace('\n', ' ')}
                    className="h-[250px] w-full shrink-0 object-cover lg:h-[300px]"
                  />
                  <div className="flex min-h-0 flex-1 flex-col items-stretch gap-6 p-6 lg:items-start">
                    <div className="flex flex-col gap-4">
                      <h3 className="whitespace-pre-line text-2xl font-semibold leading-8 text-text-main">
                        {o.title}
                      </h3>
                      <p className="text-base leading-6 text-text-main">{o.desc}</p>
                    </div>
                    {!isNarrow && (
                      <a
                        href={hrefs[i]}
                        className={dsButtonClass('lg', 'shrink-0 whitespace-nowrap w-full justify-center lg:w-auto')}
                      >
                        {o.cta}
                      </a>
                    )}
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </FadeUp>
    </section>
  )
}
