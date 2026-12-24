import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { dsButtonClass } from '@/components/ui/ds-button'
import { SectionLabel, SectionHeading, FadeUp } from './Shared'
import flagUs from '@/assets/flag-us.svg'
import icPhone from '@/assets/ic-phone.svg'
import icCopy from '@/assets/ic-copy.svg'
import icRefresh from '@/assets/ic-refresh.svg'
import icSearch from '@/assets/ic-search.svg'
import icCaret from '@/assets/ic-caret.svg'
import icHandtap from '@/assets/ic-handtap.svg'
import icInfo from '@/assets/ic-info.svg'

const flagUrls = import.meta.glob('../assets/flags/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>
const flagFor = (iso: string) => flagUrls[`../assets/flags/${iso.toLowerCase()}.svg`] ?? flagUs

/* Список стран Free SMS с anosim.net/online-sms */
const countries = [
  { name: 'United States', code: '+1', iso: 'US' },
  { name: 'Netherlands', code: '+31', iso: 'NL' },
  { name: 'Spain', code: '+34', iso: 'ES' },
  { name: 'Gibraltar', code: '+350', iso: 'GI' },
  { name: 'Portugal', code: '+351', iso: 'PT' },
  { name: 'Ireland', code: '+353', iso: 'IE' },
  { name: 'Finland', code: '+358', iso: 'FI' },
  { name: 'Latvia', code: '+371', iso: 'LV' },
  { name: 'Ukraine', code: '+380', iso: 'UA' },
  { name: 'Italy', code: '+39', iso: 'IT' },
  { name: 'Romania', code: '+40', iso: 'RO' },
  { name: 'Switzerland', code: '+41', iso: 'CH' },
  { name: 'Czech Republic', code: '+420', iso: 'CZ' },
  { name: 'Austria', code: '+43', iso: 'AT' },
  { name: 'United Kingdom', code: '+44', iso: 'GB' },
  { name: 'Sweden', code: '+46', iso: 'SE' },
  { name: 'Germany', code: '+49', iso: 'DE' },
  { name: 'Paraguay', code: '+595', iso: 'PY' },
  { name: 'Hong Kong', code: '+852', iso: 'HK' },
  { name: 'Israel', code: '+972', iso: 'IL' },
  { name: 'Belgium', code: '+32', iso: 'BE' },
  { name: 'Malta', code: '+356', iso: 'MT' },
  { name: 'Lithuania', code: '+370', iso: 'LT' },
  { name: 'Slovenia', code: '+386', iso: 'SI' },
  { name: 'Mexico', code: '+52', iso: 'MX' },
  { name: 'Australia', code: '+61', iso: 'AU' },
  { name: 'Georgia', code: '+995', iso: 'GE' },
]

import { numbersByCountry } from '@/data/numbersByCountry'

/* Форматирует номер под паттерн макета: +1 283 237 61 80 */
const formatNumber = (raw: string, code: string) => {
  const rest = raw.startsWith(code) ? raw.slice(code.length) : raw.replace(/^\+/, '')
  const groups: string[] = []
  let i = 0
  while (rest.length - i > 4) {
    groups.push(rest.slice(i, i + 3))
    i += 3
  }
  for (; i < rest.length; i += 2) groups.push(rest.slice(i, i + 2))
  return `${code} ${groups.join(' ')}`
}

const messagePool = [
  { sender: '128399403', time: '11/3/2026 7:09 AM', text: '7289294 is your Meta account confirmation code. Don’t share it' },
  { sender: 'Instagram', time: '11/3/2026 7:12 AM', text: '736 134 is your Instagram code. Don’t share it.' },
  { sender: 'Telegram', time: '11/3/2026 7:15 AM', text: 'Telegram code: 321-781' },
  { sender: 'Google', time: '11/3/2026 7:18 AM', text: 'G-842913 is your Google verification code.' },
  { sender: 'WhatsApp', time: '11/3/2026 7:21 AM', text: 'Your WhatsApp code: 552-010' },
  { sender: 'Amazon', time: '11/3/2026 7:24 AM', text: '913420 is your Amazon OTP. Do not share it with anyone.' },
]

function Prompt({ icon, text, className = '' }: { icon: string; text: string; className?: string }) {
  return (
    <div className={`flex h-[480px] flex-col items-center justify-center gap-4 ${className}`}>
      <span className="flex h-[42px] w-[42px] items-center justify-center rounded-lg bg-brand-100">
        <img src={icon} alt="" className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="text-center text-base font-medium leading-6 text-text-main">{text}</span>
    </div>
  )
}

/* Список со скролл-индикатором как в макете: трек 4px, #CCD2D7, pill */
function ScrollList({
  label,
  itemsKey,
  children,
}: {
  label: string
  itemsKey: number | string
  children: ReactNode
}) {
  const listRef = useRef<HTMLUListElement>(null)
  const [thumb, setThumb] = useState({ height: 93, top: 0 })

  const update = useCallback(() => {
    const el = listRef.current
    if (!el) return
    const { scrollHeight, clientHeight, scrollTop } = el
    if (scrollHeight <= clientHeight) {
      setThumb({ height: 93, top: 0 })
      return
    }
    const height = Math.max(40, (clientHeight / scrollHeight) * clientHeight)
    const top = (scrollTop / (scrollHeight - clientHeight)) * (clientHeight - height)
    setThumb({ height, top })
  }, [])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = 0
    const raf = requestAnimationFrame(update)
    return () => cancelAnimationFrame(raf)
  }, [update, itemsKey])

  return (
    <div className="relative">
      <ul
        ref={listRef}
        onScroll={update}
        role="listbox"
        aria-label={label}
        className="scrollbar-none flex h-[480px] flex-col overflow-y-scroll"
      >
        {children}
      </ul>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 top-0 w-1 rounded-full bg-card-border"
        style={{ height: thumb.height, transform: `translateY(${thumb.top}px)` }}
      />
    </div>
  )
}

