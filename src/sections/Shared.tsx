import { useEffect, useRef, useState, type ReactNode } from 'react'

/*
 * Появление блока при скролле: fade-in + подъём снизу с лёгким
 * пружинным перелётом (scale + translateY).
 * Срабатывает один раз, когда блок входит во вьюпорт (12%).
 * delay — задержка старта в мс, для каскада внутри секции
 * (заголовок → контент → кнопки).
 * При prefers-reduced-motion — без анимации.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(64px) scale(0.96)',
        transition: `opacity 450ms ease-out ${delay}ms, transform 900ms var(--ease-reveal, cubic-bezier(0.3, 1, 0.3, 1)) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  )
}

/*
 * Лёгкое появление блока при скролле: только подъём снизу (32px)
 * + плавное появление по прозрачности, без scale и пружины.
 * Срабатывает один раз при входе во вьюпорт.
 * При prefers-reduced-motion — без анимации.
 */
export function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      /* Срабатывает, когда верх блока поднялся на 15% высоты экрана —
       * анимация на глазах у пользователя; надёжно и для очень высоких
       * секций (таблица Receive SMS Online). */
      { threshold: 0, rootMargin: '0px 0px -15% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 600ms ease-out ${delay}ms, transform 600ms ease-out ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  )
}

export function SectionLabel({ children }: { children: string }) {
  return (
    <span>
      <span className="relative inline-block text-xl leading-7 text-text-secondary">
        <span className="relative z-10">{children}</span>
        <span className="absolute left-0 right-0 top-[18px] h-2 bg-brand-base-line" aria-hidden="true" />
      </span>
    </span>
  )
}

export function SectionHeading({
  title,
  description,
  center = true,
}: {
  title: string
  description?: string
  center?: boolean
}) {
  return (
    <div className={`flex flex-col gap-2 ${center ? 'items-center text-center' : ''}`}>
      <h2 className="text-5xl font-semibold leading-[56px] text-text-main">{title}</h2>
      {description && <p className="max-w-[600px] text-xl leading-7 text-text-main">{description}</p>}
    </div>
  )
}
