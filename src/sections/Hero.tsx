import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import icFacebook from '@/assets/ic-facebook.svg'
import icInstagram from '@/assets/ic-instagram.svg'
import icTelegram from '@/assets/ic-telegram.svg'
import icTinder from '@/assets/ic-tinder.svg'
import icX from '@/assets/ic-x.svg'
import icReddit from '@/assets/ic-reddit.svg'
import icMessenger from '@/assets/ic-messenger.svg'
import icTiktok from '@/assets/ic-tiktok.svg'
import icPaypal from '@/assets/ic-paypal.svg'
import icWechat from '@/assets/ic-wechat.svg'

type FloatProps = {
  /* сила реакции на курсор, px (у каждого элемента своя) */
  depth?: number
}

/* Обёртка реакции на мышь: смещение и зум вычисляются индивидуально
 * для каждого элемента относительно курсора (см. onMouseMove в Hero). */
function Float({ depth = 10, children }: FloatProps & { children: React.ReactNode }) {
  return (
    <div className="hero-float" data-depth={depth}>
      {children}
    </div>
  )
}

function Notification({
  icon,
  name,
  text,
  className,
  style,
  float,
}: {
  icon: string
  name: string
  text: string
  className?: string
  style?: React.CSSProperties
  float?: FloatProps
}) {
  return (
    /* hero-drift — лёгкое автономное покачивание плашки; реакция на мышь
       живёт во внутреннем Float, поэтому анимации не конфликтуют. */
    <div className={`hero-drift absolute hidden w-[270px] lg:block ${className ?? ''}`} style={style}>
      <Float {...float}>
        <div className="glass-plate flex items-start gap-3 rounded-2xl p-4">
          <img src={icon} alt="" className="h-6 w-6 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-1 text-left">
            <span className="text-sm font-semibold leading-[18.9px] text-text-main">{name}</span>
            <span className="text-xs leading-[16.2px] text-text-main">{text}</span>
          </div>
        </div>
      </Float>
    </div>
  )
}

function OrbitIcon({
  icon,
  label,
  size = 66,
  iconSize = 32,
  style,
  float,
}: {
  icon: string
  label: string
  size?: number
  iconSize?: number
  style?: React.CSSProperties
  float?: FloatProps
}) {
  return (
    <div className="absolute hidden md:block" style={{ width: size, height: size, ...style }} role="img" aria-label={label}>
      <Float {...float}>
        <div
          className="glass-plate flex items-center justify-center rounded-full"
          style={{ width: size, height: size }}
        >
          <img src={icon} alt="" style={{ width: iconSize, height: iconSize }} aria-hidden="true" />
        </div>
      </Float>
    </div>
  )
}