export default function OnlineSms({
  label = 'ONLINE SMS',
  title = 'Receive SMS Online',
  description = 'Free Public Numbers on Real SIM Cards',
  freePageHeading = false,
  selectedCountryCode = null,
  selectionTick = 0,
}: {
  label?: string
  title?: string
  description?: string
  /** Вариант заголовка для страницы Online SMS (адаптив 32/40 на мобильном по Figma) */
  freePageHeading?: boolean
  /** Внешний выбор страны по коду (+1, +44 …) — например, клик по карточке страны */
  selectedCountryCode?: string | null
  /** Счётчик кликов, чтобы повторный клик по той же стране снова срабатывал */
  selectionTick?: number
} = {}) {
  const sectionRef = useRef<HTMLElement>(null)
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState<string | null>(null)
  const [number, setNumber] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  const [offset, setOffset] = useState(0)

  /* Выбор страны извне (клик по карточке в блоке Countries): сбрасываем поиск,
   * выбираем страну по телефонному коду, показываем её номера.
   * Корректировка состояния при смене пропсов выполняется в рендере
   * (рекомендованный React паттерн, без каскадного эффекта). */
  const [appliedSelection, setAppliedSelection] = useState({
    code: selectedCountryCode,
    tick: selectionTick,
  })
  if (
    selectedCountryCode &&
    (appliedSelection.code !== selectedCountryCode || appliedSelection.tick !== selectionTick)
  ) {
    setAppliedSelection({ code: selectedCountryCode, tick: selectionTick })
    const match = countries.find((c) => c.code === selectedCountryCode)
    if (match) {
      setQuery('')
      setCountry(match.iso)
      setNumber(null)
    }
  }

  /* Подкручиваем внутренний список стран таблицы к выбранной строке
   * (прокручиваем только сам список, страницу при этом не дёргаем). */
  useEffect(() => {
    if (!country) return
    const root = sectionRef.current
    const ul = root?.querySelector('ul[aria-label="Страны"]') as HTMLUListElement | null
    const btn = ul?.querySelector('button[aria-selected="true"]') as HTMLElement | null
    if (!ul || !btn) return
    const ulRect = ul.getBoundingClientRect()
    const bRect = btn.getBoundingClientRect()
    if (bRect.top < ulRect.top || bRect.bottom > ulRect.bottom) {
      ul.scrollTop += bRect.top - ulRect.top - (ul.clientHeight - bRect.height) / 2
    }
  }, [country, query])

  const filtered = useMemo(
    () => countries.filter((c) => c.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  )
  const numbers = useMemo(() => {
    if (country === null) return []
    const code = countries.find((c) => c.iso === country)?.code ?? '+'
    return (numbersByCountry[country] ?? []).map((n) => formatNumber(n, code))
  }, [country])
  const visibleMessages = useMemo(
    () => Array.from({ length: 4 }, (_, i) => messagePool[(offset + i) % messagePool.length]),
    [offset],
  )
  const selectedNumber = number !== null ? numbers[number].replace(/\s/g, '') : null

  const copyNumber = async () => {
    if (!selectedNumber) return
    try {
      await navigator.clipboard.writeText(selectedNumber)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section ref={sectionRef} id="online-sms" className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-12 px-4">
      {/* Заголовок блока: лёгкое проявление по позиции и прозрачности */}
      <FadeUp className="flex flex-col items-center gap-2 text-center">
        {freePageHeading ? (
          <>
            <span className="relative inline-block text-base leading-6 text-text-secondary lg:text-xl lg:leading-7">
              <span className="relative z-10">{label}</span>
              <span className="absolute left-0 right-0 top-[14px] h-2 bg-brand-base-line lg:top-[18px]" aria-hidden="true" />
            </span>
            <div className="flex flex-col items-center gap-2">
              <h2 className="text-[32px] font-semibold leading-10 text-text-main lg:text-5xl lg:leading-[56px]">{title}</h2>
              {description && <p className="max-w-[600px] text-base leading-6 text-text-main lg:text-xl lg:leading-7">{description}</p>}
            </div>
          </>
        ) : (
          <>
            <SectionLabel>{label}</SectionLabel>
            <SectionHeading title={title} description={description} />
          </>
        )}
      </FadeUp>

      {/* Таблица появляется чуть позже заголовка: подъём снизу + прозрачность */}
      <FadeUp delay={150} className="flex w-full flex-col items-center gap-6">
        <div className="w-full">
        <div className="flex w-full flex-col gap-4 rounded-2xl bg-card-bg p-4 md:p-8 lg:flex-row">
          {/* Countries */}
          <div className="flex w-full flex-col gap-2 lg:w-[260px] lg:shrink-0">
            <label className="flex h-9 items-center gap-1 rounded-md border border-card-border bg-card-bg px-3 focus-within:border-brand-500">
              <img src={icSearch} alt="" className="h-4 w-4" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter country"
                aria-label="Поиск страны"
                className="w-full bg-transparent text-sm leading-5 text-text-main outline-none placeholder:text-text-secondary"
              />
            </label>
            <ScrollList label="Страны" itemsKey={filtered.length}>
              {filtered.map((c) => (
                <li key={c.iso}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={c.iso === country}
                    onClick={() => {
                      setCountry(c.iso)
                      setNumber(null)
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg p-3 text-base leading-6 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500 ${
                      c.iso === country ? 'bg-brand-600 text-white' : 'bg-card-bg text-text-main hover:bg-brand-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <img src={flagFor(c.iso)} alt="" className="h-6 w-6" aria-hidden="true" />
                      {c.name}
                    </span>
                    {c.code}
                  </button>
                </li>
              ))}
            </ScrollList>
          </div>

          <span className="hidden w-px bg-card-border lg:block" aria-hidden="true" />

          {/* Numbers */}
          <div className="flex w-full flex-col gap-2 lg:w-[260px] lg:shrink-0">
            <span className="flex h-9 items-center text-base font-medium leading-6 text-text-secondary">
              Free numbers
            </span>
            {country === null ? (
              <Prompt icon={icHandtap} text="Select a country to view numbers" className="-mt-11" />
            ) : (
              <ScrollList label="Номера" itemsKey={country}>
                {numbers.map((n, i) => (
                  <li key={n}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === number}
                      onClick={() => setNumber(i)}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg p-3 text-base leading-6 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500 ${
                        i === number ? 'bg-brand-600 text-white' : 'bg-card-bg text-text-main hover:bg-brand-100'
                      }`}
                    >
                      <span className="flex items-center gap-1">
                        <img
                          src={icPhone}
                          alt=""
                          className={`h-6 w-6 ${i === number ? 'brightness-0 invert' : ''}`}
                          aria-hidden="true"
                        />
                        {n}
                      </span>
                      <img
                        src={icCaret}
                        alt=""
                        className={`h-4 w-4 ${i === number ? 'brightness-0 invert' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ScrollList>
            )}
          </div>

          <span className="hidden w-px bg-card-border lg:block" aria-hidden="true" />

          {/* Messages */}
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            {number === null ? (
              <Prompt icon={icInfo} text="No number selected" />
            ) : (
              <>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center">
                      <span className="text-xl font-semibold leading-7 text-text-main">{selectedNumber}</span>
                      <button
                        type="button"
                        onClick={copyNumber}
                        aria-label="Скопировать номер"
                        className="ml-1 rounded p-1 transition-colors hover:bg-card-border/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
                      >
                        {copied ? (
                          <Check className="h-5 w-5 text-green-800" aria-hidden="true" />
                        ) : (
                          <img src={icCopy} alt="" className="h-6 w-6" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-green-100 px-2 py-0.5 text-sm font-medium leading-5 text-green-800">
                        Active
                      </span>
                      <button
                        type="button"
                        onClick={() => setOffset((o) => (o + 1) % messagePool.length)}
                        aria-label="Обновить сообщения"
                        className="rounded p-1 transition-colors hover:bg-card-border/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
                      >
                        <img src={icRefresh} alt="" className="h-6 w-6" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <span className="h-px w-full bg-card-border" aria-hidden="true" />
                </div>

                <ul className="flex flex-col gap-4" aria-live="polite">
                  {visibleMessages.map((m, i) => (
                    <li key={`${m.sender}-${i}`} className="flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-baseline gap-4">
                          <span className="text-base font-medium leading-6 text-text-main">{m.sender}</span>
                          <span className="text-sm leading-5 text-text-secondary">{m.time}</span>
                        </div>
                        <p className="text-base leading-6 text-text-main">{m.text}</p>
                      </div>
                      {i < visibleMessages.length - 1 && (
                        <span className="h-px w-full bg-card-border" aria-hidden="true" />
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
        </div>

        <div className="w-full md:w-auto">
        <a
          href="https://anosim.net/receive-sms-online"
          className={dsButtonClass('md', 'w-full justify-center md:h-12 md:w-auto md:px-8 md:text-base md:leading-6')}
        >
          Receive SMS Online
        </a>
        </div>
      </FadeUp>
    </section>
  )
}