function WordCascadeTitle() {
  const lines = [
    ['One', 'platform.'],
    ['More', 'ways', 'to', 'connect.'],
  ]
  let index = 0
  return (
    <h1 className="text-4xl font-semibold leading-[1.12] text-text-main md:text-[64px] md:leading-[72px]">
      {lines.map((words, li) => (
        <span key={li} className="block">
          {words.map((word, wi) => {
            const i = index++
            return (
              <span key={word}>
                <span className="hv1-word-mask">
                  <span className="hv1-word" style={{ animationDelay: `${i * 70}ms` }}>
                    {word}
                  </span>
                </span>
                {wi < words.length - 1 ? ' ' : ''}
              </span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef(0)

  /*
   * Реакция на мышь — индивидуальная для каждой карточки и иконки:
   * элемент мягко отодвигается от курсора (направление зависит от его
   * положения, сила — от расстояния до курсора) и слегка зумится рядом
   * с курсором. Без мыши элементы неподвижны.
   */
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
    <section id="top" className="w-full px-4 md:px-20">
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="hv1-card relative overflow-hidden rounded-[40px] pt-14"
        style={{ background: 'linear-gradient(180deg, #D1E9F5 0%, #B39ADB 100%)' }}
      >
        {/* PayPal — позиционируется относительно всей hero-карточки (как в Figma) */}
        <OrbitIcon icon={icPaypal} label="PayPal" style={{ left: '5.47%', top: 368 }} float={{ depth: 12 }} />
        <div className="mx-auto flex max-w-[766px] flex-col items-center gap-6 px-4 text-center">
          <WordCascadeTitle />
          <p
            className="hv1-rise text-base leading-7 text-text-main md:text-xl md:leading-7"
            style={{ animationDelay: '520ms' }}
          >
            Receive a verification code, rent a number or find an eSIM plan with Anosim. Explore
            your options and choose the service that fits your needs.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            style={{ animationDelay: '680ms' }}
            href="#services"
            className="hv1-rise flex h-12 items-center gap-1 rounded-full bg-button-enable-bg px-8 text-base font-medium leading-6 text-white transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          >
            Explore services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Orbit */}
        <div className="relative mx-auto mt-10 h-[300px] w-full max-w-[1196px] md:h-[542px]" aria-hidden="true">
          {/* Цветовые круги: еле заметный автономный дрейф */}
          <div
            className="hero-drift absolute left-1/2 top-0 h-[1196px] w-[1196px] -translate-x-1/2 rounded-full bg-[#3C9ACB]/20"
            style={{ '--dx': '14px', '--dy': '-10px', '--dur': '26s', '--delay': '-4s' } as React.CSSProperties}
          />
          <div
            className="hero-drift absolute left-1/2 top-[118px] h-[896px] w-[896px] -translate-x-1/2 rounded-full bg-[#5EA0CF]/20"
            style={{ '--dx': '-12px', '--dy': '9px', '--dur': '21s', '--delay': '-11s' } as React.CSSProperties}
          />
          <div
            className="hero-drift absolute left-1/2 top-[268px] h-[596px] w-[596px] -translate-x-1/2 rounded-full bg-[#5EA0CF]/20"
            style={{ '--dx': '10px', '--dy': '12px', '--dur': '17s', '--delay': '-7s' } as React.CSSProperties}
          />
          <div
            className="hero-drift absolute left-1/2 top-[418px] h-[296px] w-[296px] -translate-x-1/2 rounded-full bg-[#89B7DA]/20"
            style={{ '--dx': '-8px', '--dy': '-11px', '--dur': '14s', '--delay': '-2s' } as React.CSSProperties}
          />

          <OrbitIcon icon={icTinder} label="Tinder" style={{ left: '11.2%', top: 149 }} float={{ depth: 9 }} />
          <OrbitIcon icon={icReddit} label="Reddit" style={{ left: '11.2%', top: 428 }} float={{ depth: 11 }} />
          <OrbitIcon icon={icX} label="X" style={{ left: '71.2%', top: 38 }} float={{ depth: 8 }} />
          <OrbitIcon icon={icMessenger} label="Messenger" style={{ left: '73.4%', top: 222 }} float={{ depth: 10 }} />
          <OrbitIcon icon={icTiktok} label="TikTok" style={{ left: '51.5%', top: 401 }} float={{ depth: 9 }} />
          <OrbitIcon icon={icWechat} label="WeChat" style={{ left: '93.56%', top: 92 }} float={{ depth: 12 }} />

          <Notification
            icon={icInstagram}
            name="Instagram"
            text="Use 736 134 to verify your Instagram account."
            style={{ left: '34.4%', top: 93, '--dx': '8px', '--dy': '-7px', '--dur': '11s', '--delay': '-2s' } as React.CSSProperties}
            float={{ depth: 16 }}
          />
          <Notification
            icon={icTelegram}
            name="Telegram"
            text="Code for: 321-781"
            style={{ left: '21%', top: 328, '--dx': '-9px', '--dy': '6px', '--dur': '13s', '--delay': '-6s' } as React.CSSProperties}
            float={{ depth: 20 }}
          />
          <Notification
            icon={icFacebook}
            name="Facebook"
            text="Use 736 134 to verify your Facebook account."
            style={{ left: '73.7%', top: 401, '--dx': '7px', '--dy': '8px', '--dur': '10s', '--delay': '-4s' } as React.CSSProperties}
            float={{ depth: 18 }}
          />
        </div>
      </div>
    </section>
  )
}
